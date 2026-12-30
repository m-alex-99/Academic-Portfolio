import type { TimelineItem } from '../data/profile';
import { useContent } from '../data/store';
import { useLang } from '../i18n';
import ContactLinks from './ContactLinks';
import DownloadCvButton from './DownloadCvButton';
import { AddButton, Editable, RemoveButton } from './Editable';
import SectionTitle from './SectionTitle';

const emptyItem: TimelineItem = {
  title: { es: 'Nuevo título', en: 'New title' },
  place: 'Lugar',
  location: { es: 'Localidad', en: 'Location' },
  period: { es: 'Periodo', en: 'Period' },
};

function Timeline({ id, title, path, items }: { id?: string; title: string; path: string; items: TimelineItem[] }) {
  const { editMode } = useContent();
  return (
    <section id={id} className="scroll-mt-28">
      <SectionTitle>{title}</SectionTitle>
      <ul className="space-y-6">
        {items.map((i, idx) => {
          const p = `${path}.${idx}`;
          return (
            <li key={idx} className="relative space-y-2 border-l border-ink-700 pl-5">
              <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-signal shadow-[0_0_10px_rgb(var(--signal))]" />
              <Editable path={`${p}.title`} localized as="p" className="block font-semibold text-white" />
              <p className="font-mono text-xs text-slate-400">
                <Editable path={`${p}.place`} />
                {i.location || editMode ? (
                  <>
                    {editMode ? null : ' · '}
                    <Editable path={`${p}.location`} localized />
                  </>
                ) : null}
                {editMode ? null : ' · '}
                <Editable path={`${p}.period`} localized />
              </p>
              {i.description || editMode ? (
                <Editable path={`${p}.description`} localized multiline as="p" className="block text-sm text-slate-400" />
              ) : null}
              {i.bullets?.length || editMode ? (
                <ul className="space-y-1.5 text-sm text-slate-400">
                  {(i.bullets ?? []).map((_, bi) => (
                    <li key={bi} className="flex items-start gap-2">
                      <span className="font-mono text-signal">›</span>
                      <span className="flex-1">
                        <Editable path={`${p}.bullets.${bi}`} localized />
                      </span>
                      <RemoveButton path={`${p}.bullets`} index={bi} label="" />
                    </li>
                  ))}
                  <li>
                    <AddButton path={`${p}.bullets`} item={{ es: 'Nuevo punto', en: 'New point' }} label="punto" />
                  </li>
                </ul>
              ) : null}
              <RemoveButton path={path} index={idx} />
            </li>
          );
        })}
      </ul>
      <div className="mt-4">
        <AddButton path={path} item={emptyItem} label="entrada" />
      </div>
    </section>
  );
}

export default function ResumeSection() {
  const { t } = useLang();
  const { content } = useContent();
  const { profile } = content;
  return (
    <div className="space-y-14">
      <section className="space-y-5 pt-6">
        <p className="font-mono text-sm text-signal">
          <span className="text-slate-400">$</span> whoami
        </p>
        <div className="w-fit max-w-full space-y-5">
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            <Editable path="profile.name" />
          </h1>
          <div className="w-0 min-w-full text-xl text-slate-200">
            <Editable path="profile.headline" localized />
          </div>
          <div className="w-0 min-w-full font-mono text-sm text-slate-400">
            <Editable path="profile.tagline" localized />
          </div>
          <div className="flex w-0 min-w-full flex-wrap items-center justify-between gap-x-8 gap-y-4 pt-2">
            <ContactLinks />
            <DownloadCvButton />
          </div>
        </div>
        <p className="font-mono text-xs text-slate-400">
          <Editable path="profile.location" localized />
        </p>
      </section>

      <section id="profile" className="scroll-mt-28">
        <SectionTitle>{t.about}</SectionTitle>
        <div className="max-w-3xl leading-relaxed text-slate-300">
          <Editable path="profile.summary" localized multiline />
        </div>
      </section>

      <div id="experience" className="grid scroll-mt-28 gap-12 md:grid-cols-2">
        <Timeline title={t.experience} path="profile.experience" items={profile.experience} />
        <div className="space-y-12">
          <Timeline id="education" title={t.education} path="profile.education" items={profile.education} />
          <Timeline title={t.training} path="profile.training" items={profile.training} />
          <div>
            <SectionTitle>{t.languages}</SectionTitle>
            <ul className="space-y-1 text-sm">
              {profile.languages.map((_, i) => (
                <li key={i} className="flex flex-wrap items-center gap-1">
                  <span className="font-semibold text-white">
                    <Editable path={`profile.languages.${i}.name`} localized />
                  </span>
                  <span className="text-slate-400">
                    — <Editable path={`profile.languages.${i}.level`} localized />
                  </span>
                  <RemoveButton path="profile.languages" index={i} label="" />
                </li>
              ))}
            </ul>
            <div className="mt-3">
              <AddButton
                path="profile.languages"
                item={{ name: { es: 'Idioma', en: 'Language' }, level: { es: 'Nivel', en: 'Level' } }}
                label="idioma"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
