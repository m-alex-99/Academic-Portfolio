import type { Lang, Localized } from '../i18n';

export interface TimelineItem {
  title: Localized;
  place: string;
  period: Localized;
  bullets?: Localized[];
  description?: Localized;
}

export interface SoftSkill {
  title: Localized;
  description: Localized;
}

export interface SkillGroup {
  label: Localized;
  items: string[];
}

export interface Profile {
  name: string;
  headline: Localized;
  tagline: Localized;
  summary: Localized;
  location: string;
  email: string;
  linkedin: string;
  github: string;
  skills: SkillGroup[];
  experience: TimelineItem[];
  education: TimelineItem[];
  training: TimelineItem[];
  softSkills: SoftSkill[];
  languages: { name: Localized; level: Localized }[];
  /** Files under public/. A missing language falls back to Spanish. */
  cv: Partial<Record<Lang, string>> & { es: string };
}

export const profile: Profile = {
  name: 'Michael Alexander Mengual Pirpamer',
  headline: {
    es: 'Ingeniero de Telecomunicación (Telemática)',
    en: 'Telecommunications Engineer (Telematics)',
  },
  tagline: {
    es: 'Redes y Comunicaciones · Software, Datos e IA',
    en: 'Networks & Communications · Software, Data & AI',
  },
  summary: {
    es: 'Ingeniero de telecomunicación (Telemática) con base en redes IP, comunicaciones multimedia y redes móviles, y experiencia práctica en desarrollo de software, CI/CD y resolución de incidencias en Avanade. Formado en la Universidad de Málaga. Busco seguir creciendo en software, datos e IA en equipos que valoren el aprendizaje rápido y la entrega de soluciones útiles.',
    en: 'Telecommunications engineer (Telematics) with a foundation in IP networks, multimedia communications and mobile networks, and hands-on experience in software development, CI/CD and incident resolution at Avanade. Graduate of the University of Málaga. Looking to grow in software, data and AI on teams that value fast learning and delivering useful solutions.',
  },
  location: 'Málaga, España',
  email: 'm.alex.mp.telecom@gmail.com',
  linkedin: 'https://www.linkedin.com/in/m-alex-m-p',
  github: 'https://github.com/m-alex-99',
  skills: [
    {
      label: { es: 'Comunicaciones IP y multimedia', en: 'IP & multimedia communications' },
      items: ['IPv4/IPv6', 'TCP/UDP', 'SIP/SDP', 'RTP/RTCP', 'CDN', 'MPEG-DASH', 'QoS'],
    },
    {
      label: { es: 'Redes móviles y radiofrecuencia', en: 'Mobile networks & RF' },
      items: ['LTE/5G NR', 'RAN', 'Handovers', 'Satélite LEO/MEO/GEO', 'MIMO', 'OFDM/QAM'],
    },
    {
      label: { es: 'Networking y seguridad', en: 'Networking & security' },
      items: ['Cisco CLI', 'OSPF/BGP', 'VLANs', 'VPNs', 'Firewalls', 'Wi-Fi'],
    },
    {
      label: { es: 'Cloud e infraestructura', en: 'Cloud & infrastructure' },
      items: ['Azure', 'Kubernetes', 'Docker', 'Linux'],
    },
    {
      label: { es: 'Desarrollo y herramientas', en: 'Development & tools' },
      items: ['C', 'C++', 'C#', 'Java', 'Python', 'Bash', 'Wireshark', 'MATLAB'],
    },
  ],
  experience: [
    {
      title: {
        es: 'Ingeniero de Telecomunicaciones / Software',
        en: 'Telecommunications / Software Engineer',
      },
      place: 'FCC',
      period: { es: 'Octubre 2026 – Actualidad', en: 'October 2026 – Present' },
      bullets: [
        {
          es: 'Integración continua (CI/CD) sobre Azure.',
          en: 'Continuous integration and delivery (CI/CD) on Azure.',
        },
        {
          es: 'Resolución de bugs e integraciones críticas.',
          en: 'Bug fixing and critical integrations.',
        },
      ],
    },
    {
      title: {
        es: 'Prácticas Ingeniería (Modern Workplace)',
        en: 'Engineering Intern – Modern Workplace',
      },
      place: 'Avanade',
      period: { es: 'Octubre 2025 – Abril 2026', en: 'October 2025 – April 2026' },
      bullets: [
        {
          es: 'Despliegue y soporte de soluciones corporativas, automatizando procesos y optimizando flujos de trabajo diarios.',
          en: 'Supported the deployment of enterprise solutions, driving process automation and streamlining daily workflows.',
        },
        {
          es: 'Gestión y resolución de incidencias técnicas complejas con metodologías Agile y JIRA, asegurando SLAs.',
          en: 'Managed and resolved complex technical incidents using Agile methodologies and JIRA, meeting target SLAs.',
        },
        {
          es: 'Colaboración directa con el equipo para aportar soluciones y documentar procesos.',
          en: 'Collaborated closely with the team to deliver solutions and document processes.',
        },
      ],
    },
    {
      title: {
        es: 'Profesor particular de Ciencias y Tecnología',
        en: 'STEM Private Tutor',
      },
      place: 'Freelance',
      period: { es: 'Septiembre 2021 – Junio 2025', en: 'September 2021 – June 2025' },
      bullets: [
        {
          es: 'Docencia individual de matemáticas, física y tecnología a estudiantes de secundaria y bachillerato.',
          en: 'One-to-one teaching of mathematics, physics and technology to secondary and high-school students.',
        },
        {
          es: 'Planificación de sesiones y seguimiento del progreso de cada alumno.',
          en: 'Session planning and progress tracking for each student.',
        },
      ],
    },
  ],
  education: [
    {
      title: { es: 'Grado en Ingeniería Telemática', en: 'B.Sc. in Telematics Engineering' },
      place: 'Universidad de Málaga (UMA)',
      period: { es: '2019 – 2026', en: '2019 – 2026' },
    },
  ],
  training: [
    {
      title: { es: 'Curso de Programación Móvil', en: 'Mobile App Development Course' },
      place: 'Universidad de Málaga (UMA)',
      period: { es: 'Sept – Dic 2022', en: 'Sept – Dec 2022' },
    },
  ],
  softSkills: [
    {
      title: { es: 'Trabajo en equipo', en: 'Teamwork' },
      description: {
        es: 'Colaboro de forma directa con el equipo, comparto contexto y documento lo que aprendo.',
        en: 'I work closely with the team, share context and document what I learn.',
      },
    },
    {
      title: { es: 'Resolución de problemas', en: 'Problem solving' },
      description: {
        es: 'Diagnostico incidencias complejas con método hasta encontrar la causa raíz.',
        en: 'I diagnose complex issues methodically until I find the root cause.',
      },
    },
    {
      title: { es: 'Aprendizaje rápido', en: 'Fast learning' },
      description: {
        es: 'Me adapto con agilidad a nuevas tecnologías y entornos de trabajo.',
        en: 'I adapt quickly to new technologies and work environments.',
      },
    },
    {
      title: { es: 'Metodologías ágiles', en: 'Agile methodologies' },
      description: {
        es: 'Experiencia con Agile y JIRA, cumpliendo SLAs y plazos de entrega.',
        en: 'Experience with Agile and JIRA, meeting SLAs and delivery deadlines.',
      },
    },
  ],
  languages: [
    { name: { es: 'Español', en: 'Spanish' }, level: { es: 'Nativo', en: 'Native' } },
    {
      name: { es: 'Inglés', en: 'English' },
      level: { es: 'Avanzado (B2)', en: 'Advanced (B2)' },
    },
  ],
  cv: {
    es: 'cv/cv-es.pdf',
    // [TODO: add a phone-free English PDF at public/cv/cv-en.pdf, then set en: 'cv/cv-en.pdf']
  },
};
