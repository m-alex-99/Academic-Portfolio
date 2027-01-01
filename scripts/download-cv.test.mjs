import { readFile } from 'node:fs/promises';
import { strict as assert } from 'node:assert';
import { createRequire } from 'node:module';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';

const require = createRequire(import.meta.url);
const source = (await readFile(new URL('../src/components/DownloadCvButton.tsx', import.meta.url), 'utf8'))
  .replaceAll('import.meta.env', 'env');
const js = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
}).outputText;

function render({ generate, cv = {}, sample = false, lang = 'es' }) {
  const alerts = [];
  const errors = [];
  const downloads = [];
  let busy = false;
  const exports = {};
  runInNewContext(js, {
    exports, env: { VITE_DATASET: sample ? 'sample' : 'personal' },
    console: { error: (...args) => errors.push(args) },
    window: { alert: (message) => alerts.push(message) },
    document: {
      createElement: () => {
        const anchor = { click: () => downloads.push(anchor.href) };
        return anchor;
      },
    },
    require: (id) => {
      if (id === 'react') return { useState: () => [busy, (value) => { busy = value; }], useRef: () => ({ current: false }) };
      if (id === '../cv/downloadCv') return { downloadGeneratedCv: generate };
      if (id === '../data/store') return { useContent: () => ({ content: { profile: { cv } } }) };
      if (id === '../i18n') return { useLang: () => ({ lang, t: { downloadCv: 'Descargar CV' } }) };
      if (id === '../utils') return { assetUrl: (path) => `/assets/${path}`, isPlaceholder: (value) => value.includes('[TODO:') };
      return require(id);
    },
  });
  return { button: exports.default(), alerts, errors, downloads, busy: () => busy };
}

test('prevents duplicate PDF jobs before React updates and allows another download afterwards', async () => {
  let calls = 0;
  let finish;
  const result = render({ generate: () => {
    calls += 1;
    return new Promise((resolve) => { finish = resolve; });
  } });
  const first = result.button.props.onClick();
  await result.button.props.onClick();
  assert.equal(calls, 1);
  assert.equal(result.busy(), true);
  finish();
  await first;
  assert.equal(result.busy(), false);
  const next = result.button.props.onClick();
  assert.equal(calls, 2);
  finish();
  await next;
  assert.deepEqual(result.alerts, []);
  assert.deepEqual(result.downloads, []);
});

test('reports generation errors before using a potentially stale or differently localized static CV', async () => {
  const error = new Error('PDF failed');
  const result = render({ generate: async () => { throw error; }, cv: { es: 'cv-es.pdf' }, lang: 'en' });
  await result.button.props.onClick();
  assert.equal(result.errors[0][1], error);
  assert.match(result.alerts[0], /static PDF.*latest changes or selected language/);
  assert.deepEqual(result.downloads, ['/assets/cv-es.pdf']);
  assert.equal(result.busy(), false);
});

test('does not download nonexistent, placeholder or personal fallback PDFs in sample mode', async () => {
  for (const options of [{}, { cv: { es: '[TODO: URL]' } }, { cv: { es: 'cv-es.pdf' }, sample: true }]) {
    const result = render({ ...options, generate: async () => { throw new Error('PDF failed'); } });
    await result.button.props.onClick();
    assert.deepEqual(result.downloads, []);
    assert.deepEqual(result.alerts, ['No se pudo generar el CV.']);
    assert.equal(result.busy(), false);
  }
});
