import { createContext, useContext, useState, type ReactNode } from 'react';

export type Lang = 'es' | 'en';

const ui = {
  es: {
    about: 'Sobre mí',
    stack: 'Stack principal',
    experience: 'Experiencia',
    education: 'Formación',
    downloadCv: 'Descargar CV (PDF)',
    projects: 'Proyectos',
    back: '← Volver',
    notFound: 'Proyecto no encontrado',
    objectives: 'Objetivos',
    architecture: 'Arquitectura y componentes',
    fullCode: 'Full Code',
    demo: 'Quick Demo / Test',
    product: 'Product / Installer',
    unavailable: 'Próximamente',
  },
  en: {
    about: 'About me',
    stack: 'Main stack',
    experience: 'Experience',
    education: 'Education',
    downloadCv: 'Download CV (PDF)',
    projects: 'Projects',
    back: '← Back',
    notFound: 'Project not found',
    objectives: 'Objectives',
    architecture: 'Architecture & components',
    fullCode: 'Full Code',
    demo: 'Quick Demo / Test',
    product: 'Product / Installer',
    unavailable: 'Coming soon',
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
  return <Ctx.Provider value={{ lang, setLang, t: ui[lang] }}>{children}</Ctx.Provider>;
}

export function useLang(): LangCtx {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useLang must be used inside LangProvider');
  return ctx;
}
