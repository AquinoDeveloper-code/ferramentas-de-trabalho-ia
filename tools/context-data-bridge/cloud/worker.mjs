/** HTTPS gateway: selected context and read-only requests, never remote shell. */
const MAX_BODY = 256 * 1024;
const MAX_ANSWER = 64 * 1024;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const HASH = /^[0-9a-f]{64}$/;
const NAME = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/;
const SESSION = /^[A-Za-z0-9_-]{1,64}$/;
const encoder = new TextEncoder();

class HttpError extends Error {
  constructor(status, code) { super(code); this.status = status; this.code = code; }
}

function object(value) { return value !== null && typeof value === 'object' && !Array.isArray(value); }
function fail(code = 'invalid_payload') { throw new HttpError(400, code); }
function keys(value, allowed) {
  if (!object(value) || Object.keys(value).some(key => !allowed.includes(key))) fail();
}
function uuid(value) { if (typeof value !== 'string' || !UUID.test(value)) fail('invalid_id'); return value.toLowerCase(); }
function timestamp(value, now) {
  const parts = typeof value === 'string' && /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.\d{1,9})?(Z|[+-]\d{2}:\d{2})$/.exec(value);
  if (!parts) fail('invalid_timestamp');
  const [year, month, day, hour, minute, second] = parts.slice(1, 7).map(Number);
  const days = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const zone = parts[7];
  if (year < 1970 || month < 1 || month > 12 || day < 1 || day > days || hour > 23 || minute > 59 || second > 59 ||
    (zone !== 'Z' && (Number(zone.slice(1, 3)) > 23 || Number(zone.slice(4, 6)) > 59))) fail('invalid_timestamp');
  const parsed = Date.parse(value);
  if (!Number.isFinite(parsed) || parsed > now + 300_000) fail('invalid_timestamp');
  return new Date(parsed).toISOString();
}
function integer(value, min, max) { if (!Number.isInteger(value) || value < min || value > max) fail(); return value; }
function codepointSort(a, b) {
  const left = Array.from(a.path, char => char.codePointAt(0));
  const right = Array.from(b.path, char => char.codePointAt(0));
  for (let i = 0; i < Math.min(left.length, right.length); i++) if (left[i] !== right[i]) return left[i] - right[i];
  return left.length - right.length;
}
function unicodeValid(text) {
  for (let i = 0; i < text.length; i++) {
    const n = text.charCodeAt(i);
    if (n >= 0xd800 && n <= 0xdbff) { const next = text.charCodeAt(++i); if (!(next >= 0xdc00 && next <= 0xdfff)) return false; }
    else if (n >= 0xdc00 && n <= 0xdfff) return false;
  }
  return true;
}
function pathSafe(path) {
  if (typeof path !== 'string' || !path || path.length > 240 || /[\\:%\u0000-\u001f\u007f-\u009f]/.test(path)) return false;
  if (!/\.(md|json)$/i.test(path) || path.split('/').some(part => !part || part === '..' || part.startsWith('.'))) return false;
  return unicodeValid(path);
}
export async function sha256(text, cryptoImpl = globalThis.crypto) {
  const digest = await cryptoImpl.subtle.digest('SHA-256', encoder.encode(text));
  return Array.from(new Uint8Array(digest), n => n.toString(16).padStart(2, '0')).join('');
}
function equalHash(a, b) {
  let result = 0;
  for (let i = 0; i < 64; i++) result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return result === 0;
}

async function auth(request, env, cryptoImpl) {
  if (!NAME.test(env.DEVICE_ID || '') || !HASH.test(env.OPERATOR_TOKEN_SHA256 || '') || !HASH.test(env.DEVICE_TOKEN_SHA256 || '') || env.OPERATOR_TOKEN_SHA256 === env.DEVICE_TOKEN_SHA256) {
    throw new HttpError(503, 'configuration_required');
  }
  const header = request.headers.get('Authorization') || '';
  const match = /^Bearer ([^\s]{32,512})$/.exec(header);
  if (!match) throw new HttpError(401, 'unauthorized');
  const hash = await sha256(match[1], cryptoImpl);
  const operator = equalHash(hash, env.OPERATOR_TOKEN_SHA256);
  const device = equalHash(hash, env.DEVICE_TOKEN_SHA256);
  if (!operator && !device) throw new HttpError(401, 'unauthorized');
  return operator ? 'operator' : 'device';
}

