import type { ReactNode } from 'react';
import { useContent } from '../data/store';
import { Editable } from './Editable';
import { isPlaceholder } from '../utils';

const icons: Record<string, ReactNode> = {
  github: (
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.4c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.7 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
  ),
  linkedin: (
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.95v5.66H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  ),
  email: (
    <path d="M2 5.5A1.5 1.5 0 0 1 3.5 4h17A1.5 1.5 0 0 1 22 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5v-13Zm2.2.5 7.8 6.2L19.8 6H4.2Zm15.8 1.9-7.4 5.9a1 1 0 0 1-1.2 0L4 7.9V18h16V7.9Z" />
  ),
};

export default function ContactLinks() {
  const { content, editMode } = useContent();
  const { profile } = content;
  const links = [
    { key: 'github', label: profile.github.replace(/\/$/, '').split('/').pop() ?? '', href: profile.github },
    { key: 'linkedin', label: profile.linkedin.replace(/\/$/, '').split('/').pop() ?? '', href: profile.linkedin },
    { key: 'email', label: profile.email, href: `mailto:${profile.email}` },
  ];
  if (editMode) {
    return (
      <ul className="w-full space-y-2">
        {links.map((l) => (
          <li key={l.key} className="flex items-center gap-2">
            <span className="w-16 font-mono text-xs text-slate-400">{l.key}</span>
            <Editable path={`profile.${l.key}`} />
          </li>
        ))}
      </ul>
    );
  }
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-2">
      {links.map((l) => (
        <li key={l.key}>
          {isPlaceholder(l.label) ? <span className="font-mono text-sm text-slate-400">{l.label}</span> : <a
            href={l.href}
            target={l.key === 'email' ? undefined : '_blank'}
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-sm text-slate-300 transition hover:text-signal"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
              {icons[l.key]}
            </svg>
            {l.label}
          </a>}
        </li>
      ))}
    </ul>
  );
}
