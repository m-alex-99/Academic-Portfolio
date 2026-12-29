import { readFile } from 'node:fs/promises';
import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import ts from 'typescript';

const source = await readFile(new URL('../src/components/architectureGraph.ts', import.meta.url), 'utf8');
const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } }).outputText;
const { architectureGraph } = await import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`);
const loc = (es, en = es) => ({ es, en });
const connection = (from, to, label = loc('')) => ({ from, to, label });

test('shares components across connections and translates the complete graph', () => {
  const connections = [
    connection(loc('Cliente', 'Client'), loc('Servidor', 'Server'), loc('API')),
    connection(loc(' Servidor ', ' Server '), loc('BD', 'Database'), loc('SQL')),
  ];
  assert.equal(architectureGraph(connections, 'es'), [
    'flowchart TB',
    'component0["Cliente"]',
    'component1["Servidor"]',
    'component2["BD"]',
    'component0 -->|"API"| component1',
    'component1 -->|"SQL"| component2',
  ].join('\n'));
  const english = architectureGraph(connections, 'en');
  assert.match(english, /component1\["Server"\]/);
  assert.match(english, /component2\["Database"\]/);
  assert.doesNotMatch(english, /Servidor|Cliente/);
});

test('escapes syntax and markup in editable labels without injecting graph statements', () => {
  const graph = architectureGraph([
    connection(loc('Client"]\nother --> injected'), loc('<script>'), loc('API|" & #')),
  ], 'es');
  assert.equal(graph.split('\n').length, 4);
  assert.match(graph, /Client#34;#93;#10;other --#62; injected/);
  assert.match(graph, /#60;script#62;/);
  assert.match(graph, /API#124;#34; #38; #35;/);
});

test('ignores incomplete draft connections and supports unlabeled edges and cycles', () => {
  assert.equal(architectureGraph([], 'es'), null);
  assert.equal(architectureGraph([connection(loc(' '), loc('Server'))], 'es'), null);
  const graph = architectureGraph([
    connection(loc('Client'), loc('Server')),
    connection(loc('Server'), loc('Client')),
    connection(loc('Server'), loc('')),
  ], 'es');
  assert.match(graph, /component0 --> component1\ncomponent1 --> component0$/);
  assert.equal(graph.split('\n').length, 5);
});
