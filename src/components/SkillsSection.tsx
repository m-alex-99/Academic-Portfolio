import { useContent } from '../data/store';
import { useLang } from '../i18n';
import { AddButton, Editable, EditableTags, RemoveButton } from './Editable';
import SectionTitle from './SectionTitle';

export default function SkillsSection() {
  const { t } = useLang();
  const { content } = useContent();
  return (
    <section className="space-y-4">
      <SectionTitle>{t.skills}</SectionTitle>
      <div className="grid gap-4 sm:grid-cols-2">
        {content.profile.skills.map((_, i) => (
          <div key={i} className="space-y-3 rounded-lg border border-ink-700 bg-ink-900/80 p-4">
            <h3 className="font-mono text-xs uppercase tracking-wider text-slate-400">
              <Editable path={`profile.skills.${i}.label`} localized />
            </h3>
            <EditableTags path={`profile.skills.${i}.items`} />
            <RemoveButton path="profile.skills" index={i} />
          </div>
        ))}
      </div>
      <div className="mt-4">
        <AddButton
          path="profile.skills"
          item={{ label: { es: 'Nueva categoría', en: 'New category' }, items: [] }}
          label="categoría"
        />
      </div>

      <SectionTitle>{t.softSkills}</SectionTitle>
      <ul className="flex flex-wrap gap-2">
        {(content.profile.softSkills ?? []).map((_, i) => (
          <li key={i} className="flex items-center gap-2 rounded-full border border-ink-700 bg-ink-900/80 px-3 py-1 text-sm text-slate-300">
            <Editable path={`profile.softSkills.${i}`} localized />
            <RemoveButton path="profile.softSkills" index={i} label="" />
          </li>
        ))}
      </ul>
      <div className="mt-3">
        <AddButton path="profile.softSkills" item={{ es: 'Nueva habilidad', en: 'New skill' }} label="soft skill" />
      </div>
    </section>
  );
}
