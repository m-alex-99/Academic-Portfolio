import type { Lang, Localized } from '../i18n';

export interface TimelineItem {
  title: Localized;
  place: string;
  location?: Localized;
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
  location: Localized;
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
    es: 'Ingeniero de Telecomunicación (Telemática) · Backend y DevOps',
    en: 'Telecommunications Engineer (Telematics) · Backend & DevOps',
  },
  tagline: {
    es: 'Backend y DevOps · Redes IP y Cloud · Orientado a Datos e IA',
    en: 'Backend & DevOps · IP Networks & Cloud · Data & AI Oriented',
  },
  summary: {
    es: 'Ingeniero en Tecnologías de Telecomunicación, especialidad en Telemática, por la Universidad de Málaga, con el TFG defendido en septiembre de 2026. Desde octubre de 2026 trabajo en Madrid en desarrollo backend, CI/CD sobre Azure e integraciones en FCC. Mi etapa previa incluye prácticas de Modern Workplace en Avanade. Cuento con una base en redes IP, comunicaciones multimedia y sistemas, y quiero evolucionar hacia ingeniería de datos y cloud networking.',
    en: 'I hold a degree in Telecommunications Engineering, specializing in Telematics, from the University of Málaga, and defended my bachelor’s thesis in September 2026. Since October 2026, I have been working in Madrid on backend development, CI/CD on Azure and integrations at FCC. My previous experience includes Modern Workplace internships at Avanade. My background covers IP networks, multimedia communications and systems, and I aim to move toward data engineering and cloud networking.',
  },
  location: { es: 'Madrid, España', en: 'Madrid, Spain' },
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
        es: 'Ingeniero de Telecomunicaciones / Software (Backend y DevOps)',
        en: 'Telecommunications / Software Engineer (Backend & DevOps)',
      },
      place: 'FCC',
      location: { es: 'Madrid', en: 'Madrid' },
      period: { es: 'Octubre 2026 – Actualidad', en: 'October 2026 – Present' },
      bullets: [
        {
          es: 'Desarrollo y mantenimiento backend, junto con pipelines CI/CD sobre Azure.',
          en: 'Backend development and maintenance, together with CI/CD pipelines on Azure.',
        },
        {
          es: 'Resolución de incidencias y soporte a integraciones críticas.',
          en: 'Incident resolution and support for critical integrations.',
        },
      ],
    },
    {
      title: {
        es: 'Prácticas Ingeniería (Modern Workplace)',
        en: 'Engineering Intern – Modern Workplace',
      },
      place: 'Avanade',
      location: { es: 'Málaga', en: 'Málaga' },
      period: { es: 'Octubre 2025 – Abril 2026', en: 'October 2025 – April 2026' },
      bullets: [
        {
          es: 'Despliegue y soporte de soluciones corporativas con foco en .NET/C#, Azure y automatización de flujos.',
          en: 'Deployment and support of corporate solutions focused on .NET/C#, Azure and workflow automation.',
        },
        {
          es: 'Gestión de incidencias con Agile y JIRA, alineada con los niveles de servicio acordados (SLAs).',
          en: 'Incident management with Agile and JIRA, aligned with agreed service-level agreements (SLAs).',
        },
        {
          es: 'Documentación técnica y coordinación con el equipo.',
          en: 'Technical documentation and team coordination.',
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
          es: 'Imparto clases particulares de matemáticas, física y tecnología a estudiantes de secundaria y bachillerato.',
          en: 'I teach mathematics, physics and technology privately to secondary and high-school students.',
        },
        {
          es: 'Planifico las sesiones y sigo el progreso de cada alumno.',
          en: 'I plan sessions and track each student’s progress.',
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
