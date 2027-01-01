import { Link } from 'react-router-dom';
import type { Project } from '../data/projects';
import { useLang } from '../i18n';
import { assetUrl } from '../utils';
import TechBadge from './TechBadge';

export default function ProjectCard({ project }: { project: Project }) {
  const { lang, t } = useLang();
  const minor = project.prominence === 'minor';
  return (
    <Link
      to={`/projects/${project.slug}`}
      className="group flex flex-1 flex-col overflow-hidden rounded-lg border border-ink-700 bg-ink-900/80 transition hover:-translate-y-0.5 hover:border-accent/70"
    >
      <div className={`relative flex items-center justify-center overflow-hidden bg-ink-800 ${minor ? 'h-16' : 'h-40'}`}>
        <span className="font-mono text-sm text-slate-400">&lt;{project.slug} /&gt;</span>
        {project.thumbnail ? (
          <img
            key={project.thumbnail}
            src={assetUrl(project.thumbnail)}
            alt=""
            className="absolute inset-0 h-full w-full object-contain"
            onError={(e) => (e.currentTarget.style.display = 'none')}
          />
        ) : null}
      </div>
      <div className={`flex flex-1 flex-col ${minor ? 'gap-2 p-4' : 'gap-3 p-5'}`}>
        <h3 className={`font-semibold text-white ${minor ? 'text-base' : 'text-lg'}`}>{project.title}</h3>
        <p className="line-clamp-2 text-sm text-slate-400">{project.summary[lang]}</p>
        <div className={minor
          ? 'flex flex-nowrap gap-1.5 [&>span]:min-w-0 [&>span]:truncate'
          : 'flex max-h-[3.125rem] flex-wrap gap-1.5 overflow-hidden [&>span]:max-w-full [&>span]:truncate'
        }>
          {(minor ? project.tech.slice(0, 3) : project.tech).map((x, i) => (
            <TechBadge key={i} name={x} />
          ))}
        </div>
        <span className="mt-auto pt-2 font-mono text-xs text-signal transition group-hover:translate-x-1">
          {t.viewProject} →
        </span>
      </div>
    </Link>
  );
}
