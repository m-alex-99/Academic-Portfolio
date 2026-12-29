import type { Project } from '../projects';

export const projects: Project[] = [
  {
    slug: 'proyecto-ejemplo',
    title: 'Proyecto de ejemplo',
    summary: { es: 'Una aplicación de ejemplo.', en: 'An example application.' },
    description: { es: 'Proyecto ficticio para mostrar tus trabajos.', en: 'A fictional project to showcase your work.' },
    objectives: [{ es: 'Resolver un problema concreto.', en: 'Solve a specific problem.' }],
    tech: ['React', 'TypeScript'],
    architecture: [{
      title: { es: 'Interfaz', en: 'Interface' },
      description: { es: 'Una interfaz accesible y adaptable.', en: 'An accessible, responsive interface.' },
    }],
    links: { code: '[TODO: URL]', demo: '[TODO: URL]', product: '[TODO: URL]' },
  },
  {
    slug: 'panel-ejemplo',
    title: 'Panel de ejemplo',
    summary: { es: 'Un panel para explorar datos.', en: 'A dashboard for exploring data.' },
    description: { es: 'Ejemplo de visualización de información.', en: 'An example of information visualization.' },
    objectives: [{ es: 'Presentar datos de forma clara.', en: 'Present data clearly.' }],
    tech: ['Python', 'SQL'],
    architecture: [{
      title: { es: 'Datos', en: 'Data' },
      description: { es: 'Procesamiento de datos de ejemplo.', en: 'Processing example data.' },
    }],
    links: { code: '[TODO: URL]', demo: '[TODO: URL]', product: '[TODO: URL]' },
  },
];
