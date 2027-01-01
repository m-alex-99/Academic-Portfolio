import { test, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import worker from './worker.mjs';

const originalFetch = globalThis.fetch;
afterEach(() => { globalThis.fetch = originalFetch; });
const env = { CALLBACK_URL: 'https://example.com/portfolio/', GITHUB_CLIENT_ID: 'client', GITHUB_CLIENT_SECRET: 'secret' };
const request = (origin, body) => new Request('https://worker.example/', {
  method: 'POST',
  headers: { Origin: origin, 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
});

test('rejects other origins and malformed requests without calling GitHub', async () => {
  globalThis.fetch = () => { throw new Error('unexpected request'); };
  assert.equal((await worker.fetch(request('https://other.example', {}), env)).status, 403);
  assert.equal((await worker.fetch(request('https://example.com', { code: 'code', verifier: 'short' }), env)).status, 400);
});

test('exchanges a valid code using the configured callback and hides the refresh token', async () => {
  globalThis.fetch = async (url, options) => {
    assert.equal(url, 'https://github.com/login/oauth/access_token');
    const body = JSON.parse(options.body);
    assert.equal(body.redirect_uri, env.CALLBACK_URL);
    assert.equal(body.code_verifier, 'a'.repeat(43));
    return Response.json({ access_token: 'access', refresh_token: 'refresh' });
  };
  const response = await worker.fetch(request('https://example.com', { code: 'code', verifier: 'a'.repeat(43) }), env);
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('access-control-allow-origin'), 'https://example.com');
  assert.equal(response.headers.get('cache-control'), 'no-store');
  assert.deepEqual(await response.json(), { access_token: 'access' });
});

test('reports rejected codes and network failures', async () => {
  const input = { code: 'code', verifier: 'a'.repeat(43) };
  globalThis.fetch = async () => Response.json({ error: 'bad_verification_code' });
  assert.equal((await worker.fetch(request('https://example.com', input), env)).status, 401);
  globalThis.fetch = async () => { throw new Error('offline'); };
  assert.equal((await worker.fetch(request('https://example.com', input), env)).status, 502);
});

test('bounds the GitHub exchange to 30 seconds and reports an upstream timeout as 502', async (t) => {
  const signal = AbortSignal.abort();
  t.mock.method(AbortSignal, 'timeout', (ms) => {
    assert.equal(ms, 30_000);
    return signal;
  });
  globalThis.fetch = async (_, options) => {
    assert.equal(options.signal, signal);
    throw new DOMException('Timed out', 'TimeoutError');
  };
  const response = await worker.fetch(request('https://example.com', { code: 'code', verifier: 'a'.repeat(43) }), env);
  assert.equal(response.status, 502);
  assert.equal(response.headers.get('cache-control'), 'no-store');
});