async function readJSON(request) {
  if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get('Content-Type') || '')) throw new HttpError(415, 'json_required');
  const length = Number(request.headers.get('Content-Length'));
  if (Number.isFinite(length) && length > MAX_BODY) throw new HttpError(413, 'payload_too_large');
  if (!request.body) fail();
  const reader = request.body.getReader();
  const chunks = []; let size = 0;
  while (true) {
    const {value, done} = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_BODY) { await reader.cancel(); throw new HttpError(413, 'payload_too_large'); }
    chunks.push(value);
  }
  const body = new Uint8Array(size); let offset = 0;
  for (const chunk of chunks) { body.set(chunk, offset); offset += chunk.byteLength; }
  try { return JSON.parse(new TextDecoder('utf-8', {fatal: true}).decode(body)); }
  catch { fail('invalid_json'); }
}

export async function validateSnapshot(body, now, cryptoImpl = globalThis.crypto) {
  keys(body, ['snapshot_id', 'observed_at', 'manifest_sha256', 'files', 'facts']);
  const snapshot_id = uuid(body.snapshot_id);
  const observed_at = timestamp(body.observed_at, now);
  if (typeof body.manifest_sha256 !== 'string' || !HASH.test(body.manifest_sha256) || !Array.isArray(body.files) || body.files.length > 20 || !object(body.facts)) fail();
  const seen = new Set(); const files = [];
  for (const file of body.files) {
    keys(file, ['path', 'sha256', 'content']);
    if (!pathSafe(file.path) || seen.has(file.path) || typeof file.content !== 'string' || !unicodeValid(file.content) || typeof file.sha256 !== 'string' || !HASH.test(file.sha256)) fail('invalid_file');
    if (await sha256(file.content, cryptoImpl) !== file.sha256) fail('file_hash_mismatch');
    seen.add(file.path); files.push({path: file.path, sha256: file.sha256, content: file.content});
  }
  const entries = files.map(({path, sha256}) => ({path, sha256})).sort(codepointSort);
  const manifest = await sha256(JSON.stringify(entries), cryptoImpl);
  if (manifest !== body.manifest_sha256) fail('manifest_hash_mismatch');
  return {snapshot_id, observed_at, manifest_sha256: manifest, files, facts: body.facts};
}

