import type { Content } from './store';
import type { Project } from './projects';

export function upgradeWeCallDraft(content: Content, published: Project | undefined): Content {
  if (content.wecallLinksUpdated || !published) return content;

  let changed = false;
  const projects = content.projects.map((project) => {
    if (project.slug !== 'wecall') return project;
    const links = { ...project.links };
    for (const key of ['code', 'demo', 'product'] as const) {
      const current = links[key];
      const replacement = published.links[key];
      if (typeof current === 'string' && typeof replacement === 'string' &&
          current.trim() === '[TODO: URL]' && replacement.trim()) {
        links[key] = replacement;
        changed = true;
      }
    }
    return { ...project, links };
  });

  return changed ? { ...content, projects, wecallLinksUpdated: true } : content;
}
