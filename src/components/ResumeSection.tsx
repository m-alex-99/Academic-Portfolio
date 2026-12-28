import { profile, type TimelineItem } from '../data/profile';
import { useLang } from '../i18n';
import { assetUrl } from '../utils';
import SectionTitle from './SectionTitle';
import TechBadge from './TechBadge';

function Timeline({ title, items }: { title: string; items: TimelineItem[] }) {
  const { lang } = useLang();
  return (
    <div>
      <SectionTitle>{title}</SectionTitle>
      <ul className="space-y-6">
        {items.map((i) => (
          <li key={i.title.es} className="relative border-l border-ink-700 pl-5">
            <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-signal shadow-[0_0_10px_#22d3ee]" />
            <p className="font-semibold text-white">{i.title[lang]}</p>
            <p className="font-mono text-xs text-slate-500">
              {i.place} · {i.period[lang]}
            </p>
            {i.description ? <p className="mt-2 text-sm text-slate-400">{i.description[lang]}</p> : null}
            {i.bullets ? (
              <ul className="mt-2 space-y-1.5 text-sm text-slate-400">
                {i.bullets.map((b) => (
                  <li key={b.es} className="flex gap-2">
                    <span className="font-mono text-signal">›</span>
                    {b[lang]}
                  </li>
                ))}
              </ul>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ResumeSection() {
  const { lang, t } = useLang();
  const cv = profile.cv[lang] ?? profile.cv.es;
  return (
    <div className="space-y-14">
      <section className="space-y-5 pt-6">
        <p className="font-mono text-sm text-signal">
          <span className="text-slate-500">$</span> whoami
        </p>
        <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
          {profile.name}
        </h1>
        <p className="text-xl text-slate-200">{profile.headline[lang]}</p>
        <p className="font-mono text-sm text-slate-500">{profile.tagline[lang]}</p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a href={assetUrl(cv)} download className="btn btn-primary">
            ↓ {t.downloadCv}
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn border-ink-700 text-slate-300 hover:border-signal hover:text-signal">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn border-ink-700 text-slate-300 hover:border-signal hover:text-signal">
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`} className="btn border-ink-700 text-slate-300 hover:border-signal hover:text-signal">
            Email
          </a>
        </div>
        <p className="font-mono text-xs text-slate-600">{profile.location}</p>
      </section>

      <section>
        <SectionTitle>{t.about}</SectionTitle>
        <p className="max-w-3xl leading-relaxed text-slate-300">{profile.summary[lang]}</p>
      </section>

      <section>
        <SectionTitle>{t.skills}</SectionTitle>
        <div className="grid gap-4 sm:grid-cols-2">
          {profile.skills.map((g) => (
            <div key={g.label.es} className="rounded-lg border border-ink-700 bg-ink-900/80 p-4">
              <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-slate-400">
                {g.label[lang]}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {g.items.map((s) => (
                  <TechBadge key={s} name={s} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="grid gap-12 md:grid-cols-2">
        <Timeline title={t.experience} items={profile.experience} />
        <div className="space-y-12">
          <Timeline title={t.education} items={profile.education} />
          <Timeline title={t.training} items={profile.training} />
          <div>
            <SectionTitle>{t.languages}</SectionTitle>
            <ul className="space-y-1 text-sm">
              {profile.languages.map((l) => (
                <li key={l.name.es}>
                  <span className="font-semibold text-white">{l.name[lang]}</span>
                  <span className="text-slate-500"> — {l.level[lang]}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
