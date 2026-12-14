/** Test-only PostgREST substitute. It does not validate PostgreSQL/RLS behavior. */
import {isDeepStrictEqual} from 'node:util';

export function makeFakeSupabase({now = () => Date.now()} = {}) {
  const state = {contexts: new Map(), requests: new Map(), events: [], calls: [], leaseCounter: 0};
  const key = (device, id) => `${device}/${id}`;
  const iso = () => new Date(now()).toISOString();
  const response = value => new Response(JSON.stringify(value), {headers: {'Content-Type': 'application/json'}});
  const yes = value => response({ok: true, ...value});
  const no = error => response({ok: false, error});
  const event = (device, action, reference_id, metadata = {}) => state.events.push({device_id: device, action, reference_id, metadata});
  const view = item => {
    const {id, kind, session, question, status, created_at, answered_at = null, observed_at = null, answer = null} = item;
    return {id, kind, session, question, status, created_at, answered_at, observed_at, answer};
  };
  async function fetch(input, options = {}) {
    const url = new URL(input); const name = url.pathname.split('/').at(-1);
    const body = JSON.parse(options.body); const device = body.p_device_id;
    state.calls.push({name, body, headers: options.headers});
    if (name === 'context_bridge_put_context') {
      const snapshot = structuredClone(body.p_snapshot);
      const id = key(device, snapshot.snapshot_id); const old = state.contexts.get(id);
      if (old && !isDeepStrictEqual(old.snapshot, snapshot)) return no('idempotency_conflict');
      const item = old || {device_id: device, snapshot, received_at: iso()};
      state.contexts.set(id, item);
      if (!old) event(device, 'context_received', snapshot.snapshot_id, {manifest_sha256: snapshot.manifest_sha256, file_count: snapshot.files.length});
      return yes({stored: true, replayed: Boolean(old), snapshot_id: snapshot.snapshot_id,
        manifest_sha256: snapshot.manifest_sha256, received_at: item.received_at});
    }
    if (name === 'context_bridge_get_context') {
      const items = [...state.contexts.values()].filter(x => x.device_id === device)
        .sort((a, b) => Date.parse(b.snapshot.observed_at) - Date.parse(a.snapshot.observed_at) || Date.parse(b.received_at) - Date.parse(a.received_at));
      if (!items.length) return yes({found: false});
      const {snapshot, received_at} = items[0];
      return yes({found: true, snapshot, receipt: {received_at, snapshot_id: snapshot.snapshot_id, manifest_sha256: snapshot.manifest_sha256}});
    }
    if (name === 'context_bridge_enqueue') {
      const id = key(device, body.p_request_id); const old = state.requests.get(id);
      if (old && (old.kind !== body.p_kind || old.session !== body.p_session || old.question !== body.p_question)) return no('idempotency_conflict');
      const item = old || {device_id: device, id: body.p_request_id, kind: body.p_kind,
        session: body.p_session, question: body.p_question, status: 'pending', created_at: iso(), attempts: 0};
      state.requests.set(id, item);
      if (!old) event(device, 'request_enqueued', item.id, {kind: item.kind});
      return yes({created: true, replayed: Boolean(old), request: {id: item.id, status: item.status, created_at: item.created_at}});
    }
    if (name === 'context_bridge_get_request') {
      const item = state.requests.get(key(device, body.p_request_id));
      return yes(item ? {found: true, request: view(item)} : {found: false});
    }
    if (name === 'context_bridge_claim') {
      const items = [...state.requests.values()].filter(x => x.device_id === device);
      for (const item of items) if (item.status === 'leased' && Date.parse(item.lease_until) <= now()) {
        item.status = 'pending'; delete item.lease_token; delete item.lease_until;
        event(device, 'lease_expired', item.id);
      }
      if (items.some(x => x.status === 'leased')) return yes({claimed: false, reason: 'active_request'});
      const item = items.filter(x => x.status === 'pending').sort((a, b) => a.created_at.localeCompare(b.created_at) || a.id.localeCompare(b.id))[0];
      if (!item) return yes({claimed: false, reason: 'no_pending_request'});
      item.status = 'leased'; item.lease_token = (++state.leaseCounter).toString(16).padStart(64, '0');
      item.lease_until = new Date(now() + body.p_lease_seconds * 1000).toISOString(); item.attempts++;
      event(device, 'request_claimed', item.id, {attempt: item.attempts, lease_until: item.lease_until});
      return yes({claimed: true, request: {id: item.id, kind: item.kind, session: item.session, question: item.question,
        lease_token: item.lease_token, lease_until: item.lease_until}});
    }
    if (name === 'context_bridge_reply') {
      const item = state.requests.get(key(device, body.p_request_id));
      if (!item) return no('request_not_found');
      if (item.status === 'answered') {
        if (item.lease_token !== body.p_lease_token || !isDeepStrictEqual(item.answer, body.p_answer) || Date.parse(item.observed_at) !== Date.parse(body.p_observed_at)) return no('idempotency_conflict');
        return yes({accepted: true, replayed: true, id: item.id, answered_at: item.answered_at});
      }
      if (item.status !== 'leased' || item.lease_token !== body.p_lease_token || Date.parse(item.lease_until) <= now()) return no('lease_conflict');
      item.status = 'answered'; item.answer = structuredClone(body.p_answer); item.observed_at = body.p_observed_at; item.answered_at = iso();
      event(device, 'request_answered', item.id, {ok: item.answer.ok ?? null, observed_at: item.observed_at});
      return yes({accepted: true, replayed: false, id: item.id, answered_at: item.answered_at});
    }
    return new Response('Unknown RPC', {status: 404});
  }
  return {state, fetch};
}
