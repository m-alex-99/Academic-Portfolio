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
    thumbnail: 'media/mycipherwallet-windows-locked.png',
    summary: {
      es: 'Cartera personal para documentos y tarjetas cifradas en Android.',
      en: 'A personal wallet for encrypted documents and cards on Android.',
    },
    description: {
      es: 'Cartera Android offline-first para tarjetas y documentos PDF, con bóveda cifrada, acceso mediante bloqueo del dispositivo o biometría fuerte y copias cifradas de recuperación. El código Android disponible corresponde a la versión 0.7; existe un APK de prueba 0.8 cuyo código no está incluido en el repositorio. La aplicación no cuenta con auditoría independiente. La protección de pantalla en Android impide capturas. La portada muestra el cliente Windows en desarrollo, bloqueado mientras verifica Windows Hello; no es una release 1.0.0. El repositorio es privado. Nombre provisional: myCipherWallet; alternativa: myWallet.',
      en: 'An offline-first Android wallet for cards and PDF documents, with an encrypted vault, device-lock or strong biometric authentication and encrypted recovery backups. The available Android source is version 0.7; a test 0.8 APK exists but its source is not in the repository. The application has not had an independent audit. Android screen protection prevents screenshots. The cover shows the Windows client in development, locked while verifying Windows Hello; it is not a 1.0.0 release. The repository is private. Provisional name: myCipherWallet; alternative: myWallet.',
    },
    objectives: [
      { es: 'Mantener documentos personales accesibles sin conexión.', en: 'Keep personal documents accessible offline.' },
    ],
    tech: ['Android', 'Kotlin'],
    architecture: [],
    showcase: [
      { path: 'media/mycipherwallet-windows-locked.png', caption: { es: 'Pantalla bloqueada · Windows · versión de desarrollo', en: 'Locked screen · Windows · development build' } },
    ],
    links: { code: 'https://github.com/m-alex-99/myWallet', demo: '[TODO: URL]' },
  },
  {
    slug: 'myftp',
    title: 'myFTP',
    category: 'utilities',
    thumbnail: 'media/myftp-1.0.png',
    summary: {
      es: 'Envío de archivos y carpetas entre Windows y Android por la red local, sin nube ni cuentas.',
      en: 'Send files and folders between Windows and Android over the local network, with no cloud or accounts.',
    },
    description: {
      es: 'myFTP 1.0.0 envía fotos, vídeos, música, documentos y carpetas completas entre Windows y Android por la red local, cifrados con TLS y verificados con SHA-256. Encuentra los equipos automáticamente, por QR o por dirección, y pide desbloquear el dispositivo antes de guardar lo recibido. No usa el protocolo FTP clásico. No hay emparejamiento ni autenticación del otro equipo, así que está pensada para redes de confianza. Las copias de seguridad son experimentales, los envíos cortados no se reanudan y la conexión por cable USB no se ha probado con un cable real.',
      en: 'myFTP 1.0.0 sends photos, videos, music, documents and whole folders between Windows and Android over the local network, encrypted with TLS and verified with SHA-256. It finds devices automatically, by QR code or by address, and asks to unlock the device before saving what arrives. It does not use the classic FTP protocol. There is no pairing or authentication of the other device, so it is meant for trusted networks. Backups are experimental, interrupted transfers do not resume and the USB cable path has not been tested with a real cable.',
    },
    objectives: [
      { es: 'Pasar archivos entre el PC y el móvil sin nube, cuentas ni anuncios.', en: 'Move files between PC and phone with no cloud, accounts or ads.' },
      { es: 'Entregar cada envío completo y verificado, sin sobrescribir archivos.', en: 'Deliver each transfer complete and verified, without overwriting files.' },
    ],
    tech: ['C#', '.NET MAUI', 'TLS', 'Inno Setup'],
    architecture: [
      {
        title: { es: 'Distribución 1.0', en: 'Version 1.0 distribution' },
        description: {
          es: 'Instala la versión 1.0.0 en los dos equipos desde GitHub. Windows 10 (1809) o posterior de 64 bits: ejecuta el instalador; no está firmado y no requiere permisos de administrador. Android 7.0 o posterior: instala el APK.',
          en: 'Install version 1.0.0 on both devices from GitHub. Windows 10 (1809) or later, 64-bit: run the installer; it is unsigned and needs no administrator rights. Android 7.0 or later: install the APK.',
        },
      },
    ],
    showcase: [
      { path: 'media/myftp-1.0.png', caption: { es: 'Transferir · Enviar · Windows 1.0.0', en: 'Transfer · Send · Windows 1.0.0' } },
    ],
    links: {
      code: 'https://github.com/m-alex-99/myFTP-app',
      demo: '[TODO: URL]',
      product: 'https://github.com/m-alex-99/myFTP-app/releases/tag/v1.0.0',
    },
  },
];
