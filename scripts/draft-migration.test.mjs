import { readFile } from 'node:fs/promises';
import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import ts from 'typescript';

const source = await readFile(new URL('../src/data/draftMigration.ts', import.meta.url), 'utf8');
const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } }).outputText;
const { upgradeWeCallDraft } = await import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`);

const published = {
  links: { code: 'https://example.com/code', demo: 'https://example.com/demo', product: 'https://example.com/installer' },
};

test('upgrades only old WeCall placeholders and preserves customized content', () => {
  const draft = {
    profile: { name: 'Custom profile' },
    projects: [
      { slug: 'wecall', title: 'Custom title', links: { code: '[TODO: URL]', demo: 'https://example.com/custom', product: '[TODO: URL]' } },
      { slug: 'other', links: { code: '[TODO: URL]', demo: '[TODO: URL]', product: '[TODO: URL]' } },
    ],
  };
  const upgraded = upgradeWeCallDraft(draft, published);
  assert.equal(upgraded.profile, draft.profile);
  assert.equal(upgraded.projects[0].title, 'Custom title');
  assert.deepEqual(upgraded.projects[0].links, {
    code: published.links.code, demo: 'https://example.com/custom', product: published.links.product,
  });
  assert.equal(upgraded.projects[1], draft.projects[1]);
  assert.equal(draft.projects[0].links.product, '[TODO: URL]');
  assert.equal(upgraded.wecallLinksUpdated, true);
});

test('does not repeat migration or add a deleted project', () => {
  const migrated = { wecallLinksUpdated: true, projects: [{ slug: 'wecall', links: { product: '[TODO: URL]' } }] };
  assert.equal(upgradeWeCallDraft(migrated, published), migrated);
  const deleted = { projects: [{ slug: 'other' }] };
  assert.equal(upgradeWeCallDraft(deleted, published), deleted);
  assert.equal(upgradeWeCallDraft(deleted, undefined), deleted);
});

test('adds the installer card once without replacing a customized draft', () => {
  const installer = { title: { es: 'Instalador para Windows', en: 'Windows installer' }, description: { es: 'Instalador', en: 'Installer' } };
  const current = { ...published, architecture: [installer] };
  const custom = { title: { es: 'Personalizado', en: 'Custom' }, description: { es: 'Mi contenido', en: 'My content' } };
  const draft = { wecallLinksUpdated: true, profile: { name: 'Custom' }, projects: [
    { slug: 'wecall', links: { ...published.links }, architecture: [custom] },
  ] };
  const upgraded = upgradeWeCallDraft(draft, current);
  assert.equal(upgraded.profile, draft.profile);
  assert.deepEqual(upgraded.projects[0].architecture, [custom, installer]);
  assert.deepEqual(draft.projects[0].architecture, [custom]);
  assert.equal(upgraded.wecallInstallerCardUpdated, true);
  const removed = { ...upgraded, projects: [{ ...upgraded.projects[0], architecture: [custom] }] };
  assert.equal(upgradeWeCallDraft(removed, current), removed);

  const existing = { ...draft, projects: [{ ...draft.projects[0], architecture: [custom, installer] }] };
  assert.deepEqual(upgradeWeCallDraft(existing, current).projects[0].architecture, [custom, installer]);
});
