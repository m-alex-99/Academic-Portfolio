import type { Localized } from '../i18n';

export interface ArchitectureBlock {
  title: Localized;
  description: Localized;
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

export interface ProjectMedia {
  title: Localized;
  /** Path under public/ to an mp4 file */
  video?: string;
  documents?: { label: Localized; path: string }[];
}

export interface Project {
  slug: string;
  title: string;
  /** Path under public/ */
  thumbnail?: string;
  summary: Localized;
  description: Localized;
  /** Optional extra media block shown after the description */
  media?: ProjectMedia;
  objectives: Localized[];
  tech: string[];
  architecture: ArchitectureBlock[];
  links: ProjectLinks;
}

export const projects: Project[] = [
  {
    slug: 'wecall',
    title: 'WeCall',
    thumbnail: 'assets/wecall.png', // [TODO: add image to public/assets]
    summary: {
      es: 'Plataforma de colaboración por voz, vídeo y pizarra gráfica en tiempo real. Origen en mi TFG; reconstruida con agentes de IA.',
      en: 'Real-time voice, video and graphics collaboration platform. Originated as my thesis project; rebuilt with AI agents.',
    },
    description: {
      es: 'WeCall nació como mi TFG, con un enfoque académico: una aplicación de videotelefonía IP con señalización SIP/SDP y audio y vídeo sobre RTP/RTCP. Al apoyarse en librerías antiguas, resultaba difícil de probar en entornos modernos por problemas de compatibilidad. Por eso planteé esta nueva versión, que sigue la filosofía del vibe coding: programo agentes, planes y skills para refactorizar WeCall hasta convertirlo en una aplicación moderna, manteniendo la idea original de crear un espacio virtual donde un grupo de usuarios pueda colaborar por voz, vídeo y de forma gráfica.',
      en: 'WeCall started as my B.Sc. thesis project, with an academic focus: an IP videotelephony application with SIP/SDP signaling and audio/video over RTP/RTCP. Because it relied on outdated libraries, it was hard to run in modern environments due to compatibility issues. That is why I started this new version, following the modern philosophy of vibe coding: I build agents, plans and skills to refactor WeCall into a modern application, while keeping the original idea of creating a virtual space where a group of users can collaborate by voice, video and graphically.',
    },
    media: {
      title: { es: 'WeCall original (TFG)', en: 'Original WeCall (B.Sc. thesis)' },
      video: 'media/wecall-tfg-demo.mp4',
      documents: [
        {
          label: { es: 'Memoria del TFG (PDF)', en: 'Thesis report (PDF, Spanish)' },
          path: 'docs/wecall-tfg-memoria.pdf',
        },
      ],
    },
    objectives: [
      {
        es: 'Crear un espacio virtual donde un grupo de usuarios colabore por voz, vídeo y de forma gráfica.',
        en: 'Create a virtual space where a group of users can collaborate by voice, video and graphically.',
      },
      {
        es: 'Modernizar el TFG original, superando los problemas de compatibilidad de sus librerías antiguas.',
        en: 'Modernize the original thesis project, overcoming the compatibility issues of its outdated libraries.',
      },
      {
        es: 'Refactorizar con vibe coding: agentes, planes y skills.',
        en: 'Refactor through vibe coding: agents, plans and skills.',
      },
    ],
    tech: ['WebSockets', 'SIP/SDP', 'RTP/RTCP', 'LLM Agents', '[TODO: stack final]'],
    architecture: [
      {
        title: { es: 'Señalización', en: 'Signaling' },
        description: {
          es: '[TODO: cómo se establecen las sesiones (WebSockets, SIP/SDP)]',
          en: '[TODO: how sessions are established (WebSockets, SIP/SDP)]',
        },
      },
      {
        title: { es: 'Transporte multimedia', en: 'Media transport' },
        description: {
          es: '[TODO: transporte de audio y vídeo (RTP/RTCP)]',
          en: '[TODO: audio and video transport (RTP/RTCP)]',
        },
      },
    ],
    links: {
      code: '[TODO: URL]',
      demo: '[TODO: URL]',
      product: '[TODO: URL]',
    },
  },
  {
    slug: 'lte-analysis',
    title: 'LTE Performance Analysis',
    summary: {
      es: 'Análisis de cobertura y rendimiento de antenas en redes móviles con Python.',
      en: 'Mobile network coverage and antenna performance analysis with Python.',
    },
    description: {
      es: 'Evaluación de la cobertura y el comportamiento de antenas en redes móviles mediante el procesamiento y análisis de datos en Python (Jupyter Notebooks). [TODO: ampliar con metodología y resultados]',
      en: 'Evaluation of mobile network coverage and antenna behavior through data processing and analysis in Python (Jupyter Notebooks). [TODO: expand with methodology and results]',
    },
    objectives: [
      {
        es: 'Medir y comparar parámetros de cobertura y rendimiento LTE.',
        en: 'Measure and compare LTE coverage and performance parameters.',
      },
    ],
    tech: ['Python', 'Jupyter', 'LTE'],
    architecture: [
      {
        title: { es: 'Procesamiento de datos', en: 'Data processing' },
        description: {
          es: '[TODO: origen de los datos y pipeline de análisis]',
          en: '[TODO: data source and analysis pipeline]',
        },
      },
    ],
    links: {
      code: '[TODO: URL]',
      demo: '[TODO: URL]',
      product: '[TODO: URL]',
    },
  },
  {
    slug: 'portfolio',
    title: 'Portfolio',
    summary: {
      es: 'Portfolio web data-driven que genera el CV en PDF y se edita desde un modo administrador con asistente de IA.',
      en: 'Data-driven portfolio website that generates the PDF CV and is edited from an admin mode with an AI assistant.',
    },
    description: {
      es: 'Mi portfolio profesional, desplegado en GitHub Pages sin backend. Todo el contenido (perfil, experiencia, habilidades y proyectos) vive en datos tipados y se puede editar desde un modo administrador: añadir, borrar y reordenar proyectos, y exportar el contenido como content.json. El CV en PDF se genera en el navegador a partir de esos mismos datos, con un formato compatible con sistemas ATS. Un asistente de IA permite pegar la descripción de un puesto y proponer habilidades técnicas o blandas coherentes con mi perfil para personalizar el CV.',
      en: 'My professional portfolio, deployed to GitHub Pages with no backend. All content (profile, experience, skills and projects) lives in typed data and can be edited from an admin mode: add, delete and reorder projects, and export the content as content.json. The PDF CV is generated in the browser from that same data, in an ATS-friendly layout. An AI assistant lets me paste a job description and proposes technical or soft skills consistent with my profile to tailor the CV.',
    },
    objectives: [
      {
        es: 'Una única fuente de datos para la web y el CV en PDF.',
        en: 'A single source of data for both the website and the PDF CV.',
      },
      {
        es: 'Añadir proyectos sin tocar componentes.',
        en: 'Add projects without touching components.',
      },
      {
        es: 'Generar CVs personalizados para cada oferta con ayuda de IA.',
        en: 'Generate CVs tailored to each job offer with AI assistance.',
      },
    ],
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'GitHub Pages', 'LLM Agents'],
    architecture: [
      {
        title: { es: 'Contenido data-driven', en: 'Data-driven content' },
        description: {
          es: 'Un store tipado (defaults, content.json y borrador local) alimenta todos los componentes y el generador de PDF.',
          en: 'A typed store (defaults, content.json and local draft) feeds every component and the PDF generator.',
        },
      },
      {
        title: { es: 'Generación de CV', en: 'CV generation' },
        description: {
          es: 'El PDF se renderiza en el navegador con @react-pdf/renderer en una sola columna con cabeceras estándar (ATS).',
          en: 'The PDF is rendered in the browser with @react-pdf/renderer, single column with standard headings (ATS-friendly).',
        },
      },
      {
        title: { es: 'Despliegue', en: 'Deployment' },
        description: {
          es: 'GitHub Actions compila y publica en GitHub Pages con HashRouter y base relativo.',
          en: 'GitHub Actions builds and publishes to GitHub Pages using HashRouter and a relative base.',
        },
      },
    ],
    links: {
      code: 'https://github.com/m-alex-99/portfolio',
      demo: 'https://m-alex-99.github.io/portfolio/',
      product: 'https://m-alex-99.github.io/portfolio/',
    },
  },
];
