import { readFile } from 'node:fs/promises';
import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import ts from 'typescript';

const source = await readFile(new URL('../src/data/publishContent.ts', import.meta.url), 'utf8');
const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } }).outputText;
const { publishContent } = await import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`);
const content = { profile: { summary: { es: 'Descripción actualizada · vídeo', en: 'Updated description' } }, projects: [] };
const file = { sha: 'file-sha', content: Buffer.from(JSON.stringify({ profile: {}, projects: [] })).toString('base64') };

function mock(t, responses) {
  const calls = [];
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    calls.push({ url, ...options, body: options.body ? JSON.parse(options.body) : undefined });
    const response = responses.shift();
    if (response instanceof Error) throw response;
    assert.ok(response, `Unexpected request to ${url}`);
    return new Response(JSON.stringify(response.body), { status: response.status ?? 200 });
  });
  return calls;
}
const reads = () => [
  { body: { default_branch: 'main' } },
  { body: { object: { sha: 'head-sha' } } },
  { body: file },
];

test('creates a branch, commits UTF-8 content and opens a PR without changing main', async (t) => {
  const calls = mock(t, [...reads(), { status: 201, body: {} }, { body: {} }, { status: 201, body: { html_url: 'https://github.com/owner/site/pull/42' } }]);
  const url = await publishContent(content, 'test-token', 'owner/site');
  assert.equal(url, 'https://github.com/owner/site/pull/42');
  assert.equal(calls[2].url, 'https://api.github.com/repos/owner/site/contents/public/content.json?ref=head-sha');
  assert.match(calls[3].body.ref, /^refs\/heads\/portfolio-content-/);
  assert.equal(calls[3].body.sha, 'head-sha');
  assert.equal(calls[4].body.branch, calls[3].body.ref.slice('refs/heads/'.length));
  assert.equal(calls[4].body.sha, 'file-sha');
  assert.deepEqual(JSON.parse(Buffer.from(calls[4].body.content, 'base64').toString('utf8')), content);
  assert.equal(calls[5].body.base, 'main');
  assert.equal(calls[5].body.head, calls[4].body.branch);
  assert.equal(calls[5].body.title, 'Update portfolio content');
  assert.match(calls[5].body.body, /Review the changes to `public\/content\.json` before merging/);
  assert.ok(calls.every((call) => call.headers.Authorization === 'Bearer test-token'));
  assert.equal(calls.length, 6);
});

test('unchanged content does not create a branch or PR', async (t) => {
  const calls = mock(t, [...reads().slice(0, 2), { body: { ...file, content: Buffer.from(JSON.stringify(content, null, 4)).toString('base64') } }]);
  await assert.rejects(publishContent(content, 'test-token', 'owner/site'), /No hay cambios/);
  assert.equal(calls.length, 3);
});

test('missing write permission surfaces an error and does not proceed to a commit', async (t) => {
  const calls = mock(t, [...reads(), { status: 403, body: {} }]);
  await assert.rejects(publishContent(content, 'test-token', 'owner/site'), /Contents y Pull requests.*Comprueba la rama/);
  assert.equal(calls.length, 4);
});

test('uncertain PR creation preserves the recovery branch and never retries', async (t) => {
  const calls = mock(t, [...reads(), { status: 201, body: {} }, { body: {} }, new Error('Network interrupted')]);
  await assert.rejects(publishContent(content, 'test-token', 'owner/site'), /Network interrupted.*operación podría haberse completado parcialmente.*borrador local se conserva/);
  assert.equal(calls.length, 6);
});

test('invalid destination or missing session causes no network requests', async (t) => {
  const calls = mock(t, []);
  await assert.rejects(publishContent(content, 'test-token', 'owner/site/../../other'), /VITE_GITHUB_REPOSITORY/);
  await assert.rejects(publishContent(content, '', 'owner/site'), /Inicia sesión/);
  assert.equal(calls.length, 0);
});
