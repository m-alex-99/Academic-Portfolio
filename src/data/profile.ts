import type { Lang, Localized } from '../i18n';

export interface TimelineItem {
  title: Localized;
  place: string;
  period: Localized;
  bullets?: Localized[];
  description?: Localized;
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
    es: 'Redes y Comunicaciones · Arquitecturas Móviles · Sistemas Multimedia',
    en: 'Data Networks · Mobile Architectures · Multimedia Systems',
  },
  summary: {
    es: 'Graduado en Ingeniería de Telecomunicación (especialidad en Telemática) por la Universidad de Málaga (pendiente de la defensa del TFG). Especializado en redes de datos, arquitecturas móviles (LTE/5G) y sistemas multimedia. Con experiencia en diseño y configuración de redes, y un sólido dominio de la pila TCP/IP, redes de acceso radio (RAN) y arquitecturas IMS/SIP. Busco incorporarme a un entorno técnico o de desarrollo de software donde aportar capacidad analítica y proactividad.',
    en: 'Telecommunications Engineer from the University of Málaga (graduating via B.Sc. thesis defense). Specialized in data networks, LTE/5G mobile architectures and multimedia systems. Solid background in network design and configuration, with deep knowledge of the TCP/IP stack, Radio Access Networks (RAN) and IMS/SIP architectures. Seeking a technical or software development role where I can apply my analytical skills and proactive drive.',
  },
  location: 'Málaga, España',
  email: 'm.alex.mp.telecom@gmail.com',
  linkedin: 'https://www.linkedin.com/in/m-alex-m-p',
  github: 'https://github.com/m-alex-99',
  skills: [
    {
      label: { es: 'Comunicaciones IP y multimedia', en: 'IP & multimedia communications' },
      items: ['IPv4/IPv6', 'TCP/UDP', 'SIP/SDP', 'RTP/RTCP', 'CDNs', 'MPEG-DASH', 'QoS'],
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
      description: {
        es: 'Docencia y apoyo académico personalizado, adaptando conceptos técnicos a cada alumno y fomentando hábitos de estudio efectivos.',
        en: 'Delivered personalized academic support, adapting technical concepts to each student and fostering effective study habits.',
      },
    },
  ],
  education: [
    {
      title: { es: 'Grado en Ingeniería Telemática', en: 'B.Sc. in Telematics Engineering' },
      place: 'Universidad de Málaga (UMA)',
      period: { es: '2019 – Sept 2026 (previsto)', en: '2019 – Sept 2026 (expected)' },
    },
  ],
  training: [
    {
      title: { es: 'Curso de Programación Móvil', en: 'Mobile App Development Course' },
      place: 'Universidad de Málaga (UMA)',
      period: { es: 'Sept – Dic 2022', en: 'Sept – Dec 2022' },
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
