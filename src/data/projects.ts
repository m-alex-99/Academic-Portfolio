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

export interface Project {
  slug: string;
  title: string;
  /** Path under public/ */
  thumbnail?: string;
  summary: Localized;
  description: Localized;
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
      es: 'Videotelefonía IP en tiempo real: línea futura de mi TFG, evolucionada con WebSockets.',
      en: 'Real-time IP videotelephony: future line of my B.Sc. thesis, evolved with WebSockets.',
    },
    description: {
      es: 'Evolución de la aplicación de videotelefonía IP desarrollada en el TFG (señalización SIP/SDP y streaming de audio y vídeo sobre RTP/RTCP). [TODO: describir el alcance concreto de WeCall]',
      en: 'Evolution of the IP videotelephony application built for my B.Sc. thesis (SIP/SDP signaling and audio/video streaming over RTP/RTCP). [TODO: describe the concrete scope of WeCall]',
    },
    objectives: [
      {
        es: 'Comunicación de audio y vídeo en tiempo real con baja latencia.',
        en: 'Low-latency real-time audio and video communication.',
      },
      {
        es: '[TODO: objetivos específicos de WeCall]',
        en: '[TODO: WeCall-specific objectives]',
      },
    ],
    tech: ['WebSockets', 'SIP/SDP', 'RTP/RTCP', '[TODO: stack final]'],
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
