import { readFile } from 'node:fs/promises';
import { strict as assert } from 'node:assert';
import { createRequire } from 'node:module';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';

const source = await readFile(new URL('../src/data/draftMigration.ts', import.meta.url), 'utf8');
const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } }).outputText;
const { upgradeProfileLocation, upgradeWeCallDraft, upgradeProjectDrafts } = await import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`);

test('preserves legacy profile locations and already localized values', () => {
  assert.deepEqual(upgradeProfileLocation('Custom location'), { es: 'Custom location', en: 'Custom location' });
  assert.deepEqual(upgradeProfileLocation(''), { es: '', en: '' });
  const localized = { es: 'Madrid, España', en: 'Madrid, Spain' };
  assert.equal(upgradeProfileLocation(localized), localized);
});

test('CV uses the selected profile location and formats language levels', async () => {
  const source = await readFile(new URL('../src/cv/CvDocument.tsx', import.meta.url), 'utf8');
  const js = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
  }).outputText;
  const require = createRequire(import.meta.url);
  const exports = {};
  runInNewContext(js, {
    exports,
    require: (id) => {
      if (id === '@react-pdf/renderer') return {
        Document: 'Document', Page: 'Page', Text: 'Text', View: 'View',
        Font: { registerHyphenationCallback() {} }, StyleSheet: { create: (styles) => styles },
      };
      if (id === '../utils') return { isPlaceholder: () => false, stripTodo: (text) => text };
      return require(id);
    },
  });
  const profile = {
    name: 'Test', headline: { es: 'Perfil', en: 'Profile' },
    location: { es: 'Madrid, España', en: 'Madrid, Spain' },
    email: 'test@example.com', linkedin: '', github: '',
    summary: { es: '', en: '' }, skills: [], experience: [], education: [],
    training: [], softSkills: [], languages: [
      { name: { es: 'Inglés', en: 'English' }, level: { es: 'Avanzado (B2)', en: 'Advanced (B2)' } },
      { name: { es: 'Español', en: 'Spanish' }, level: { es: 'Nativo', en: 'Native' } },
    ],
  };
  for (const [lang, expected, other, languages] of [
    ['es', 'Madrid, España', 'Madrid, Spain', 'Inglés: Avanzado (B2), Español: Nativo'],
    ['en', 'Madrid, Spain', 'Madrid, España', 'English: Advanced (B2), Spanish: Native'],
  ]) {
    const tree = JSON.stringify(exports.default({ content: { profile, projects: [] }, lang }));
    assert.ok(tree.includes(expected));
    assert.ok(!tree.includes(other));
    assert.ok(tree.includes(languages));
  }
});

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

test('renames known legacy weCall titles without changing custom drafts or links', () => {
  const original = {
    profile: { name: 'Custom' },
    projects: [
      { slug: 'wecall', title: 'WeCall (v0.6.0)', links: published.links },
      { slug: 'other', title: 'WeCall', links: published.links },
    ],
  };
  const updated = upgradeProjectDrafts(original, [{ slug: 'wecall', ...published }]);
  assert.equal(updated.projects[0].title, 'weCall');
  assert.equal(updated.projects[0].links.product, published.links.product);
  assert.equal(updated.projects[1], original.projects[1]);
  assert.equal(original.projects[0].title, 'WeCall (v0.6.0)');
  assert.equal(upgradeProjectDrafts(updated, [{ slug: 'wecall', ...published }]), updated);
  const custom = { ...original, projects: [{ ...original.projects[0], title: 'My custom title' }] };
  assert.equal(upgradeProjectDrafts(custom, [{ slug: 'wecall', ...published }]), custom);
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

test('adds new optional project sections to old drafts without replacing custom sections', () => {
  const published = [
    {
      slug: 'portfolio',
      links: { code: 'https://example.com/portfolio', demo: 'https://example.com/demo' },
      architectureConnections: [{ from: { es: 'A', en: 'A' }, to: { es: 'B', en: 'B' }, label: { es: 'C', en: 'C' } }],
      showcase: [{ path: 'media/portfolio.png', caption: { es: 'Portfolio', en: 'Portfolio' } }],
    },
  ];
  const draft = { profile: { name: 'Custom' }, projects: [{ slug: 'portfolio', links: published[0].links }] };
  const upgraded = upgradeProjectDrafts(draft, published);
  assert.deepEqual(upgraded.projects[0].architectureConnections, published[0].architectureConnections);
  assert.deepEqual(upgraded.projects[0].showcase, published[0].showcase);

  const custom = {
    ...draft,
    projects: [{
      ...draft.projects[0],
      architectureConnections: [],
      showcase: [{ path: 'media/custom.png', caption: { es: 'Personalizada', en: 'Custom' } }],
    }],
  };
  assert.equal(upgradeProjectDrafts(custom, published), custom);
});

test('adds the requested projects once while preserving custom entries and later deletions', () => {
  const added = ['mymusic', 'mylauncher', 'mycipherwallet'].map((slug) => ({
    slug, title: slug, links: { code: '[TODO: URL]', demo: '[TODO: URL]' },
  }));
  const existing = { slug: 'mymusic', title: 'Custom music', links: added[0].links };
  const draft = { profile: { name: 'Custom' }, projects: [existing] };
  const upgraded = upgradeProjectDrafts(draft, added);
  assert.deepEqual(upgraded.projects.map((project) => project.slug), ['mymusic', 'mylauncher', 'mycipherwallet']);
  assert.equal(upgraded.projects[0], existing);
  assert.equal(upgraded.additionalProjectsAdded, true);
  assert.equal(draft.projects.length, 1);
  const deleted = { ...upgraded, projects: upgraded.projects.slice(0, 1) };
  assert.equal(upgradeProjectDrafts(deleted, added), deleted);
  const customLauncher = { slug: 'mylauncher', title: 'Custom launcher', links: added[1].links };
  const customized = upgradeProjectDrafts({ projects: [customLauncher] }, added);
  assert.equal(customized.projects[0].title, 'Custom launcher');
  assert.equal(customized.projects[0].prominence, 'minor');
  assert.equal(customLauncher.prominence, undefined);
});

test('published additions match the fallback project definitions', async () => {
  const source = await readFile(new URL('../src/data/additionalProjects.ts', import.meta.url), 'utf8');
  const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } }).outputText;
  const { additionalProjects } = await import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`);
  const content = JSON.parse(await readFile(new URL('../public/content.json', import.meta.url), 'utf8'));
  assert.deepEqual(content.projects.filter((project) => additionalProjects.some((item) => item.slug === project.slug)), additionalProjects);
});

