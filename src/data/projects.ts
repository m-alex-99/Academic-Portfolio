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
  product?: string;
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
    title: 'WeCall (v0.6.0)',
    summary: {
      es: 'Migración de mi TFG de Java 8 a una arquitectura React 19, TypeScript y Tauri 2 para videollamadas, pizarra colaborativa y chat.',
      en: 'Migration of my bachelor’s thesis from Java 8 to a React 19, TypeScript and Tauri 2 architecture for video calls, collaborative whiteboarding and chat.',
    },
    description: {
      es: 'La migración desde Java 8 adopta React 19 y TypeScript en la interfaz, Tauri 2 como aplicación de escritorio y Fastify 5 como backend. Las llamadas y conexiones multimedia usan WebRTC y LiveKit; la colaboración de la pizarra se apoya en Yjs. La seguridad incluye scrypt, tokens de sesión hasheados, SQL parametrizado y validación con zod; Vitest cubre las pruebas automatizadas. La aplicación mantiene cuentas, contactos, chat privado y llamadas directas, además de salas de grupo con audio, vídeo, pizarra, chat, apodos y gestión de miembros. Estado actual: prototipo funcional en fase de verificación de llamadas entre equipos, dispositivos A/V e instalación limpia; el instalador de Windows no está firmado.',
      en: 'The migration from Java 8 uses React 19 and TypeScript for the interface, Tauri 2 for the desktop application and Fastify 5 as the backend. Calls and multimedia connections use WebRTC and LiveKit; collaborative whiteboarding is powered by Yjs. Security includes scrypt, hashed session tokens, parameterized SQL and zod validation; Vitest provides automated testing. The application supports accounts, contacts, private chat and direct calls, as well as group rooms with audio, video, a whiteboard, chat, nicknames and member management. Current status: functional prototype in the verification phase for calls between teams, A/V devices and clean installation; the Windows installer is unsigned.',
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
        es: 'Facilitar la comunicación y colaboración en grupos pequeños mediante llamadas, chat y pizarra.',
        en: 'Enable small groups to communicate and collaborate through calls, chat and a whiteboard.',
      },
      {
        es: 'Modernizar el TFG y corregir problemas del sistema original, como la deserialización insegura, los hilos ilimitados y los sockets sin cerrar.',
        en: 'Modernize the thesis project and address legacy issues such as unsafe deserialization, unlimited threads and unclosed sockets.',
      },
      {
        es: 'Mantener la calidad con pruebas automáticas, ESLint y Prettier.',
        en: 'Maintain quality with automated tests, ESLint and Prettier.',
      },
    ],
    tech: ['React 19', 'TypeScript', 'Vite', 'Tauri 2', 'WebRTC', 'LiveKit', 'Fastify 5', 'zod', 'Yjs', 'SQLite', 'Vitest', 'npm workspaces'],
    architecture: [
      {
        title: { es: 'Comunicación', en: 'Communication' },
        description: {
          es: 'He integrado WebRTC y LiveKit para las llamadas, junto con un servidor Fastify para las cuentas, contactos y salas.',
          en: 'I integrated WebRTC and LiveKit for calls, alongside a Fastify server for accounts, contacts and rooms.',
        },
      },
      {
        title: { es: 'Pizarra colaborativa', en: 'Collaborative whiteboard' },
        description: {
          es: 'La pizarra usa dos capas de canvas y un documento Yjs que solo modifica el servidor. Hay un único editor por sala; su permiso se puede solicitar, conceder, denegar o revocar.',
          en: 'The whiteboard uses two canvas layers and a Yjs document written only by the server. Each room has one editor whose permission can be requested, granted, denied or revoked.',
        },
      },
      {
        title: { es: 'Seguridad', en: 'Security' },
        description: {
          es: 'Protejo las contraseñas con scrypt y almaceno los tokens de sesión como hash. Uso SQL parametrizado, validación estricta con zod para cada mensaje y límites de tamaño, tasa y conexiones WebSocket.',
          en: 'I protect passwords with scrypt and store session tokens as hashes. I use parameterized SQL, strict zod validation for every message, and size, rate and WebSocket connection limits.',
        },
      },
      {
        title: { es: 'Instalador para Windows', en: 'Windows installer' },
        description: {
          es: 'He creado un instalador con Inno Setup que reúne la aplicación y sus componentes para simplificar la puesta en marcha. El instalador no está firmado y aún no se ha verificado en un equipo limpio.',
          en: 'I created an Inno Setup installer that bundles the application and its components for simpler setup. The installer is unsigned and has not yet been verified on a clean machine.',
        },
      },
    ],
    links: {
      code: 'https://github.com/m-alex-99/wecall',
      demo: 'https://github.com/m-alex-99/wecall#getting-started',
      product: 'https://github.com/m-alex-99/wecall/releases/download/v0.6.0/WeCall-Setup-0.6.0.exe',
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
      es: 'Portfolio web basado en datos para mostrar el perfil, generar el CV en PDF y administrar el contenido desde una interfaz dedicada.',
      en: 'Data-driven portfolio website for presenting the profile, generating a PDF CV and managing content through a dedicated interface.',
    },
    description: {
      es: 'Portfolio profesional desplegado en GitHub Pages sin backend. El perfil, la experiencia, las habilidades y los proyectos se mantienen como datos tipados y pueden administrarse desde un modo dedicado: añadir, eliminar y ordenar proyectos, además de exportar el contenido como content.json. El CV en PDF se genera en el navegador con esos mismos datos y un formato compatible con sistemas ATS. Un asistente de IA permite introducir la descripción de una oferta y proponer ajustes de habilidades coherentes con el perfil.',
      en: 'Professional portfolio deployed on GitHub Pages without a backend. The profile, experience, skills and projects are stored as typed data and can be managed from a dedicated mode: add, remove and reorder projects, and export the content as content.json. The PDF CV is generated in the browser from the same data with an ATS-friendly format. An AI assistant accepts a job description and proposes skill adjustments consistent with the profile.',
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
    },
  },
];
