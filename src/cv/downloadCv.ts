import { createElement } from 'react';
import type { Content } from '../data/store';
import type { Lang } from '../i18n';

/** Renders the CV from the live site content. The PDF library is loaded lazily on demand. */
export async function downloadGeneratedCv(content: Content, lang: Lang, suffix = ''): Promise<void> {
  const [{ pdf }, { default: CvDocument }] = await Promise.all([
    import('@react-pdf/renderer'),
    import('./CvDocument'),
  ]);
  const doc = createElement(CvDocument, { content, lang }) as unknown as Parameters<typeof pdf>[0];
  const blob = await pdf(doc).toBlob();
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = import.meta.env.VITE_DATASET === 'sample'
    ? `CV-ejemplo-${lang.toUpperCase()}${suffix}.pdf`
    : `CV-MAlexander-${lang.toUpperCase()}${suffix}.pdf`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