test('groups compact cards after main cards without losing original edit indices', async () => {
  const source = await readFile(new URL('../src/data/projectGroups.ts', import.meta.url), 'utf8');
  const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } }).outputText;
  const { groupProjects } = await import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`);
  const projects = [
    { slug: 'main-a' }, { slug: 'minor-a', prominence: 'minor' },
    { slug: 'main-b' }, { slug: 'minor-b', prominence: 'minor' },
  ];
  const groups = groupProjects(projects);
  assert.deepEqual(groups.map((group) => group.map(({ index }) => index)), [[0, 2], [1, 3]]);
  assert.deepEqual(groups.map((group) => group.map(({ project }) => project.slug)), [['main-a', 'main-b'], ['minor-a', 'minor-b']]);
  assert.deepEqual(groupProjects([]), [[], []]);
});

test('removes the retired LTE project from old drafts', () => {
  const published = [{ slug: 'portfolio', links: { code: 'https://example.com', demo: 'https://example.com' } }];
  const draft = {
    profile: { name: 'Custom' },
    projects: [
      { slug: 'lte-analysis', title: 'LTE Performance Analysis', links: published[0].links },
      { slug: 'portfolio', title: 'Portfolio', links: published[0].links },
    ],
  };
  const upgraded = upgradeProjectDrafts(draft, published);
  assert.deepEqual(upgraded.projects.map((project) => project.slug), ['portfolio']);
  assert.deepEqual(draft.projects.map((project) => project.slug), ['lte-analysis', 'portfolio']);
});
