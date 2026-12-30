import type { Project } from './projects';

export const additionalProjects: Project[] = [
  {
    slug: 'mymusic',
    title: 'myMusic',
    summary: {
      es: 'Reproductor de música local para Android y Windows, diseñado para funcionar sin conexión.',
      en: 'An offline-first local music player for Android and Windows.',
    },
    description: {
      es: 'Aplicación para explorar y reproducir una biblioteca musical local, con álbumes personalizados, búsqueda y perfiles locales. Disponible para Android y Windows.',
      en: 'An application for browsing and playing a local music library, with custom albums, search and local profiles. Available for Android and Windows.',
    },
    objectives: [
      { es: 'Organizar y reproducir música local sin depender de una conexión.', en: 'Organize and play local music without relying on a connection.' },
      { es: 'Ofrecer una experiencia adaptada a Android y Windows.', en: 'Provide an experience tailored to Android and Windows.' },
    ],
    tech: ['Kotlin', 'Jetpack Compose', 'Media3', '.NET', 'WPF'],
    architecture: [],
    links: { code: '[TODO: URL]', demo: '[TODO: URL]' },
  },
  {
    slug: 'mylauncher',
    title: 'myLauncher',
    prominence: 'minor',
    summary: {
      es: 'Lanzador para organizar y abrir aplicaciones en Windows y Android.',
      en: 'A launcher for organizing and opening applications on Windows and Android.',
    },
    description: {
      es: 'Lanzador con catálogos configurables para agrupar aplicaciones locales y web, pensado para Windows y Android.',
      en: 'A launcher with configurable catalogs for grouping local and web applications, designed for Windows and Android.',
    },
    objectives: [
      { es: 'Centralizar el acceso a aplicaciones y catálogos.', en: 'Centralize access to applications and catalogs.' },
    ],
    tech: ['.NET MAUI', 'C#'],
    architecture: [],
    links: { code: 'https://github.com/m-alex-99/myLauncher', demo: '[TODO: URL]' },
  },
  {
    slug: 'mycipherwallet',
    title: 'myCipherWallet',
    prominence: 'minor',
    summary: {
      es: 'Cartera personal para documentos y tarjetas cifradas en Android.',
      en: 'A personal wallet for encrypted documents and cards on Android.',
    },
    description: {
      es: 'Aplicación Android offline-first para guardar tarjetas y documentos personales en una cartera cifrada, con acceso protegido y copias de seguridad.',
      en: 'An offline-first Android application for storing personal cards and documents in an encrypted wallet, with protected access and backups.',
    },
    objectives: [
      { es: 'Mantener documentos personales accesibles sin conexión.', en: 'Keep personal documents accessible offline.' },
    ],
    tech: ['Android', 'Kotlin'],
    architecture: [],
    links: { code: 'https://github.com/m-alex-99/myCipherWallet', demo: '[TODO: URL]' },
  },
];
