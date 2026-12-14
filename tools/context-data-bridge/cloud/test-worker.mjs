import test from 'node:test';
import assert from 'node:assert/strict';
import {webcrypto} from 'node:crypto';
import {handle, sha256} from './worker.mjs';
import {makeFakeSupabase} from './test/fixture.mjs';

const operator = 'operator-test-value-with-at-least-32-characters';
const device = 'device-test-value-with-at-least-32-characters';
const id1 = '00000000-0000-4000-8000-000000000001';
const id2 = '00000000-0000-4000-8000-000000000002';
const id3 = '00000000-0000-4000-8000-000000000003';

async function setup() {
  let time = Date.parse('2026-12-13T20:00:00Z');
  const env = {DEVICE_ID: 'mac-test', SUPABASE_URL: 'https://example.supabase.co',
    SUPABASE_SERVICE_ROLE_KEY: 'not-a-real-supabase-service-key',
    OPERATOR_TOKEN_SHA256: await sha256(operator, webcrypto), DEVICE_TOKEN_SHA256: await sha256(device, webcrypto)};
  const db = makeFakeSupabase({now: () => time});
  async function call(path, method = 'GET', body, role = 'operator', overrides = {}) {
    const token = role === 'operator' ? operator : role === 'device' ? device : role;
    const headers = {'Content-Type': 'application/json', ...token ? {Authorization: `Bearer ${token}`} : {}};
    const request = new Request(`https://bridge.example${path}`, {method, headers,
      ...(body !== undefined ? {body: JSON.stringify(body)} : {})});
    const response = await handle(request, env, {fetch: db.fetch, now: () => time, crypto: webcrypto, ...overrides});
    return {status: response.status, data: await response.json(), headers: response.headers};
  }
  const base = '/v1/devices/mac-test';
  async function snapshot(id = id1, files = [{path: 'docs/context.md', content: 'Contexto próprio.'}]) {
    const withHashes = await Promise.all(files.map(async file => ({...file, sha256: await sha256(file.content, webcrypto)})));
    const entries = withHashes.map(({path, sha256}) => ({path, sha256})).sort((a, b) => a.path < b.path ? -1 : a.path > b.path ? 1 : 0);
    return {snapshot_id: id, observed_at: new Date(time).toISOString(),
      manifest_sha256: await sha256(JSON.stringify(entries), webcrypto), files: withHashes, facts: {system: 'test'}};
  }
  const enqueue = (id = id1, question = 'Qual é o cofre?') => call(`${base}/requests`, 'POST', {id, kind: 'ask', session: 'obsidian', question});
  const claim = (lease_seconds = 600) => call(`${base}/claim`, 'POST', {lease_seconds}, 'device');
  return {env, db, call, base, snapshot, enqueue, claim, advance: ms => { time += ms; }, observed: () => new Date(time).toISOString()};
}

test('health is public; missing/wrong role/bound-device authentication never reaches storage', async () => {
  const s = await setup();
  assert.equal((await s.call('/health', 'GET', undefined, null)).status, 200);
  assert.equal((await s.call(`${s.base}/context`, 'GET', undefined, null)).status, 401);
  assert.equal((await s.call(`${s.base}/context`, 'GET', undefined, 'bad-token-with-more-than-thirty-two-chars')).status, 401);
  assert.equal((await s.call(`${s.base}/context`, 'GET', undefined, 'device')).status, 403);
  assert.equal((await s.call(`${s.base}/context`, 'PUT', await s.snapshot())).status, 403);
  assert.equal((await s.call('/v1/devices/another/context')).status, 403);
  assert.equal(s.db.state.calls.length, 0);
});

test('snapshot hashes are checked, immutable IDs replay once, and freshness follows observation', async () => {
  const s = await setup(); const snapshot = await s.snapshot();
  const bad = structuredClone(snapshot); bad.files[0].content += 'tampered';
  assert.equal((await s.call(`${s.base}/context`, 'PUT', bad, 'device')).data.error, 'file_hash_mismatch');
  const put = await s.call(`${s.base}/context`, 'PUT', snapshot, 'device');
  assert.equal(put.status, 200); assert.equal(put.data.replayed, false);
  assert.equal((await s.call(`${s.base}/context`, 'PUT', snapshot, 'device')).data.replayed, true);
  const conflict = {...snapshot, facts: {changed: true}};
  assert.equal((await s.call(`${s.base}/context`, 'PUT', conflict, 'device')).status, 409);
  s.advance(301000);
  const get = await s.call(`${s.base}/context`);
  assert.deepEqual(get.data.freshness, {max_age_seconds: 300, age_seconds: 301, stale: true, observed_in_future: false});
  assert.equal(s.db.state.events.filter(e => e.action === 'context_received').length, 1);
  assert.equal(get.headers.get('Cache-Control'), 'no-store');
});

