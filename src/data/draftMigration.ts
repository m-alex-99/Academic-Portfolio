import type { Content } from './store';
import type { Project } from './projects';
import type { Localized } from '../i18n';

export function upgradeProfileLocation(location: string | Localized): Localized {
  return typeof location === 'string' ? { es: location, en: location } : location;
}

export function upgradeWeCallDraft(content: Content, published: Project | undefined): Content {
  if (!published) return content;

  let changed = false;
  let linksUpdated = false;
  let installerCardUpdated = false;
  const installerCard = published.architecture?.find((block) =>
    block.title.es === 'Instalador para Windows' && block.title.en === 'Windows installer',
  );
  const projects = content.projects.map((project) => {
    if (project.slug !== 'wecall') return project;
    const links = { ...project.links };
    if (!content.wecallLinksUpdated) {
      for (const key of ['code', 'demo', 'product'] as const) {
        const current = links[key];
        const replacement = published.links[key];
        if (typeof current === 'string' && typeof replacement === 'string' &&
            current.trim() === '[TODO: URL]' && replacement.trim()) {
          links[key] = replacement;
          changed = true;
          linksUpdated = true;
        }
      }
    }
    let architecture = project.architecture;
    if (!content.wecallInstallerCardUpdated && installerCard && Array.isArray(architecture)) {
      if (!architecture.some((block) => block.title.es === installerCard.title.es || block.title.en === installerCard.title.en)) {
        architecture = [...architecture, installerCard];
      }
      installerCardUpdated = true;
      changed = true;
    }
    return { ...project, links, architecture };
  });

  return changed ? {
    ...content,
    projects,
    ...(linksUpdated ? { wecallLinksUpdated: true } : {}),
    ...(installerCardUpdated ? { wecallInstallerCardUpdated: true } : {}),
  } : content;
}

export function upgradeProjectDrafts(content: Content, publishedProjects: Project[]): Content {
  let changed = false;
  const weCall = publishedProjects.find((project) => project.slug === 'wecall');
  let upgraded = upgradeWeCallDraft(content, weCall);

  const filteredProjects = upgraded.projects.filter((project) => project.slug !== 'lte-analysis');
  if (filteredProjects.length !== upgraded.projects.length) changed = true;

  const projects = filteredProjects.map((project) => {
    const published = publishedProjects.find((candidate) => candidate.slug === project.slug);
    if (!published) return project;

    let next = project;
    if (!upgraded.additionalProjectsAdded && ['mylauncher', 'mycipherwallet'].includes(project.slug) && !project.prominence) {
      next = { ...next, prominence: 'minor' };
      changed = true;
    }
    if (project.slug === 'wecall' && ['WeCall', 'WeCall (v0.6.0)', 'weCall (v0.6.0)'].includes(project.title)) {
      next = { ...next, title: 'weCall' };
      changed = true;
    }
    if (project.architectureConnections === undefined && published.architectureConnections !== undefined) {
      next = { ...next, architectureConnections: published.architectureConnections };
      changed = true;
    }
    if (project.showcase === undefined && published.showcase !== undefined) {
      next = { ...next, showcase: published.showcase };
      changed = true;
    }
    return next;
  });

  if (!upgraded.additionalProjectsAdded) {
    const newSlugs = ['mymusic', 'mylauncher', 'mycipherwallet'];
    const additions = publishedProjects.filter((project) =>
      newSlugs.includes(project.slug) && !projects.some((existing) => existing.slug === project.slug),
    );
    if (newSlugs.every((slug) => publishedProjects.some((project) => project.slug === slug))) {
      return { ...upgraded, projects: [...projects, ...additions], additionalProjectsAdded: true };
    }
  }
  return changed ? { ...upgraded, projects } : upgraded;
}
