import type { Project } from './projects';

export function groupProjects(projects: Project[]) {
  const groups: { project: Project; index: number }[][] = [[], [], []];
  projects.forEach((project, index) => {
    const group = project.category === 'leisure' ? 0 : project.category === 'utilities' ? 1 : 2;
    groups[group].push({ project, index });
  });
  return groups;
}
