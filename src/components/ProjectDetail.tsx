import { Link, useParams } from 'react-router-dom';
import { projects } from '../data/projects';
import { useLang } from '../i18n';
import { assetUrl, isPlaceholder } from '../utils';
import TechBadge from './TechBadge';

function ActionButton({ href, label, soon }: { href: string; label: string; soon: string }) {
  const base = 'rounded-lg px-4 py-2 text-sm font-semibold';
  if (isPlaceholder(href)) {
    return (
      <span className={`${base} cursor-not-allowed bg-slate-200 text-slate-500`} title={soon}>
        {label} · {soon}
      </span>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} bg-slate-900 text-white hover:bg-slate-700`}
    >
      {label}
    </a>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const { t } = useLang();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <main className="mx-auto max-w-4xl p-8">
        <Link to="/" className="text-blue-600 underline">{t.back}</Link>
        <p className="mt-4">{t.notFound}</p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl space-y-8 p-8">
      <Link to="/" className="text-blue-600 underline">{t.back}</Link>
      <header className="space-y-3">
        <h1 className="text-3xl font-bold">{project.title}</h1>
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

      <p className="text-slate-700">{project.description}</p>

      <section>
        <h2 className="mb-2 text-xl font-semibold">{t.objectives}</h2>
        <ul className="list-disc space-y-1 pl-5 text-slate-700">
          {project.objectives.map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="mb-3 text-xl font-semibold">{t.architecture}</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {project.architecture.map((b) => (
            <div key={b.title} className="rounded-lg border border-slate-200 p-4">
              <h3 className="font-semibold">{b.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{b.description}</p>
              {b.image ? (
                <img src={assetUrl(b.image)} alt={b.title} className="mt-3 w-full rounded" />
              ) : null}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
