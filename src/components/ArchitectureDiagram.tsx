import { useEffect, useId, useMemo, useState } from 'react';
import type { ArchitectureConnection } from '../data/projects';
import { useLang } from '../i18n';
import { useTheme } from '../theme';
import { architectureGraph } from './architectureGraph';

export default function ArchitectureDiagram({ connections }: { connections: ArchitectureConnection[] }) {
  const { lang, t } = useLang();
  const { theme } = useTheme();
  const id = `architecture-${useId().replace(/:/g, '')}`;
  const graph = useMemo(() => architectureGraph(connections, lang), [connections, lang]);
  const [result, setResult] = useState<{ graph: string; theme: string; svg?: string; error?: string } | null>(null);
  const incomplete = connections.some((connection) => !connection.from[lang].trim() || !connection.to[lang].trim());

  useEffect(() => {
    if (!graph) return;
    const source = graph;
    let cancelled = false;
    async function render() {
      let container: HTMLDivElement | undefined;
      try {
        const { default: mermaid } = await import('mermaid');
        if (cancelled) return;
        const colors = getComputedStyle(document.documentElement);
        const color = (name: string) => `rgb(${colors.getPropertyValue(name).trim().replace(/\s+/g, ', ')})`;
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'strict',
          theme: 'base',
          themeVariables: {
            background: color('--ink-900'),
            primaryColor: color('--ink-800'),
            primaryTextColor: color('--text-200'),
            primaryBorderColor: color('--signal'),
            lineColor: color('--signal'),
            edgeLabelBackground: color('--ink-900'),
            fontFamily: 'ui-monospace, monospace',
          },
          flowchart: { htmlLabels: false, useMaxWidth: false, curve: 'basis' },
        });
        container = document.createElement('div');
        container.style.position = 'absolute';
        container.style.left = '-100000px';
        container.setAttribute('aria-hidden', 'true');
        document.body.append(container);
        const { svg } = await mermaid.render(id, source, container);
        if (!cancelled) setResult({ graph: source, theme, svg });
      } catch (error) {
        if (!cancelled) {
          console.error('Architecture diagram rendering failed', error);
          setResult({ graph: source, theme, error: error instanceof Error ? error.message : String(error) });
        }
      } finally {
        container?.remove();
      }
    }
    void render();
    return () => { cancelled = true; };
  }, [graph, id, theme]);

  const current = result?.graph === graph && result.theme === theme ? result : null;
  return (
    <div className="mb-5 space-y-3">
      {incomplete ? <p role="status" className="text-sm text-slate-400">{t.architectureIncomplete}</p> : null}
      {!graph ? <p className="text-sm text-slate-400">{t.architectureEmpty}</p> : current?.error ? (
        <div role="alert" className="text-sm text-red-400">
          <p>{t.architectureError}</p>
          <pre className="mt-2 whitespace-pre-wrap">{current.error}</pre>
        </div>
      ) : current?.svg ? (
        <>
          <div
            role="img"
            aria-label={t.architecture}
            aria-describedby={`${id}-connections`}
            tabIndex={0}
            className="overflow-x-auto rounded-lg border border-ink-700 bg-ink-900/80 p-4 focus-visible:outline focus-visible:outline-signal [&_svg]:mx-auto [&_svg]:max-w-none"
            dangerouslySetInnerHTML={{ __html: current.svg }}
          />
          <ul id={`${id}-connections`} className="sr-only">
            {connections.filter((connection) => connection.from[lang].trim() && connection.to[lang].trim()).map((connection, index) => (
              <li key={index}>
                {t.connectionFrom}: {connection.from[lang]}. {t.connectionTo}: {connection.to[lang]}.
                {connection.label[lang].trim() ? ` ${t.connectionLabel}: ${connection.label[lang]}.` : ''}
              </li>
            ))}
          </ul>
        </>
      ) : <p role="status" className="text-sm text-slate-400">{t.architectureLoading}</p>}
    </div>
  );
}
