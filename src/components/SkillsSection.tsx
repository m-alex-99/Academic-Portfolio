import { useContent } from '../data/store';
import { useLang } from '../i18n';
import { AddButton, Editable, EditableTags, RemoveButton } from './Editable';
import SectionTitle from './SectionTitle';

export default function SkillsSection() {
  const { t } = useLang();
  const { content } = useContent();
  return (
    <section id="skills" className="scroll-mt-28 space-y-4">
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
      <div className="grid gap-4 sm:grid-cols-2">
        {(content.profile.softSkills ?? []).map((_, i) => (
          <div key={i} className="space-y-2 rounded-lg border border-ink-700 bg-ink-900/80 p-4">
            <h3 className="font-semibold text-white">
              <Editable path={`profile.softSkills.${i}.title`} localized />
            </h3>
            <div className="text-sm text-slate-400">
              <Editable path={`profile.softSkills.${i}.description`} localized multiline />
            </div>
            <RemoveButton path="profile.softSkills" index={i} />
          </div>
        ))}
      </div>
      <div className="mt-3">
        <AddButton path="profile.softSkills" item={{ title: { es: 'Nueva habilidad', en: 'New skill' }, description: { es: 'Descripción', en: 'Description' } }} label="soft skill" />
      </div>
    </section>
  );
}
