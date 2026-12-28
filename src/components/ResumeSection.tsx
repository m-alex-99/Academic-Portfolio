import { profile, type TimelineItem } from '../data/profile';
import { useLang } from '../i18n';
import { assetUrl } from '../utils';
import TechBadge from './TechBadge';

function Timeline({ title, items }: { title: string; items: TimelineItem[] }) {
  const { lang } = useLang();
  return (
    <div>
      <h3 className="mb-2 text-lg font-semibold">{title}</h3>
      <ul className="space-y-3">
        {items.map((i, idx) => (
          <li key={idx} className="border-l-2 border-slate-300 pl-3">
            <p className="font-medium">{i.title[lang]}</p>
            <p className="text-sm text-slate-600">{i.place} · {i.period}</p>
            {i.description ? <p className="text-sm">{i.description[lang]}</p> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ResumeSection() {
  const { lang, t } = useLang();
  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">{profile.name}</h1>
        <p className="text-slate-600">{profile.headline[lang]}</p>
      </div>
      <p className="text-slate-700">{profile.summary[lang]}</p>
      <div>
        <h3 className="mb-2 text-lg font-semibold">{t.stack}</h3>
        <div className="flex flex-wrap gap-1.5">
          {profile.stack.map((s) => (
            <TechBadge key={s} name={s} />
          ))}
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <Timeline title={t.experience} items={profile.experience} />
        <Timeline title={t.education} items={profile.education} />
      </div>
      <a
        href={assetUrl(profile.cv[lang])}
        download
        className="inline-block rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"
      >
        {t.downloadCv}
      </a>
    </section>
  );
}
