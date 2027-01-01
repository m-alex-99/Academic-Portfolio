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
    summary: {
      es: 'Migración de mi TFG de Java 8 a una arquitectura React 19, TypeScript y Tauri 2 para videollamadas, pizarra colaborativa y chat.',
      en: 'Migration of my bachelor’s thesis from Java 8 to a React 19, TypeScript and Tauri 2 architecture for video calls, collaborative whiteboarding and chat.',
    },
    description: {
      es: 'La migración desde Java 8 adopta React 19 y TypeScript en la interfaz, Tauri 2 como aplicación de escritorio y Fastify 5 como backend. Las llamadas y conexiones multimedia usan WebRTC y LiveKit; la colaboración de la pizarra se apoya en Yjs. La seguridad incluye scrypt, tokens de sesión hasheados, SQL parametrizado y validación con zod; Vitest cubre las pruebas automatizadas. La aplicación mantiene cuentas, contactos, chat privado y llamadas directas, además de salas de grupo con audio, vídeo, pizarra, chat, apodos y gestión de miembros. Estado actual: prototipo funcional en fase de verificación de llamadas entre equipos, dispositivos A/V e instalación limpia. El instalador se añadirá cuando se complete la v1.0.',
      en: 'The migration from Java 8 uses React 19 and TypeScript for the interface, Tauri 2 for the desktop application and Fastify 5 as the backend. Calls and multimedia connections use WebRTC and LiveKit; collaborative whiteboarding is powered by Yjs. Security includes scrypt, hashed session tokens, parameterized SQL and zod validation; Vitest provides automated testing. The application supports accounts, contacts, private chat and direct calls, as well as group rooms with audio, video, a whiteboard, chat, nicknames and member management. Current status: functional prototype in the verification phase for calls between teams, A/V devices and clean installation. The installer will be added once v1.0 is complete.',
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
      { path: 'media/wecall-login.png', caption: { es: 'Login · Inicio de sesión', en: 'Login · Sign-in screen' } },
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
        title: { es: 'Distribución prevista', en: 'Planned distribution' },
        description: {
          es: 'El instalador y las instrucciones de instalación se añadirán cuando se complete la v1.0.',
          en: 'The installer and installation instructions will be added once v1.0 is complete.',
        },
      },
    ],
    links: {
      code: 'https://github.com/m-alex-99/wecall',
      demo: 'https://github.com/m-alex-99/wecall#getting-started',
    },
  },
  ...additionalProjects,
];
