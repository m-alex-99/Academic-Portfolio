import { readFile } from 'node:fs/promises';
import { strict as assert } from 'node:assert';
import { createRequire } from 'node:module';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';

const require = createRequire(import.meta.url);
const source = await readFile(new URL('../src/components/ProjectDetail.tsx', import.meta.url), 'utf8');
const js = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
}).outputText;
const image = (path) => ({ path, caption: { es: path, en: path } });
const makeProject = (showcase, thumbnail) => ({
  slug: 'test', title: 'Test', thumbnail, showcase, tech: [], objectives: [], architecture: [],
  links: { code: '', demo: '' },
});

function render(project, editMode = true) {
  const calls = [];
  const exports = {};
  const editable = () => null;
  runInNewContext(js, {
    exports,
    require: (id) => {
      if (id === 'react-router-dom') return { Link: 'a', useParams: () => ({ slug: 'test' }) };
      if (id === '../data/store') return {
        useContent: () => ({
          content: { projects: [project] }, editMode,
          set: (...args) => calls.push(['set', ...args]),
          setMany: (entries) => calls.push(['setMany', entries]),
        }),
      };
      if (id === './Editable') return { Editable: editable, EditableTags: 'tags', AddButton: 'add', RemoveButton: 'remove' };
      if (id === '../i18n') return { useLang: () => ({ lang: 'es', t: { remove: 'Eliminar' } }) };
      if (id === '../utils') return { assetUrl: (path) => path, isPlaceholder: () => false };
      if (id === './SectionTitle' || id === './ArchitectureDiagram') return { default: 'section-title' };
      return require(id);
    },
  });
  const tree = exports.default();
  const nodes = [];
  function visit(node) {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) return node.forEach(visit);
    nodes.push(node);
    visit(node.props?.children);
  }
  visit(tree);
  return { nodes, calls, editable };
}

test('selects and clears a showcase image for the project card', () => {
  let result = render(makeProject([image('one.png'), image('two.png')]));
  let buttons = result.nodes.filter((node) => node.props?.['aria-pressed'] !== undefined);
  assert.equal(buttons[1].props['aria-pressed'], false);
  buttons[1].props.onClick();
  assert.deepEqual(result.calls[0], ['set', 'projects.0.thumbnail', 'two.png']);

  result = render(makeProject([image('one.png'), image('two.png')], 'two.png'));
  buttons = result.nodes.filter((node) => node.props?.['aria-pressed'] !== undefined);
  assert.equal(buttons[1].props['aria-pressed'], true);
  buttons[1].props.onClick();
  assert.deepEqual(result.calls[0], ['set', 'projects.0.thumbnail', '']);
  assert.equal(render(makeProject([image('')])).nodes.find((node) => node.props?.['aria-pressed'] !== undefined).props.disabled, true);
  assert.equal(render(makeProject([image('one.png')]), false).nodes.some((node) => node.props?.['aria-pressed'] !== undefined), false);
});

test('keeps the selected path in sync after clearing and retyping before blur', () => {
  let result = render(makeProject([image('one.png'), image('two.png')], 'one.png'));
  const field = result.nodes.find((node) => node.type === 'input' && node.props['aria-label'] === 'projects.0.showcase.0.path');
  assert.equal(field.props.defaultValue, 'one.png');
  assert.equal(field.props.onChange, undefined);
  const input = { value: '' };
  input.value = 'renamed.png';
  assert.equal(result.calls.length, 0);
  field.props.onBlur({ currentTarget: input });
  assert.deepEqual(Array.from(result.calls[0][1], (entry) => Array.from(entry)), [
    ['projects.0.showcase.0.path', 'renamed.png'], ['projects.0.thumbnail', 'renamed.png'],
  ]);

  result = render(makeProject([image('one.png')], 'one.png'));
  const shortcutField = result.nodes.find((node) => node.type === 'input' && node.props['aria-label'] === 'projects.0.showcase.0.path');
  shortcutField.props.onKeyDown({ ctrlKey: true, shiftKey: true, key: 'E', currentTarget: { value: 'shortcut.png' } });
  assert.deepEqual(Array.from(result.calls[0][1], (entry) => Array.from(entry)), [
    ['projects.0.showcase.0.path', 'shortcut.png'], ['projects.0.thumbnail', 'shortcut.png'],
  ]);
});

test('clears the selected thumbnail when its last screenshot is deleted', () => {
  let result = render(makeProject([image('one.png'), image('two.png')], 'one.png'));
  const remove = result.nodes.filter((node) => node.type === 'button' && node.props.children?.[1] === 'Eliminar');
  remove[0].props.onClick();
  assert.equal(result.calls[0][1][1][0], 'projects.0.thumbnail');
  assert.equal(result.calls[0][1][1][1], '');

  result = render(makeProject([image('one.png'), image('one.png')], 'one.png'));
  result.nodes.find((node) => node.type === 'button' && node.props.children?.[1] === 'Eliminar').props.onClick();
  assert.equal(result.calls[0][1].length, 1);
});

test('renders the selected thumbnail on the summary card', async () => {
  const cardSource = await readFile(new URL('../src/components/ProjectCard.tsx', import.meta.url), 'utf8');
  const cardJs = ts.transpileModule(cardSource, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
  }).outputText;
  const exports = {};
  runInNewContext(cardJs, {
    exports,
    require: (id) => {
      if (id === 'react-router-dom') return { Link: 'a' };
      if (id === '../i18n') return { useLang: () => ({ lang: 'es', t: {} }) };
      if (id === '../utils') return { assetUrl: (path) => `assets/${path}` };
      if (id === './TechBadge') return { default: 'badge' };
      return require(id);
    },
  });
  const project = { ...makeProject([image('one.png')], 'one.png'), summary: { es: 'Resumen', en: 'Summary' } };
  const tree = exports.default({ project });
  const preview = tree.props.children[0].props.children[1];
  assert.equal(preview.props.src, 'assets/one.png');
  assert.equal(preview.key, 'one.png');
  assert.match(preview.props.className, /\bobject-contain\b/);
  project.thumbnail = '';
  assert.equal(exports.default({ project }).props.children[0].props.children[1], null);
});
