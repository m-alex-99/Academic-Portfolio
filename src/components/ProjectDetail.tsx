import { Link, useParams } from 'react-router-dom';
import { useContent } from '../data/store';
import { AddButton, Editable, EditableTags, RemoveButton } from './Editable';
import { useLang } from '../i18n';
import { assetUrl, isPlaceholder } from '../utils';
import SectionTitle from './SectionTitle';
import ArchitectureDiagram from './ArchitectureDiagram';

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
  const { content, editMode, set, setMany } = useContent();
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
        <section className="space-y-4 rounded-lg border border-ink-700 bg-ink-900/80 p-3 sm:p-5 lg:-mx-12 xl:-mx-20">
          <h3 className="font-mono text-sm text-signal">{project.media.title[lang]}</h3>
          {project.media.video ? (
            <video
              controls
              preload="metadata"
              className="aspect-video w-full rounded border border-ink-700 bg-black"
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
        <ArchitectureDiagram connections={project.architectureConnections ?? []} />
        <div className="mb-5 space-y-3">
          {editMode ? (project.architectureConnections ?? []).map((_, ci) => (
            <div key={ci} className="rounded-lg border border-ink-700 bg-ink-900/80 p-4">
              <div className="grid gap-3 sm:grid-cols-3">
                {(['from', 'label', 'to'] as const).map((field) => (
                  <label key={field} className="space-y-1 text-xs text-slate-400">
                    <span>{field === 'from' ? t.connectionFrom : field === 'to' ? t.connectionTo : t.connectionLabel}</span>
                    <Editable path={`${base}.architectureConnections.${ci}.${field}`} localized />
                  </label>
                ))}
                <RemoveButton path={`${base}.architectureConnections`} index={ci} label={t.remove} />
              </div>
            </div>
          )) : null}
          <AddButton
            path={`${base}.architectureConnections`}
            item={{ from: { es: '', en: '' }, to: { es: '', en: '' }, label: { es: '', en: '' } }}
            label={t.addConnection}
          />
        </div>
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

      <section>
        <SectionTitle>{t.showcase}</SectionTitle>
        {(project.showcase ?? []).length === 0 && !editMode ? (
          <p className="text-sm text-slate-400">{t.showcaseEmpty}</p>
        ) : null}
        <div className="grid gap-4 sm:grid-cols-2">
          {(project.showcase ?? []).map((image, si) => {
            const commitPath = (path: string) => {
              if (path === image.path) return;
              const entries: [string, unknown][] = [[`${base}.showcase.${si}.path`, path]];
              if (image.path && project.thumbnail === image.path) entries.push([`${base}.thumbnail`, path]);
              setMany(entries);
            };
            return (
            <figure key={si} className="space-y-3 rounded-lg border border-ink-700 bg-ink-900/80 p-4">
              {image.path.trim() ? (
                <a href={assetUrl(image.path)} target="_blank" rel="noopener noreferrer">
                  <img src={assetUrl(image.path)} alt={image.caption[lang]} loading="lazy" className="w-full rounded border border-ink-700" />
                </a>
              ) : null}
              {editMode ? (
                <>
                  <label className="block space-y-1 text-xs text-slate-400">
                    <span>{t.imagePath}</span>
                    <input
                      key={`${base}.showcase.${si}.path|${image.path}`}
                      type="text"
                      defaultValue={image.path}
                      aria-label={`${base}.showcase.${si}.path`}
                      className="w-full rounded border border-signal/40 bg-ink-800 px-2 py-1 text-inherit outline-none focus:border-signal"
                      placeholder={lang === 'es' ? 'Escribe un ejemplo' : 'Enter an example'}
                      onBlur={(e) => commitPath(e.currentTarget.value)}
                      onKeyDown={(e) => {
                        if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'e') commitPath(e.currentTarget.value);
                      }}
                    />
                  </label>
                  <label className="block space-y-1 text-xs text-slate-400">
                    <span>{t.imageCaption}</span>
                    <Editable path={`${base}.showcase.${si}.caption`} localized />
                  </label>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      disabled={!image.path.trim()}
                      aria-pressed={!!image.path && project.thumbnail === image.path}
                      onClick={() => set(`${base}.thumbnail`, project.thumbnail === image.path ? '' : image.path)}
                      className="rounded border border-signal/50 px-2 py-0.5 font-mono text-xs text-signal hover:bg-signal/10 disabled:opacity-40"
                    >
                      {image.path && project.thumbnail === image.path ? t.cardImageSelected : t.useCardImage}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const remaining = (project.showcase ?? []).filter((_, index) => index !== si);
                        const entries: [string, unknown][] = [[`${base}.showcase`, remaining]];
                        if (image.path && project.thumbnail === image.path && !remaining.some((item) => item.path === image.path)) {
                          entries.push([`${base}.thumbnail`, '']);
                        }
                        setMany(entries);
                      }}
                      className="rounded border border-red-500/40 px-2 py-0.5 font-mono text-xs text-red-400 hover:bg-red-500/10"
                    >
                      × {t.remove}
                    </button>
                  </div>
                </>
              ) : (
                <figcaption className="text-sm text-slate-300">{image.caption[lang]}</figcaption>
              )}
            </figure>
            );
          })}
        </div>
        <div className="mt-3">
          <AddButton path={`${base}.showcase`} item={{ path: '', caption: { es: '', en: '' } }} label={t.addImage} />
        </div>
      </section>
    </main>
  );
}
