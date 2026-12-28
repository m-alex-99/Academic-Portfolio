import { useLang } from '../i18n';

export default function LanguageToggle() {
  const { lang, setLang } = useLang();
  return (
    <button
      type="button"
      onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
      className="rounded border border-slate-300 px-2 py-1 text-xs font-semibold uppercase"
      aria-label="Toggle language"
    >
      {lang === 'es' ? 'EN' : 'ES'}
    </button>
  );
}
