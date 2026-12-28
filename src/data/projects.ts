export interface ArchitectureBlock {
  title: string;
  description: string;
  /** Path under public/, e.g. "assets/wecall-arch.png" */
  image?: string;
}

export interface ProjectLinks {
  /** GitHub repository */
  code: string;
  /** Web demo, GIF or quick-start guide */
  demo: string;
  /** Deployed app or GitHub Release */
  product: string;
}

export interface Project {
  slug: string;
  title: string;
  /** Path under public/ */
  thumbnail?: string;
  summary: string;
  description: string;
  objectives: string[];
  tech: string[];
  architecture: ArchitectureBlock[];
  links: ProjectLinks;
}

export const projects: Project[] = [
  {
    slug: 'wecall',
    title: 'WeCall (línea futura TFG)',
    thumbnail: 'assets/wecall.png', // [TODO: add image to public/assets]
    summary: 'Plataforma de comunicación en tiempo real basada en WebSockets.',
    description: '[TODO: descripción detallada del proyecto]',
    objectives: ['[TODO: objetivo 1]', '[TODO: objetivo 2]'],
    tech: ['WebSockets', 'TypeScript', '[TODO: otras tecnologías]'],
    architecture: [
      {
        title: '[TODO: componente]',
        description: '[TODO: descripción del componente]',
      },
    ],
    links: {
      code: '[TODO: URL]',
      demo: '[TODO: URL]',
      product: '[TODO: URL]',
    },
  },
];
