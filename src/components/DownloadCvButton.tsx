import { useRef, useState } from 'react';
import { downloadGeneratedCv } from '../cv/downloadCv';
import { useContent } from '../data/store';
import { useLang } from '../i18n';
import { assetUrl, isPlaceholder } from '../utils';

/** Generates the CV from the site data; falls back to the static PDF in public/ if generation fails. */
export default function DownloadCvButton() {
  const { content } = useContent();
  const { lang, t } = useLang();
  const [busy, setBusy] = useState(false);
  const inFlight = useRef(false);

  const onClick = async () => {
    if (inFlight.current) return;
    inFlight.current = true;
    setBusy(true);
    try {
      await downloadGeneratedCv(content, lang);
    } catch (error) {
      console.error('CV generation failed', error);
      const fallback = content.profile.cv[lang] ?? content.profile.cv.es;
      if (!fallback?.trim() || isPlaceholder(fallback) || import.meta.env.VITE_DATASET === 'sample') {
        window.alert(lang === 'es' ? 'No se pudo generar el CV.' : 'Could not generate the CV.');
        return;
      }
      window.alert(lang === 'es'
        ? 'No se pudo generar el CV actualizado. Se descargará el PDF estático, que puede no reflejar tus últimos cambios o el idioma seleccionado.'
        : 'Could not generate the updated CV. The static PDF will be downloaded and may not reflect your latest changes or selected language.');
      const a = document.createElement('a');
      a.href = assetUrl(fallback);
      a.download = '';
      a.click();
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  };

  return (
    <button type="button" onClick={onClick} disabled={busy} className="btn btn-primary disabled:opacity-60">
      ↓ {busy ? '…' : t.downloadCv}
    </button>
  );
}
