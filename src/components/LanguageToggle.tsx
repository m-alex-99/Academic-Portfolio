import { useLang } from '../i18n';

export default function LanguageToggle() {
  const { lang, setLang } = useLang();
  return (
    <div className="flex overflow-hidden rounded-md border border-ink-700 font-mono text-xs" role="group" aria-label="Language">
      {(['es', 'en'] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`px-2.5 py-1 uppercase transition ${
            lang === l ? 'bg-signal text-ink-950' : 'text-slate-400 hover:text-white'
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
