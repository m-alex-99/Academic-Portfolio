import type { Content } from './store';
import type { Project } from './projects';

export function upgradeWeCallDraft(content: Content, published: Project | undefined): Content {
  if (content.wecallLinksUpdated || !published) return content;

  let changed = false;
  const projects = content.projects.map((project) => {
    if (project.slug !== 'wecall') return project;
    const links = { ...project.links };
    for (const key of ['code', 'demo', 'product'] as const) {
      const publishedLink = published.links[key];
      if ((links[key] ?? '').trim() === '[TODO: URL]' && publishedLink?.trim()) {
        links[key] = publishedLink;
        changed = true;
      }
    }
    return { ...project, links };
  });

  return changed ? { ...content, projects, wecallLinksUpdated: true } : content;
}
