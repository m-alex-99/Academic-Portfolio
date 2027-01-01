import { readFile } from 'node:fs/promises';
import { strict as assert } from 'node:assert';
import { createRequire } from 'node:module';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';

const require = createRequire(import.meta.url);
const source = (await readFile(new URL('../src/admin.tsx', import.meta.url), 'utf8'))
  .replaceAll('import.meta.env', 'env');
const js = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
}).outputText;
const tokenKey = 'portfolio.admin.token.v1';

function load({ fetch, storedToken, admin, configured = true, inputToken = '' }) {
  const states = [];
  const effects = [];
  const storage = new Map(storedToken ? [[tokenKey, storedToken]] : []);
  const exports = {};
  const deadline = new AbortController();
  const timeouts = [];
  runInNewContext(js, {
    exports, fetch, env: {}, URLSearchParams, Error,
    AbortSignal: { timeout: (ms) => { timeouts.push(ms); return deadline.signal; } },
    window: { location: { search: '' } },
    localStorage: {
      getItem: (key) => storage.get(key) ?? null,
      setItem: (key, value) => storage.set(key, value),
      removeItem: (key) => storage.delete(key),
    },
    require: (id) => {
      if (id === 'react') return {
        createContext: () => ({ Provider: 'admin-provider' }),
        useContext: () => admin,
        useCallback: (callback) => callback,
        useMemo: (callback) => callback(),
        useEffect: (callback) => effects.push(callback),
        useState: (initial) => {
          const index = states.length;
          states.push(index === 0 && admin ? inputToken : typeof initial === 'function' ? initial() : initial);
          return [states[index], (value) => { states[index] = value; }];
        },
      };
      if (id === 'react-router-dom') return { Link: 'a' };
      if (id === './githubOAuth') return {
        oauthConfigured: configured,
        getGitHubOAuthCallback: async () => null,
        beginGitHubOAuth: async () => {},
      };
      return require(id);
    },
  });
  return { exports, states, effects, storage, deadline, timeouts };
}

test('only the configured owner can sign in and rejected credentials clear a stale token', async () => {
  let response = Response.json({ login: 'M-ALEX-99' });
  const result = load({ fetch: async () => response, storedToken: 'previous-token' });
  const { value } = result.exports.AdminProvider({ children: null }).props;
  assert.equal(await value.login(' owner-token '), true);
  assert.equal(result.storage.get(tokenKey), 'owner-token');
  assert.equal(result.states[0], true);
  response = Response.json({ login: 'other-account' });
  assert.equal(await value.login('other-token'), false);
  assert.equal(result.storage.has(tokenKey), false);
  assert.equal(result.states[0], false);
  response = new Response(null, { status: 401 });
  assert.equal(await value.login('expired-token'), false);
});

test('session restoration preserves tokens on network/API failures but clears invalid sessions', async () => {
  for (const [fetch, retained, error] of [
    [async () => { throw new Error('offline'); }, true, /conectar con GitHub/],
    [async () => new Response(null, { status: 403 }), true, /HTTP 403/],
    [async () => new Response(null, { status: 503 }), true, /HTTP 503/],
    [async () => Response.json({ unexpected: true }), true, /respuesta de cuenta no válida/],
    [async () => new Response(null, { status: 401 }), false, /sesión guardada ya no es válida/],
    [async () => Response.json({ login: 'other-account' }), false, /sesión guardada ya no es válida/],
  ]) {
    const result = load({ fetch, storedToken: 'saved-token' });
    result.exports.AdminProvider({ children: null });
    result.effects[0]();
    await new Promise(setImmediate);
    assert.equal(result.storage.has(tokenKey), retained);
    assert.equal(result.states[0], false);
    assert.equal(result.states[2], false);
    assert.match(result.states[3], error);
  }
});

test('manual login shows service errors and always releases the form', async () => {
  const result = load({
    admin: {
      isAdmin: false, checking: false, oauthError: '',
      login: async () => { throw new Error('GitHub unavailable'); },
    },
    inputToken: 'test-token',
  });

  const tree = result.exports.AdminLogin();
  const form = tree.props.children.find((node) => node?.type === 'form');
  await form.props.onSubmit({ preventDefault() {} });
  assert.equal(result.states[0], '');
  assert.equal(result.states[1], 'GitHub unavailable');
  assert.equal(result.states[2], false);
});

test('admin verification aborts after its 30-second deadline, including a stalled response body', async () => {
  const result = load({
    storedToken: 'saved-token',
    fetch: async (_, { signal }) => ({
      ok: true, status: 200,
      json: () => new Promise((_, reject) => {
        signal.addEventListener('abort', () => reject(new Error('aborted')), { once: true });
      }),
    }),
  });
  result.exports.AdminProvider({ children: null });
  result.effects[0]();
  await new Promise(setImmediate);
  assert.deepEqual(result.timeouts, [30_000]);
  result.deadline.abort();
  await new Promise(setImmediate);
  assert.equal(result.states[2], false);
  assert.match(result.states[3], /30 segundos/);
  assert.equal(result.storage.get(tokenKey), 'saved-token');
});

test('unconfigured OAuth explains token fallback instead of hiding the reason', () => {
  const result = load({
    configured: false,
    admin: { isAdmin: false, checking: false, oauthError: '' },
  });
  const tree = JSON.stringify(result.exports.AdminLogin());
  assert.ok(tree.includes('OAuth no está configurado'));
  assert.ok(tree.includes('Token de GitHub'));
  assert.ok(!tree.includes('Continuar con GitHub'));
});
