import { readFile } from 'node:fs/promises';
import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';

const source = (await readFile(new URL('../src/githubOAuth.ts', import.meta.url), 'utf8'))
  .replaceAll('import.meta.env', 'env');
const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;

function load(fetch) {
  const exports = {};
  const deadline = new AbortController();
  const timeouts = [];
  const location = { href: 'https://example.com/portfolio/?code=test-code&state=test-state', hash: '' };
  const storage = new Map([['portfolio.github.oauth.transaction.v1', JSON.stringify({
    state: 'test-state', verifier: 'v'.repeat(43),
  })]]);
  runInNewContext(js, {
    exports, fetch, URL, Error,
    env: { VITE_GITHUB_CLIENT_ID: 'test-client', VITE_OAUTH_EXCHANGE_URL: 'https://worker.example/' },
    window: { location },
    history: { replaceState: (_, __, url) => { location.href = url; } },
    sessionStorage: {
      getItem: (key) => storage.get(key) ?? null,
      removeItem: (key) => storage.delete(key),
    },
    AbortSignal: { timeout: (ms) => { timeouts.push(ms); return deadline.signal; } },
  });
  return { exports, deadline, timeouts, storage, location };
}

test('OAuth exchange is single-use and accepts only a nonempty access token', async () => {
  let calls = 0;
  const result = load(async (_, options) => {
    calls += 1;
    assert.equal(options.signal, result.deadline.signal);
    assert.equal(JSON.parse(options.body).code, 'test-code');
    return Response.json({ access_token: 'test-access' });
  });
  const first = result.exports.getGitHubOAuthCallback();
  assert.equal(result.exports.getGitHubOAuthCallback(), first);
  assert.equal(await first, 'test-access');
  assert.equal(calls, 1);
  assert.deepEqual(result.timeouts, [30_000]);
  assert.equal(result.storage.size, 0);
  assert.equal(result.location.href, 'https://example.com/portfolio/');
  for (const data of [{}, { access_token: '' }, { access_token: '   ' }]) {
    const invalid = load(async () => Response.json(data));
    await assert.rejects(invalid.exports.getGitHubOAuthCallback(), /Respuesta OAuth no válida/);
  }
});

test('OAuth deadline also aborts a stalled body without retrying the consumed authorization code', async () => {
  let calls = 0;
  const result = load(async (_, { signal }) => {
    calls += 1;
    return {
      ok: true,
      json: () => new Promise((_, reject) => {
        signal.addEventListener('abort', () => reject(new Error('aborted')), { once: true });
      }),
    };
  });
  const first = result.exports.getGitHubOAuthCallback();
  const rejected = assert.rejects(first, /30 segundos/);
  await new Promise(setImmediate);
  result.deadline.abort();
  await rejected;
  assert.equal(result.exports.getGitHubOAuthCallback(), first);
  assert.equal(calls, 1);
  assert.deepEqual(result.timeouts, [30_000]);
  assert.equal(result.storage.size, 0);
});
