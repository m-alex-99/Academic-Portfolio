import type { Project } from './projects';

export function groupProjects(projects: Project[]) {
  const groups: { project: Project; index: number }[][] = [[], []];
  projects.forEach((project, index) => {
    groups[project.prominence === 'minor' ? 1 : 0].push({ project, index });
  });
  return groups;
}
