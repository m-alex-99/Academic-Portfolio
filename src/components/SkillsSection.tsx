import { profile } from '../data/profile';
import { useLang } from '../i18n';
import SectionTitle from './SectionTitle';
import TechBadge from './TechBadge';

export default function SkillsSection() {
  const { lang, t } = useLang();
  return (
    <section>
      <SectionTitle>{t.skills}</SectionTitle>
      <div className="grid gap-4 sm:grid-cols-2">
        {profile.skills.map((g) => (
          <div key={g.label.es} className="rounded-lg border border-ink-700 bg-ink-900/80 p-4">
            <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-slate-400">{g.label[lang]}</h3>
            <div className="flex flex-wrap gap-1.5">
              {g.items.map((s) => (
                <TechBadge key={s} name={s} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
