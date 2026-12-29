import type { Profile } from '../profile';

export const profile: Profile = {
  name: 'Nombre Apellido',
  headline: { es: 'Profesional de tecnología', en: 'Technology professional' },
  tagline: { es: 'Software · Datos · Aprendizaje', en: 'Software · Data · Learning' },
  summary: {
    es: 'Perfil de ejemplo con interés en crear soluciones útiles y trabajar en equipo.',
    en: 'Example profile interested in building useful solutions and collaborating with others.',
  },
  location: { es: 'Ciudad, País', en: 'City, Country' },
  email: '[TODO: EMAIL]',
  linkedin: '[TODO: URL]',
  github: '[TODO: URL]',
  skills: [
    { label: { es: 'Desarrollo', en: 'Development' }, items: ['TypeScript', 'React', 'Git'] },
    { label: { es: 'Datos', en: 'Data' }, items: ['SQL', 'Python'] },
  ],
  experience: [{
    title: { es: 'Desarrollador/a de software', en: 'Software developer' },
    place: 'Empresa de ejemplo / Example company',
    period: { es: '2022 - Actualidad', en: '2022 - Present' },
    bullets: [{ es: 'Desarrollo de aplicaciones en equipo.', en: 'Develop applications as part of a team.' }],
  }],
  education: [{
    title: { es: 'Grado en Informática', en: 'Computer Science degree' },
    place: 'Universidad de ejemplo / Example university',
    period: { es: '2018 - 2022', en: '2018 - 2022' },
  }],
  training: [{
    title: { es: 'Curso de desarrollo web', en: 'Web development course' },
    place: 'Centro de ejemplo / Example institution',
    period: { es: '2023', en: '2023' },
  }],
  softSkills: [{
    title: { es: 'Trabajo en equipo', en: 'Teamwork' },
    description: { es: 'Colaboración y comunicación clara.', en: 'Collaboration and clear communication.' },
  }],
  languages: [
    { name: { es: 'Español', en: 'Spanish' }, level: { es: 'Nativo', en: 'Native' } },
    { name: { es: 'Inglés', en: 'English' }, level: { es: 'Avanzado', en: 'Advanced' } },
  ],
  cv: { es: '' },
};
