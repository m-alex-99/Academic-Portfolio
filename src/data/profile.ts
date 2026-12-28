import type { Lang } from '../i18n';

export interface Localized {
  es: string;
  en: string;
}

export interface TimelineItem {
  title: Localized;
  place: string;
  period: string;
  description?: Localized;
}

export interface Profile {
  name: string;
  headline: Localized;
  summary: Localized;
  stack: string[];
  experience: TimelineItem[];
  education: TimelineItem[];
  /** Files under public/ */
  cv: Record<Lang, string>;
}

export const profile: Profile = {
  name: '[TODO: nombre]',
  headline: {
    es: '[TODO: titular profesional]',
    en: '[TODO: professional headline]',
  },
  summary: {
    es: '[TODO: breve presentación profesional]',
    en: '[TODO: short professional summary]',
  },
  stack: ['TypeScript', 'React', 'WebSockets', '[TODO: más tecnologías]'],
  experience: [
    {
      title: { es: '[TODO: puesto]', en: '[TODO: role]' },
      place: '[TODO: empresa]',
      period: '[TODO: periodo]',
    },
  ],
  education: [
    {
      title: { es: '[TODO: titulación]', en: '[TODO: degree]' },
      place: '[TODO: universidad]',
      period: '[TODO: periodo]',
    },
  ],
  cv: {
    es: 'cv/cv-es.pdf', // [TODO: add PDF to public/cv]
    en: 'cv/cv-en.pdf', // [TODO: add PDF to public/cv]
  },
};
