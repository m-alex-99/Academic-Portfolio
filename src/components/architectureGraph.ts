import type { ArchitectureConnection } from '../data/projects';
import type { Lang } from '../i18n';

const escapeLabel = (value: string): string =>
  value.replace(/[&<>"#|{}[\]\\\r\n]/g, (character) => `#${character.codePointAt(0)};`);

export function architectureGraph(connections: ArchitectureConnection[], lang: Lang): string | null {
  const nodes = new Map<string, string>();
  const edges: string[] = [];
  const node = (label: string): string => {
    let id = nodes.get(label);
    if (!id) {
      id = `component${nodes.size}`;
      nodes.set(label, id);
    }
    return id;
  };

  for (const connection of connections) {
    const from = connection.from[lang].trim();
    const to = connection.to[lang].trim();
    if (!from || !to) continue;
    const label = connection.label[lang].trim();
    edges.push(`${node(from)} -->${label ? `|"${escapeLabel(label)}"|` : ''} ${node(to)}`);
  }

  if (!edges.length) return null;
  return [
    'flowchart TB',
    ...Array.from(nodes, ([label, id]) => `${id}["${escapeLabel(label)}"]`),
    ...edges,
  ].join('\n');
}
