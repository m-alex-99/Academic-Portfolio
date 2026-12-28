import { profile, type TimelineItem } from '../data/profile';
import { useLang } from '../i18n';
import { assetUrl } from '../utils';
import ContactLinks from './ContactLinks';
import SectionTitle from './SectionTitle';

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
        <div className="w-fit max-w-full space-y-5">
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            {profile.name}
          </h1>
          <p className="w-0 min-w-full text-xl text-slate-200">{profile.headline[lang]}</p>
          <p className="w-0 min-w-full font-mono text-sm text-slate-500">{profile.tagline[lang]}</p>
          <div className="flex w-0 min-w-full flex-wrap items-center justify-between gap-x-8 gap-y-4 pt-2">
            <ContactLinks />
            <a href={assetUrl(cv)} download className="btn btn-primary">
              ↓ {t.downloadCv}
            </a>
          </div>
        </div>
        <p className="font-mono text-xs text-slate-600">{profile.location}</p>
      </section>

      <section>
        <SectionTitle>{t.about}</SectionTitle>
        <p className="max-w-3xl leading-relaxed text-slate-300">{profile.summary[lang]}</p>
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
