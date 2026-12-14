// Test-only TLS adapter: real Worker, in-memory replacement for PostgREST.
import https from 'node:https';
import fs from 'node:fs';
import {webcrypto} from 'node:crypto';
import {handle, sha256} from '../cloud/worker.mjs';
import {makeFakeSupabase} from '../cloud/test/fixture.mjs';

const storage = makeFakeSupabase();
const env = {
  DEVICE_ID: 'mac-test', SUPABASE_URL: 'https://storage.fixture.invalid',
  SUPABASE_SERVICE_ROLE_KEY: 'test-only-storage-key-not-production',
  OPERATOR_TOKEN_SHA256: await sha256(process.env.TEST_OPERATOR_TOKEN, webcrypto),
  DEVICE_TOKEN_SHA256: await sha256(process.env.TEST_DEVICE_TOKEN, webcrypto),
};
const server = https.createServer({key: fs.readFileSync(process.argv[2]), cert: fs.readFileSync(process.argv[3])}, async (req, res) => {
  try {
    const chunks = []; let size = 0;
    for await (const part of req) {
      size += part.length;
      if (size > 512 * 1024) { res.writeHead(413); res.end(); return; }
      chunks.push(part);
    }
    const body = ['GET', 'HEAD'].includes(req.method) ? undefined : Buffer.concat(chunks);
    const input = new Request(`https://localhost:${server.address().port}${req.url}`, {method: req.method, headers: req.headers, body});
    const output = await handle(input, env, {fetch: storage.fetch, crypto: webcrypto});
    res.writeHead(output.status, Object.fromEntries(output.headers));
    res.end(Buffer.from(await output.arrayBuffer()));
  } catch {
    res.writeHead(500); res.end('{"error":"test_adapter_error"}');
  }
});
server.listen(0, '127.0.0.1', () => process.stdout.write(JSON.stringify({port: server.address().port}) + '\n'));
process.on('SIGTERM', () => server.close(() => process.exit(0)));
