import { useContent } from '../data/store';
import { useLang } from '../i18n';
import { AddButton, Editable, EditableTags, RemoveButton } from './Editable';
import SectionTitle from './SectionTitle';

export default function SkillsSection() {
  const { t } = useLang();
  const { content } = useContent();
  return (
    <section>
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
    </section>
  );
}
