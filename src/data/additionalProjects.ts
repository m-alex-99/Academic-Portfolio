import type { Project } from './projects';

export const additionalProjects: Project[] = [
  {
    slug: 'mymusic',
    title: 'myMusic',
    category: 'leisure',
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
    slug: 'weparty',
    title: 'weParty',
    category: 'leisure',
    summary: {
      es: 'Proyecto de ocio, comunidad y entretenimiento.',
      en: 'A leisure, community and entertainment project.',
    },
    description: {
      es: 'Aplicación orientada al ocio y la comunidad. Las funcionalidades y los detalles técnicos están pendientes de documentar; el instalador se añadirá cuando se complete la v1.0.',
      en: 'An application focused on leisure and community. Features and technical details are yet to be documented; the installer will be added once v1.0 is complete.',
    },
    objectives: [
      { es: 'Crear una experiencia de ocio y entretenimiento en comunidad.', en: 'Create a community leisure and entertainment experience.' },
    ],
    tech: [],
    architecture: [],
    links: { code: '[TODO: URL]', demo: '[TODO: URL]' },
  },
  {
    slug: 'mycipherwallet',
    title: 'myCipherWallet',
    category: 'utilities',
    summary: {
      es: 'Cartera personal para documentos y tarjetas cifradas en Android.',
      en: 'A personal wallet for encrypted documents and cards on Android.',
    },
    description: {
      es: 'Aplicación Android offline-first para guardar tarjetas y documentos personales en una cartera cifrada, con acceso protegido y copias de seguridad. Nombre provisional: myCipherWallet; alternativa: myWallet.',
      en: 'An offline-first Android application for storing personal cards and documents in an encrypted wallet, with protected access and backups. Provisional name: myCipherWallet; alternative: myWallet.',
    },
    objectives: [
      { es: 'Mantener documentos personales accesibles sin conexión.', en: 'Keep personal documents accessible offline.' },
    ],
    tech: ['Android', 'Kotlin'],
    architecture: [],
    links: { code: 'https://github.com/m-alex-99/myCipherWallet', demo: '[TODO: URL]' },
  },
  {
    slug: 'myftp',
    title: 'myFTP',
    category: 'utilities',
    summary: {
      es: 'Proyecto de utilidad y herramientas.',
      en: 'A utilities and tools project.',
    },
    description: {
      es: 'Aplicación de utilidad. Las funcionalidades y los detalles técnicos están pendientes de documentar; el instalador se añadirá cuando se complete la v1.0.',
      en: 'A utility application. Features and technical details are yet to be documented; the installer will be added once v1.0 is complete.',
    },
    objectives: [],
    tech: [],
    architecture: [],
    links: { code: '[TODO: URL]', demo: '[TODO: URL]' },
  },
];
