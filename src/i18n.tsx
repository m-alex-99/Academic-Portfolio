import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Lang = 'es' | 'en';

export interface Localized {
  es: string;
  en: string;
}

const ui = {
  es: {
    theme: 'Tema',
    themeDark: 'Oscuro',
    navigation: 'Acceso rápido a secciones',
    navProfile: 'perfil',
    navExperience: 'experiencia & formación',
    navProjects: 'proyectos',
    navSkills: 'habilidades',
    navAdmin: 'admin',
    about: 'Perfil',
    skills: 'Habilidades técnicas',
    softSkills: 'Habilidades blandas',
    experience: 'Experiencia',
    education: 'Formación',
    training: 'Otras formaciones',
    languages: 'Idiomas',
    downloadCv: 'Descargar CV',
    projects: 'Proyectos',
    leisureProjects: 'Ocio, comunidad y entretenimiento',
    utilityProjects: 'Utilidades y herramientas',
    otherProjects: 'Otros proyectos',
    installersPending: 'Los instaladores y las instrucciones se añaden cuando cada aplicación completa su v1.0; algunas descargas requieren acceso autorizado.',
    back: 'Volver',
    notFound: 'Proyecto no encontrado',
    objectives: 'Objetivos',
    architecture: 'Arquitectura y componentes',
    architectureEmpty: 'Esquema pendiente de añadir.',
    architectureLoading: 'Cargando esquema…',
    architectureError: 'No se ha podido mostrar el esquema.',
    architectureIncomplete: 'Completa el origen y el destino de cada conexión para incluirla en el esquema.',
    connectionFrom: 'Origen',
    connectionTo: 'Destino',
    connectionLabel: 'Relación',
    addConnection: 'Añadir conexión',
    showcase: 'Showcase',
    showcaseEmpty: 'Capturas pendientes de añadir.',
    imagePath: 'Ruta de la imagen en public/',
    imageCaption: 'Descripción de la captura',
    useCardImage: 'Usar en la tarjeta',
    cardImageSelected: 'Imagen de la tarjeta ✓',
    addImage: 'Añadir captura',
    remove: 'Eliminar',
    fullCode: 'Full Code',
    demo: 'Quick Demo / Test',
    product: 'Product / Installer',
    unavailable: 'Próximamente',
    viewProject: 'Ver proyecto',
  },
  en: {
    theme: 'Theme',
    themeDark: 'Dark',
    navigation: 'Section shortcuts',
    navProfile: 'profile',
    navExperience: 'experience & education',
    navProjects: 'projects',
    navSkills: 'skills',
    navAdmin: 'admin',
    about: 'Profile',
    skills: 'Technical skills',
    softSkills: 'Soft skills',
    experience: 'Experience',
    education: 'Education',
    training: 'Additional training',
    languages: 'Languages',
    downloadCv: 'Download CV',
    projects: 'Projects',
    leisureProjects: 'Leisure, community and entertainment',
    utilityProjects: 'Utilities and tools',
    otherProjects: 'Other projects',
    installersPending: 'Installers and installation instructions are added once each application completes v1.0; some downloads require authorized access.',
    back: 'Back',
    notFound: 'Project not found',
    objectives: 'Objectives',
    architecture: 'Architecture & components',
    architectureEmpty: 'Diagram coming soon.',
    architectureLoading: 'Loading diagram…',
    architectureError: 'Unable to display the diagram.',
    architectureIncomplete: 'Complete each connection’s source and destination to include it in the diagram.',
    connectionFrom: 'From',
    connectionTo: 'To',
    connectionLabel: 'Relationship',
    addConnection: 'Add connection',
    showcase: 'Showcase',
    showcaseEmpty: 'Screenshots coming soon.',
    imagePath: 'Image path in public/',
    imageCaption: 'Screenshot description',
    useCardImage: 'Use on project card',
    cardImageSelected: 'Card image ✓',
    addImage: 'Add screenshot',
    remove: 'Remove',
    fullCode: 'Full Code',
    demo: 'Quick Demo / Test',
    product: 'Product / Installer',
    unavailable: 'Coming soon',
    viewProject: 'View project',
  },
} as const;

export type UiStrings = (typeof ui)[Lang];

interface LangCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: UiStrings;
}

const Ctx = createContext<LangCtx | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('es');
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return <Ctx.Provider value={{ lang, setLang, t: ui[lang] }}>{children}</Ctx.Provider>;
}

export function useLang(): LangCtx {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useLang must be used inside LangProvider');
  return ctx;
}
