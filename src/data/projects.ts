import type { Localized } from '../i18n';
import { additionalProjects } from './additionalProjects';

export interface ArchitectureBlock {
  title: Localized;
  description: Localized;
  /** Path under public/, e.g. "assets/wecall-arch.png" */
  image?: string;
}

export interface ArchitectureConnection {
  from: Localized;
  to: Localized;
  label: Localized;
}

export interface ShowcaseImage {
  path: string;
  caption: Localized;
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
  category?: 'leisure' | 'utilities';
  prominence?: 'minor';
  /** Path under public/ */
  thumbnail?: string;
  summary: Localized;
  description: Localized;
  /** Optional extra media block shown after the description */
  media?: ProjectMedia;
  objectives: Localized[];
  tech: string[];
  architecture: ArchitectureBlock[];
  architectureConnections?: ArchitectureConnection[];
  showcase?: ShowcaseImage[];
  links: ProjectLinks;
}

export const projects: Project[] = [
  {
    slug: 'wecall',
    title: 'weCall',
    category: 'leisure',
    thumbnail: 'media/wecall-login.png',
    summary: {
      es: 'Aplicación para Windows y Android de llamadas, chat y pizarra colaborativa, nacida de mi TFG.',
      en: 'A Windows and Android application for calls, chat and collaborative whiteboarding, based on my thesis.',
    },
    description: {
      es: 'weCall moderniza mi TFG de videotelefonía con React, TypeScript, Tauri y Fastify. Incluye cuentas, contactos, chat y llamadas privadas, además de salas de grupo con audio, vídeo, pizarra compartida y gestión de miembros. La versión 1.0.0 dispone de instalador para Windows y APK para Android; el repositorio y las descargas son privados y requieren acceso autorizado. El instalador de Windows no está firmado. Android necesita un servidor HTTPS de weCall. Siguen pendientes las pruebas de instalación limpia, llamadas reales entre varios participantes y acceso real con Google.',
      en: 'weCall modernizes my video-telephony thesis with React, TypeScript, Tauri and Fastify. It includes accounts, contacts, private chat and calls, plus group rooms with audio, video, a shared whiteboard and member management. Version 1.0.0 has a Windows installer and Android APK; the repository and downloads are private and require authorized access. The Windows installer is unsigned. Android requires an HTTPS weCall host. Clean-machine installation, real multi-participant calls and real Google sign-in remain untested.',
    },
    media: {
      title: { es: 'weCall original (TFG)', en: 'Original weCall (B.Sc. thesis)' },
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
    showcase: [
      { path: 'media/wecall-login.png', caption: { es: 'Inicio de sesión · cliente Windows 1.0.0', en: 'Sign-in screen · Windows 1.0.0 client' } },
      { path: 'media/wecall-home.png', caption: { es: 'Home · Inicio con datos de demostración', en: 'Home · Dashboard with demo data' } },
      { path: 'media/wecall-people.png', caption: { es: 'Personas · Contactos y chat privado con datos de demostración', en: 'People · Contacts and private chat with demo data' } },
      { path: 'media/wecall-profile.png', caption: { es: 'Perfil · Preferencias y dispositivos con una cuenta de demostración', en: 'Profile · Preferences and devices with a demo account' } },
    ],
    architectureConnections: [
      { from: { es: 'Cliente React / Tauri', en: 'React / Tauri client' }, to: { es: 'Servidor Fastify', en: 'Fastify server' }, label: { es: 'Cuentas, chat y salas', en: 'Accounts, chat and rooms' } },
      { from: { es: 'Servidor Fastify', en: 'Fastify server' }, to: { es: 'Base de datos SQLite', en: 'SQLite database' }, label: { es: 'Persistencia', en: 'Persistence' } },
      { from: { es: 'Cliente React / Tauri', en: 'React / Tauri client' }, to: { es: 'LiveKit / WebRTC', en: 'LiveKit / WebRTC' }, label: { es: 'Audio y vídeo', en: 'Audio and video' } },
      { from: { es: 'Servidor Fastify', en: 'Fastify server' }, to: { es: 'Documento Yjs', en: 'Yjs document' }, label: { es: 'Pizarra colaborativa', en: 'Collaborative whiteboard' } },
    ],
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
        title: { es: 'Distribución 1.0', en: 'Version 1.0 distribution' },
        description: {
          es: 'Descarga la versión 1.0.0 desde GitHub y ejecuta el instalador en Windows; no está firmado. En Android, instala el APK y conecta con un servidor HTTPS de weCall. Las descargas y la guía completa requieren acceso al repositorio privado.',
          en: 'Download version 1.0.0 from GitHub and run the Windows installer; it is unsigned. On Android, install the APK and connect to an HTTPS weCall host. Downloads and the full guide require access to the private repository.',
        },
      },
    ],
    links: {
      code: 'https://github.com/m-alex-99/wecall',
      demo: 'https://github.com/m-alex-99/wecall#getting-started',
      product: 'https://github.com/m-alex-99/weCall/releases/tag/v1.0.0',
    },
  },
  ...additionalProjects,
];
