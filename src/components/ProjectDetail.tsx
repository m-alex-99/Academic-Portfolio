import { Link, useParams } from 'react-router-dom';
import { useContent } from '../data/store';
import { AddButton, Editable, EditableTags, RemoveButton } from './Editable';
import { useLang } from '../i18n';
import { assetUrl, isPlaceholder } from '../utils';
import SectionTitle from './SectionTitle';

function ActionButton({ href, label, soon }: { href: string; label: string; soon: string }) {
  if (!href.trim() || isPlaceholder(href)) {
    return (
      <span className="btn btn-disabled" title={soon}>
        {label} · {soon}
      </span>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
      {label} ↗
    </a>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const { lang, t } = useLang();
  const { content, editMode } = useContent();
  const idx = content.projects.findIndex((p) => p.slug === slug);
  const project = content.projects[idx];
  const base = `projects.${idx}`;

  const back = (
    <Link to="/" className="font-mono text-sm text-signal hover:underline">
      ← {t.back}
    </Link>
  );

  if (!project) {
    return (
      <main className="mx-auto max-w-4xl p-8">
        {back}
        <p className="mt-4">{t.notFound}</p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl space-y-10 px-6 py-10">
      {back}
      <header className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight text-white"><Editable path={`${base}.title`} /></h1>
        <EditableTags path={`${base}.tech`} />
        {editMode ? (
          <div className="space-y-2">
            <Editable path={`${base}.summary`} localized />
            {(['code', 'demo', 'product'] as const).map((k) => (
              <div key={k} className="flex items-center gap-2">
                <span className="w-16 font-mono text-xs text-slate-400">{k}</span>
                <Editable path={`${base}.links.${k}`} />
              </div>
            ))}
          </div>
        ) : null}
        <div className="flex flex-wrap gap-3 pt-2">
          <ActionButton href={project.links.code} label={t.fullCode} soon={t.unavailable} />
          <ActionButton href={project.links.demo} label={t.demo} soon={t.unavailable} />
          {project.links.product ? (
            <ActionButton href={project.links.product} label={t.product} soon={t.unavailable} />
          ) : null}
        </div>
      </header>

      <div className="leading-relaxed text-slate-300"><Editable path={`${base}.description`} localized multiline /></div>

      {project.media ? (
        <section className="space-y-4 rounded-lg border border-ink-700 bg-ink-900/80 p-5">
          <h3 className="font-mono text-sm text-signal">{project.media.title[lang]}</h3>
          {project.media.video ? (
            <video
              controls
              preload="metadata"
              className="w-full rounded border border-ink-700 bg-black"
              src={assetUrl(project.media.video)}
            />
          ) : null}
          <div className="flex flex-wrap gap-3">
            {project.media.documents?.map((d) => (
              <a
                key={d.path}
                href={assetUrl(d.path)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                ↓ {d.label[lang]}
              </a>
            ))}
          </div>
        </section>
      ) : null}

      <section>
        <SectionTitle>{t.objectives}</SectionTitle>
        <ul className="space-y-2 text-slate-300">
          {project.objectives.map((_, oi) => (
            <li key={oi} className="flex items-start gap-3">
              <span className="font-mono text-signal">›</span>
              <span className="flex-1"><Editable path={`${base}.objectives.${oi}`} localized /></span>
              <RemoveButton path={`${base}.objectives`} index={oi} label="" />
            </li>
          ))}
        </ul>
        <div className="mt-3"><AddButton path={`${base}.objectives`} item={{ es: 'Nuevo objetivo', en: 'New objective' }} label="objetivo" /></div>
      </section>

      <section>
        <SectionTitle>{t.architecture}</SectionTitle>
        <div className="grid gap-4 sm:grid-cols-2">
          {project.architecture.map((b, bi) => (
            <div key={bi} className="space-y-2 rounded-lg border border-ink-700 bg-ink-900/80 p-5">
              <h3 className="font-mono text-sm text-signal"><Editable path={`${base}.architecture.${bi}.title`} localized /></h3>
              <div className="text-sm text-slate-400"><Editable path={`${base}.architecture.${bi}.description`} localized multiline /></div>
              <RemoveButton path={`${base}.architecture`} index={bi} />
              {b.image ? (
                <img src={assetUrl(b.image)} alt={b.title[lang]} className="mt-3 w-full rounded" />
              ) : null}
            </div>
          ))}
        </div>
        <div className="mt-3">
          <AddButton
            path={`${base}.architecture`}
            item={{
              title: { es: 'Nuevo componente', en: 'New component' },
              description: { es: 'Descripción', en: 'Description' },
            }}
            label="bloque"
          />
        </div>
      </section>
    </main>
  );
}