test('snapshot rejects traversal, duplicate paths, invalid dates and manifest mismatch', async () => {
  const s = await setup();
  for (const path of ['../private.md', '/absolute.md', 'notes/.private.json', 'C:\\private.md', 'notes/%2e%2e/x.md', 'media.mp4']) {
    const snapshot = await s.snapshot(id1, [{path, content: 'x'}]);
    assert.equal((await s.call(`${s.base}/context`, 'PUT', snapshot, 'device')).status, 400, path);
  }
  const duplicate = await s.snapshot(id1, [{path: 'a.md', content: 'x'}, {path: 'a.md', content: 'x'}]);
  assert.equal((await s.call(`${s.base}/context`, 'PUT', duplicate, 'device')).data.error, 'invalid_file');
  const date = {...await s.snapshot(), observed_at: '2026-02-31T00:00:00Z'};
  assert.equal((await s.call(`${s.base}/context`, 'PUT', date, 'device')).data.error, 'invalid_timestamp');
  const future = {...await s.snapshot(), observed_at: '2026-12-14T00:00:00Z'};
  assert.equal((await s.call(`${s.base}/context`, 'PUT', future, 'device')).status, 400);
  const manifest = {...await s.snapshot(), manifest_sha256: '0'.repeat(64)};
  assert.equal((await s.call(`${s.base}/context`, 'PUT', manifest, 'device')).data.error, 'manifest_hash_mismatch');
  const tooMany = await s.snapshot(id1, Array.from({length: 21}, (_, n) => ({path: `f${n}.md`, content: 'x'})));
  assert.equal((await s.call(`${s.base}/context`, 'PUT', tooMany, 'device')).status, 400);
  const malformed = await s.snapshot(id1, [{path: 'a.md', content: '\ud800'}]);
  assert.equal((await s.call(`${s.base}/context`, 'PUT', malformed, 'device')).data.error, 'invalid_file');
});

test('Unicode manifest matches Python compact UTF-8/codepoint ordering', async () => {
  const s = await setup();
  const body = await s.snapshot(id1, ['🚀.md', '\ue000.md', 'á.md'].map(path => ({path, content: 'conteúdo'})));
  // Independently computed with Python json.dumps(ensure_ascii=False,separators=(',',':')).
  body.manifest_sha256 = '0cdc8a7c3632fd25107e6c76267918290b3d4df96059e3fac26fd403bbb0998f';
  assert.equal((await s.call(`${s.base}/context`, 'PUT', body, 'device')).status, 200);
});

test('requests are allowlisted, idempotent and readable without capability tokens', async () => {
  const s = await setup();
  assert.equal((await s.enqueue()).data.replayed, false);
  assert.equal((await s.enqueue()).data.replayed, true);
  assert.equal((await s.enqueue(id1, 'Outra pergunta')).status, 409);
  assert.equal((await s.call(`${s.base}/requests`, 'POST', {id: id2, kind: 'shell', session: 'mac', question: 'anything'})).status, 400);
  assert.equal((await s.call(`${s.base}/requests`, 'POST', {id: id2, kind: 'facts', session: '../mac', question: ''})).status, 400);
  assert.equal((await s.call(`${s.base}/requests`, 'POST', {id: id2, kind: 'facts', session: 'mac', command: 'anything'})).status, 400);
  const ticket = (await s.claim()).data.request;
  assert.equal(ticket.id, id1);
  const get = await s.call(`${s.base}/requests/${id1}`);
  assert.equal(get.data.request.status, 'leased');
  assert.ok(!JSON.stringify(get.data).includes(ticket.lease_token));
  assert.equal((await s.call(`${s.base}/requests/${id3}`)).status, 404);
  const leaked = await s.call(`${s.base}/requests/${id1}`, 'GET', undefined, 'operator', {
    fetch: async () => new Response(JSON.stringify({ok: true, found: true,
      request: {id: id1, status: 'leased', lease_token: 'must-not-leak', internal_credential: 'not-for-operator'}}))
  });
  assert.ok(!JSON.stringify(leaked.data).includes('must-not-leak'));
  assert.ok(!JSON.stringify(leaked.data).includes('not-for-operator'));
});

test('one active lease, expiry recovery, stale CAS and replayed answers', async () => {
  const s = await setup(); await s.enqueue(); await s.enqueue(id2);
  const first = (await s.claim(30)).data.request;
  assert.equal((await s.claim()).data.reason, 'active_request');
  s.advance(31000);
  const next = (await s.claim(600)).data.request;
  assert.equal(next.id, id1); assert.notEqual(next.lease_token, first.lease_token);
  const answer = {ok: true, engine: 'facts', facts: {system: 'test'}};
  const body = {lease_token: first.lease_token, answer, observed_at: s.observed()};
  assert.equal((await s.call(`${s.base}/requests/${id1}/result`, 'POST', body, 'device')).data.error, 'lease_conflict');
  body.lease_token = next.lease_token;
  const accepted = await s.call(`${s.base}/requests/${id1}/result`, 'POST', body, 'device');
  assert.equal(accepted.data.replayed, false);
  assert.equal((await s.call(`${s.base}/requests/${id1}/result`, 'POST', body, 'device')).data.replayed, true);
  assert.equal((await s.call(`${s.base}/requests/${id1}/result`, 'POST', {...body, answer: {ok: false}}, 'device')).status, 409);
  const get = await s.call(`${s.base}/requests/${id1}`);
  assert.deepEqual(get.data.request.answer, answer); assert.equal(get.data.request.status, 'answered');
  assert.equal((await s.claim()).data.request.id, id2);
  assert.ok(s.db.state.events.every(e => !JSON.stringify(e).includes('Qual é o cofre?')));
});

test('body cap, JSON errors and upstream failure do not disclose secrets', async () => {
  const s = await setup();
  const big = {...await s.snapshot(), facts: {large: 'x'.repeat(270000)}};
  assert.equal((await s.call(`${s.base}/context`, 'PUT', big, 'device')).status, 413);
  const req = new Request(`https://bridge.example${s.base}/claim`, {method: 'POST',
    headers: {Authorization: `Bearer ${device}`, 'Content-Type': 'application/json'}, body: '{'});
  const result = await handle(req, s.env, {crypto: webcrypto});
  assert.equal(result.status, 400);
  const down = await s.call(`${s.base}/context`, 'GET', undefined, 'operator',
    {fetch: async () => new Response('provider-secret-diagnostic', {status: 401})});
  assert.deepEqual(down.data, {error: 'storage_unavailable'});
  assert.ok(!JSON.stringify(down).includes(s.env.SUPABASE_SERVICE_ROLE_KEY));
});
