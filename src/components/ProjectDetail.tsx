import { Link, useParams } from 'react-router-dom';
import { projects } from '../data/projects';
import { useLang } from '../i18n';
import { assetUrl, isPlaceholder } from '../utils';
import SectionTitle from './SectionTitle';
import TechBadge from './TechBadge';

function ActionButton({ href, label, soon }: { href: string; label: string; soon: string }) {
  if (isPlaceholder(href)) {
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
  const project = projects.find((p) => p.slug === slug);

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
        <h1 className="text-4xl font-bold tracking-tight text-white">{project.title}</h1>
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((x) => (
            <TechBadge key={x} name={x} />
          ))}
        </div>
        <div className="flex flex-wrap gap-3 pt-2">
          <ActionButton href={project.links.code} label={t.fullCode} soon={t.unavailable} />
          <ActionButton href={project.links.demo} label={t.demo} soon={t.unavailable} />
          <ActionButton href={project.links.product} label={t.product} soon={t.unavailable} />
        </div>
      </header>

      <p className="leading-relaxed text-slate-300">{project.description[lang]}</p>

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
          {project.objectives.map((o) => (
            <li key={o.es} className="flex gap-3">
              <span className="font-mono text-signal">›</span>
              {o[lang]}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <SectionTitle>{t.architecture}</SectionTitle>
        <div className="grid gap-4 sm:grid-cols-2">
          {project.architecture.map((b) => (
            <div key={b.title.es} className="rounded-lg border border-ink-700 bg-ink-900/80 p-5">
              <h3 className="font-mono text-sm text-signal">{b.title[lang]}</h3>
              <p className="mt-2 text-sm text-slate-400">{b.description[lang]}</p>
              {b.image ? (
                <img src={assetUrl(b.image)} alt={b.title[lang]} className="mt-3 w-full rounded" />
              ) : null}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
