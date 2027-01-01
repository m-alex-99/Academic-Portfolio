import type { Content } from './store';
import type { ArchitectureBlock, Project } from './projects';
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
            current.trim() === '[TODO: URL]' && replacement.trim() && replacement.trim() !== '[TODO: URL]') {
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

  const filteredProjects = upgraded.projects.filter((project) =>
    !['lte-analysis', 'portfolio', 'myportfolio', 'mylauncher'].includes(project.slug),
  );
  if (filteredProjects.length !== upgraded.projects.length) changed = true;

  const projects = filteredProjects.map((project) => {
    const published = publishedProjects.find((candidate) => candidate.slug === project.slug);
    if (!published) return project;

    let next = project;
    if (!upgraded.projectCatalogUpdated && published.category) {
      next = { ...next, category: published.category };
      if (project.slug === 'mycipherwallet') {
        const { prominence: _prominence, ...fullSize } = next;
        next = fullSize;
      }
      changed = true;
    }
    if (!upgraded.projectCatalogUpdated && project.slug === 'wecall') {
      if (next.links.product === 'https://github.com/m-alex-99/wecall/releases/download/v0.6.0/WeCall-Setup-0.6.0.exe') {
        const { product: _product, ...links } = next.links;
        const replacement = published.links.product;
        next = { ...next, links: replacement && replacement !== '[TODO: URL]' ? { ...links, product: replacement } : links };
        changed = true;
      }
      const distribution = published.architecture?.find((block) =>
        block.title.en === 'Planned distribution' || block.title.en === 'Version 1.0 distribution',
      );
      const isLegacyInstaller = (block: ArchitectureBlock) =>
        block.title.en === 'Windows installer' &&
        block.title.es === 'Instalador para Windows' &&
        block.description.es === 'He creado un instalador con Inno Setup que reúne la aplicación y sus componentes para simplificar la puesta en marcha. El instalador no está firmado y aún no se ha verificado en un equipo limpio.' &&
        block.description.en === 'I created an Inno Setup installer that bundles the application and its components for simpler setup. The installer is unsigned and has not yet been verified on a clean machine.';
      if (distribution && next.architecture?.some(isLegacyInstaller)) {
        next = { ...next, architecture: next.architecture.map((block) =>
          isLegacyInstaller(block) ? distribution : block,
        ) };
        changed = true;
      }
    }
    if (project.slug === 'wecall' && ['WeCall', 'WeCall (v0.6.0)', 'weCall (v0.6.0)'].includes(project.title)) {
      next = { ...next, title: 'weCall' };
      changed = true;
    }
    if (project.slug === 'mycipherwallet' && project.title === 'myCipherWallet' && published.title === 'myWallet') {
      next = { ...next, title: 'myWallet' };
      changed = true;
    }
    if (project.architectureConnections === undefined && published.architectureConnections !== undefined) {
      next = { ...next, architectureConnections: published.architectureConnections };
      changed = true;
    }
    if (project.thumbnail === undefined && project.showcase === undefined && published.thumbnail !== undefined) {
      next = { ...next, thumbnail: published.thumbnail };
      changed = true;
    }
    if (project.showcase === undefined && published.showcase !== undefined) {
      next = { ...next, showcase: published.showcase };
      changed = true;
    }
    return next;
  });

  if (!upgraded.projectCatalogUpdated) {
    const newSlugs = ['wecall', 'mymusic', 'weparty', 'mycipherwallet', 'myftp'];
    const additions = publishedProjects.filter((project) =>
      newSlugs.includes(project.slug) && !projects.some((existing) => existing.slug === project.slug),
    );
    if (newSlugs.every((slug) => publishedProjects.some((project) => project.slug === slug))) {
      const catalog = [...projects, ...additions];
      const ordered = [
        ...newSlugs.flatMap((slug) => catalog.filter((project) => project.slug === slug)),
        ...catalog.filter((project) => !newSlugs.includes(project.slug)),
      ];
      return { ...upgraded, projects: ordered, additionalProjectsAdded: true, projectCatalogUpdated: true };
    }
  }
  return changed ? { ...upgraded, projects } : upgraded;
}