async function rpc(env, name, body, fetchImpl) {
  let root;
  try {
    root = new URL(env.SUPABASE_URL);
    if (root.protocol !== 'https:' || root.username || root.password || root.search || root.hash || root.pathname !== '/') throw new Error();
  } catch { throw new HttpError(503, 'configuration_required'); }
  if (typeof env.SUPABASE_SERVICE_ROLE_KEY !== 'string' || env.SUPABASE_SERVICE_ROLE_KEY.length < 20) throw new HttpError(503, 'configuration_required');
  let response;
  try {
    response = await fetchImpl(new URL(`/rest/v1/rpc/${name}`, root), {
      method: 'POST', redirect: 'error',
      headers: {'Content-Type': 'application/json', apikey: env.SUPABASE_SERVICE_ROLE_KEY,
        Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`},
      body: JSON.stringify(body), signal: AbortSignal.timeout(15_000)
    });
  } catch { throw new HttpError(502, 'storage_unavailable'); }
  if (!response.ok) throw new HttpError(502, 'storage_unavailable');
  let data;
  try { data = await response.json(); } catch { throw new HttpError(502, 'invalid_storage_response'); }
  if (!object(data) || typeof data.ok !== 'boolean') throw new HttpError(502, 'invalid_storage_response');
  if (!data.ok) {
    const errors = {idempotency_conflict: 409, lease_conflict: 409, request_not_found: 404, invalid_payload: 400};
    throw new HttpError(errors[data.error] || 502, errors[data.error] ? data.error : 'storage_unavailable');
  }
  const {ok, ...result} = data;
  return result;
}

function reply(data, status = 200, extra = {}) {
  return new Response(JSON.stringify(data), {status, headers: {
    'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff', ...extra
  }});
}
function freshness(observed, now, maxAge) {
  const instant = Date.parse(observed);
  if (!Number.isFinite(instant)) throw new HttpError(502, 'invalid_storage_response');
  const age = Math.max(0, Math.floor((now - instant) / 1000));
  return {max_age_seconds: maxAge, age_seconds: age, stale: age > maxAge,
    observed_in_future: instant > now};
}

export async function handle(request, env, runtime = {}) {
  const fetchImpl = runtime.fetch || globalThis.fetch;
  const cryptoImpl = runtime.crypto || globalThis.crypto;
  const now = runtime.now ? runtime.now() : Date.now();
  try {
    const url = new URL(request.url);
    if (url.pathname === '/health' && request.method === 'GET') return reply({ok: true, service: 'context-data-bridge', protocol: 1});
    const role = await auth(request, env, cryptoImpl);
    const match = /^\/v1\/devices\/([A-Za-z0-9][A-Za-z0-9_-]{0,63})\/(context|requests|claim)(?:\/([0-9a-fA-F-]{36})(\/result)?)?$/.exec(url.pathname);
    if (!match) throw new HttpError(404, 'not_found');
    const [, device, route, id, result] = match;
    if (device !== env.DEVICE_ID) throw new HttpError(403, 'device_forbidden');
    const permit = required => { if (role !== required) throw new HttpError(403, 'role_forbidden'); };
    const call = (name, data) => rpc(env, name, {p_device_id: device, ...data}, fetchImpl);
    if (route === 'context' && !id) {
      if (request.method === 'PUT') {
        permit('device');
        const snapshot = await validateSnapshot(await readJSON(request), now, cryptoImpl);
        return reply(await call('context_bridge_put_context', {p_snapshot: snapshot}));
      }
      if (request.method === 'GET') {
        permit('operator');
        const ages = url.searchParams.getAll('max_age_seconds');
        if (ages.length > 1 || (ages[0] !== undefined && !/^\d+$/.test(ages[0]))) fail();
        const age = integer(ages[0] === undefined ? 300 : Number(ages[0]), 0, 86400);
        const data = await call('context_bridge_get_context', {});
        if (!data.found) throw new HttpError(404, 'context_not_found');
        if (!object(data.snapshot) || !object(data.receipt)) throw new HttpError(502, 'invalid_storage_response');
        return reply({snapshot: data.snapshot, receipt: data.receipt,
          freshness: freshness(data.snapshot.observed_at, now, age)});
      }
      throw new HttpError(405, 'method_not_allowed');
    }
    if (route === 'requests' && !id && request.method === 'POST') {
      permit('operator');
      const body = await readJSON(request);
      keys(body, ['id', 'kind', 'session', 'question']);
      const requestId = uuid(body.id);
      if (!['facts', 'ask'].includes(body.kind) || typeof body.session !== 'string' || !SESSION.test(body.session)) fail();
      const question = body.question === undefined && body.kind === 'facts' ? '' : body.question;
      if (typeof question !== 'string' || question.length > 8000 || (body.kind === 'ask' && !question.trim())) fail();
      return reply(await call('context_bridge_enqueue', {p_request_id: requestId, p_kind: body.kind,
        p_session: body.session, p_question: question}));
    }
    if (route === 'requests' && id && !result && request.method === 'GET') {
      permit('operator');
      const data = await call('context_bridge_get_request', {p_request_id: uuid(id)});
      if (!data.found) throw new HttpError(404, 'request_not_found');
      if (!object(data.request)) throw new HttpError(502, 'invalid_storage_response');
      const {id: requestId, kind, session, question, status, created_at, answered_at, observed_at, answer} = data.request;
      return reply({request: {id: requestId, kind, session, question, status, created_at, answered_at, observed_at, answer}});
    }
    if (route === 'claim' && !id && request.method === 'POST') {
      permit('device');
      const body = await readJSON(request);
      keys(body, ['lease_seconds']);
      const seconds = integer(body.lease_seconds === undefined ? 600 : body.lease_seconds, 30, 900);
      return reply(await call('context_bridge_claim', {p_lease_seconds: seconds}));
    }
    if (route === 'requests' && id && result && request.method === 'POST') {
      permit('device');
      const body = await readJSON(request);
      keys(body, ['lease_token', 'answer', 'observed_at']);
      if (typeof body.lease_token !== 'string' || !/^[A-Za-z0-9_-]{32,128}$/.test(body.lease_token) || !object(body.answer)) fail();
      if (encoder.encode(JSON.stringify(body.answer)).byteLength > MAX_ANSWER) throw new HttpError(413, 'answer_too_large');
      return reply(await call('context_bridge_reply', {p_request_id: uuid(id), p_lease_token: body.lease_token,
        p_answer: body.answer, p_observed_at: timestamp(body.observed_at, now)}));
    }
    throw new HttpError(405, 'method_not_allowed');
  } catch (error) {
    if (error instanceof HttpError) return reply({error: error.code}, error.status);
    return reply({error: 'internal_error'}, 500);
  }
}

export default {fetch: handle};
