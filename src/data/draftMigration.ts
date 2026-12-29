import type { Content } from './store';
import type { Project } from './projects';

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
