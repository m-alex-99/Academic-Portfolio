import { Link } from 'react-router-dom';
import type { Project } from '../data/projects';
import { assetUrl } from '../utils';
import TechBadge from './TechBadge';

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      to={`/projects/${project.slug}`}
      className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
    >
      <div className="flex h-40 items-center justify-center bg-slate-100 text-slate-400">
        {project.thumbnail ? (
          <img
            src={assetUrl(project.thumbnail)}
            alt=""
            className="h-full w-full object-cover"
            onError={(e) => (e.currentTarget.style.display = 'none')}
          />
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <h3 className="text-lg font-semibold">{project.title}</h3>
        <p className="line-clamp-2 text-sm text-slate-600">{project.summary}</p>
        <div className="mt-auto flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <TechBadge key={t} name={t} />
          ))}
        </div>
      </div>
    </Link>
  );
}
