import type { Project } from './projects';

export const additionalProjects: Project[] = [
  {
    slug: 'mymusic',
    title: 'myMusic',
    category: 'leisure',
    thumbnail: 'media/mymusic-login-preview.png',
    summary: {
      es: 'Reproductor de música local para Android y Windows, diseñado para funcionar sin conexión.',
      en: 'An offline-first local music player for Android and Windows.',
    },
    description: {
      es: 'Reproductor offline-first para Android y Windows con perfiles locales, búsqueda, historial, álbumes personalizados y reproducción de archivos locales. Las funciones de búsqueda y descarga de Internet Archive requieren conexión; Windows también consulta MusicBrainz. El acceso con Google requiere configuración adicional. Las cuentas separan preferencias, pero no cifran la música ni constituyen una barrera de seguridad. Las versiones publicadas son 0.7 para Windows y 0.65.1 para Android; el código Android incluye cambios posteriores. El repositorio es privado y requiere acceso autorizado.',
      en: 'An offline-first player for Android and Windows with local profiles, search, history, custom albums and local file playback. Internet Archive search and downloads require a connection; Windows also queries MusicBrainz. Google sign-in requires additional configuration. Accounts separate preferences but do not encrypt music or provide a security boundary. Published versions are 0.7 for Windows and 0.65.1 for Android; the Android source includes later changes. The repository is private and requires authorized access.',
    },
    objectives: [
      { es: 'Organizar y reproducir música local sin depender de una conexión.', en: 'Organize and play local music without relying on a connection.' },
      { es: 'Ofrecer una experiencia adaptada a Android y Windows.', en: 'Provide an experience tailored to Android and Windows.' },
    ],
    tech: ['Kotlin', 'Jetpack Compose', 'Media3', '.NET', 'WPF'],
    architecture: [],
    showcase: [
      { path: 'media/mymusic-login-preview.png', caption: { es: 'Inicio de sesión · Windows 0.7, compilación local con cambios no publicados', en: 'Sign-in screen · Windows 0.7, local build with unreleased changes' } },
    ],
    links: { code: 'https://github.com/m-alex-99/myMusic', demo: '[TODO: URL]' },
  },
  {
    slug: 'weparty',
    title: 'weParty',
    category: 'leisure',
    thumbnail: 'media/weparty-login.png',
    summary: {
      es: 'Proyecto de ocio, comunidad y entretenimiento.',
      en: 'A leisure, community and entertainment project.',
    },
    description: {
      es: 'Aplicación orientada al ocio y la comunidad. La versión 0.1.0 para Windows está en desarrollo y permite entrar como invitado; el inicio de sesión compartido con usuario o Google todavía no está disponible. Los demás detalles están pendientes de documentar; el instalador se añadirá cuando se complete la v1.0.',
      en: 'An application focused on leisure and community. Windows version 0.1.0 is in development and supports guest access; shared username and Google sign-in are not yet available. Other details are yet to be documented; the installer will be added once v1.0 is complete.',
    },
    objectives: [
      { es: 'Crear una experiencia de ocio y entretenimiento en comunidad.', en: 'Create a community leisure and entertainment experience.' },
    ],
    tech: [],
    architecture: [],
    showcase: [
      { path: 'media/weparty-login.png', caption: { es: 'Pantalla de acceso · Windows 0.1.0 en desarrollo', en: 'Sign-in screen · Windows 0.1.0 in development' } },
    ],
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
      es: 'Cartera Android offline-first para tarjetas y documentos PDF, con bóveda cifrada, acceso mediante bloqueo del dispositivo o biometría fuerte y copias cifradas de recuperación. El código disponible corresponde a la versión 0.7; existe un APK de prueba 0.8 cuyo código no está incluido en el repositorio. La aplicación no cuenta con auditoría independiente. La protección de pantalla impide capturas. El repositorio es privado. Nombre provisional: myCipherWallet; alternativa: myWallet.',
      en: 'An offline-first Android wallet for cards and PDF documents, with an encrypted vault, device-lock or strong biometric authentication and encrypted recovery backups. The available source is version 0.7; a test 0.8 APK exists but its source is not in the repository. The application has not had an independent audit. Screen protection prevents screenshots. The repository is private. Provisional name: myCipherWallet; alternative: myWallet.',
    },
    objectives: [
      { es: 'Mantener documentos personales accesibles sin conexión.', en: 'Keep personal documents accessible offline.' },
    ],
    tech: ['Android', 'Kotlin'],
    architecture: [],
    links: { code: 'https://github.com/m-alex-99/myWallet', demo: '[TODO: URL]' },
  },
  {
    slug: 'myftp',
    title: 'myFTP',
    category: 'utilities',
    thumbnail: 'media/myftp-main.png',
    summary: {
      es: 'Herramienta experimental para enviar y recibir archivos.',
      en: 'An experimental tool for sending and receiving files.',
    },
    description: {
      es: 'Prototipo de utilidad para transferencias manuales de archivos, con una interfaz Windows desarrollada en .NET MAUI. La pantalla corresponde a una compilación de depuración y la transferencia es experimental; no es una versión de producción. El instalador se añadirá cuando se complete la v1.0.',
      en: 'A utility prototype for manual file transfers, with a Windows interface built in .NET MAUI. The screen is from a debug build and transfers are experimental; it is not a production release. The installer will be added once v1.0 is complete.',
    },
    objectives: [],
    tech: ['.NET MAUI'],
    architecture: [],
    showcase: [
      { path: 'media/myftp-main.png', caption: { es: 'Pantalla principal · prototipo Windows', en: 'Main screen · Windows prototype' } },
    ],
    links: { code: '[TODO: URL]', demo: '[TODO: URL]' },
  },
];
