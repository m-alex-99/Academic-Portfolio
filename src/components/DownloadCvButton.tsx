import { useState } from 'react';
import { downloadGeneratedCv } from '../cv/downloadCv';
import { useContent } from '../data/store';
import { useLang } from '../i18n';
import { assetUrl } from '../utils';

/** Generates the CV from the site data; falls back to the static PDF in public/ if generation fails. */
export default function DownloadCvButton() {
  const { content } = useContent();
  const { lang, t } = useLang();
  const [busy, setBusy] = useState(false);

  const onClick = async () => {
    setBusy(true);
    try {
      await downloadGeneratedCv(content, lang);
    } catch (error) {
      const fallback = content.profile.cv[lang] ?? content.profile.cv.es;
      if (!fallback || import.meta.env.VITE_DATASET === 'sample') {
        console.error('CV generation failed', error);
        window.alert(lang === 'es' ? 'No se pudo generar el CV.' : 'Could not generate the CV.');
        return;
      }
      const a = document.createElement('a');
      a.href = assetUrl(fallback);
      a.download = '';
      a.click();
    } finally {
      setBusy(false);
    }
  };

  return (
    <button type="button" onClick={onClick} disabled={busy} className="btn btn-primary disabled:opacity-60">
      ↓ {busy ? '…' : t.downloadCv}
    </button>
  );
}
