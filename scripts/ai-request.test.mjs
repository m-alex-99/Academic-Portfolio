import { readFile } from 'node:fs/promises';
import { strict as assert } from 'node:assert';
import { createRequire } from 'node:module';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';

const require = createRequire(import.meta.url);
const source = (await readFile(new URL('../src/components/AiAssistant.tsx', import.meta.url), 'utf8'))
  .replaceAll('import.meta.env', 'env');
const js = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
}).outputText;

function render(fetch) {
  const exports = {};
  const states = [];
  const timeouts = [];
  const deadline = new AbortController();
  runInNewContext(`${js}\nexports.TestAiPanel = AiPanel;`, {
    exports, fetch, env: {}, Error,
    localStorage: { getItem: () => JSON.stringify({ endpoint: 'https://ai.example/', model: 'test', apiKey: 'test-key' }) },
    AbortSignal: { timeout: (ms) => { timeouts.push(ms); return deadline.signal; } },
    require: (id) => {
      if (id === 'react') return {
        useEffect: () => {}, useMemo: (callback) => callback(), useRef: (value) => ({ current: value }),
        useState: (initial) => {
          const index = states.length;
          states.push(index === 2 ? true : index === 6 ? 'test offer' : typeof initial === 'function' ? initial() : initial);
          return [states[index], (value) => { states[index] = value; }];
        },
      };
      if (id === '../cv/downloadCv') return { downloadGeneratedCv: async () => {} };
      if (id === '../data/store') return { useContent: () => ({ content: { profile: {}, projects: [] } }) };
      if (id === '../admin') return { useAdmin: () => ({ isAdmin: true }) };
      if (id === '../i18n') return { useLang: () => ({ lang: 'es' }) };
      return require(id);
    },
  });
  const nodes = [];
  function visit(node) {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) return node.forEach(visit);
    nodes.push(node);
    visit(node.props?.children);
  }
  visit(exports.TestAiPanel());
  return { send: nodes.find((node) => node.type === 'button' && node.props.children === 'Enviar').props.onClick, states, deadline, timeouts };
}

test('AI requests use a 60-second deadline and prevent duplicate jobs before the UI updates', async () => {
  let finish;
  let calls = 0;
  const body = new Promise((resolve) => { finish = resolve; });
  const result = render(async (_, options) => {
    calls += 1;
    assert.equal(options.signal, result.deadline.signal);
    const systemMessage = JSON.parse(options.body).messages[0];
    assert.equal(systemMessage.role, 'system');
    assert.match(systemMessage.content, /brief explanation in Spanish/);
    assert.match(systemMessage.content, /"technical".*"soft"/s);
    assert.match(systemMessage.content, /Current offer:\n\(still empty\)/);
    return { ok: true, json: () => body };
  });
  const first = result.send();
  await result.send();
  assert.equal(calls, 1);
  assert.deepEqual(result.timeouts, [60_000]);
  finish({ choices: [{ message: { content: '{"reply":"Correcto","technical":[],"soft":[],"unsupported":[]}' } }] });
  await first;
  assert.equal(result.states[7], false);
  assert.equal(result.states[8], '');
  assert.equal(result.states[5][1].text, 'Correcto');
});

test('AI rejects malformed or empty responses without reporting a successful assistant reply', async () => {
  for (const body of [{}, { choices: [] }, { choices: [{ message: { content: '' } }] }]) {
    const result = render(async () => Response.json(body));
    await result.send();
    assert.equal(result.states[7], false);
    assert.match(result.states[8], /respuesta no válida|contenido de respuesta/);
    assert.equal(result.states[5].length, 1);
  }
});

test('AI aborts stalled response bodies and releases the UI with an explicit timeout', async () => {
  const result = render(async (_, { signal }) => ({
    ok: true,
    json: () => new Promise((_, reject) => {
      signal.addEventListener('abort', () => reject(new Error('aborted')), { once: true });
    }),
  }));
  const first = result.send();
  await new Promise(setImmediate);
  result.deadline.abort();
  await first;
  assert.equal(result.states[7], false);
  assert.match(result.states[8], /60 segundos/);
  assert.equal(result.states[5].length, 1);
});
