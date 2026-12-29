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
      es: 'Espacio virtual para colaborar por voz, vídeo y gráficamente. Nació como mi TFG y se reconstruye con vibe coding.',
      en: 'A virtual space to collaborate by voice, video and graphics. Born as my thesis, rebuilt with vibe coding.',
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
    tech: ['WebSockets', 'SIP/SDP', 'RTP/RTCP', 'AI Agents', '[TODO: stack final]'],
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
];
