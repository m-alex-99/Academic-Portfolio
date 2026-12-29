import { useRef, useState } from 'react';
import { useContent } from '../data/store';
import { useAdmin } from '../admin';

const btn = 'rounded border border-ink-700 px-3 py-1 font-mono text-xs text-slate-300 hover:border-signal hover:text-signal';

export function EditToggle() {
  const { editMode, toggleEdit } = useContent();
  const { isAdmin } = useAdmin();
  if (!isAdmin) return null;
  return (
    <button
      type="button"
      onClick={toggleEdit}
      title="Modo edición (Ctrl+Shift+E)"
      aria-pressed={editMode}
      className={`mr-3 rounded border px-2.5 py-1 font-mono text-sm transition ${editMode ? 'border-signal bg-signal/20 text-signal' : 'border-ink-700 text-slate-400 hover:border-signal hover:text-signal'}`}
    >
      ✎
    </button>
  );
}

export default function EditToolbar() {
  const { isAdmin } = useAdmin();
  const { content, editMode, toggleEdit, exportJson, importJson, publish, reset, hasDraft, saveError } = useContent();
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState('');
  const [publishing, setPublishing] = useState(false);
  const publicationLock = useRef(false);
  const [published, setPublished] = useState<{ content: typeof content; url: string } | null>(null);

  const publishDraft = async () => {
    if (publicationLock.current) return;
    if (!window.confirm('¿Crear una PR con este contenido? La web se actualizará para todos tras fusionarla y completar el despliegue. Los archivos de imagen nuevos deben añadirse al repositorio por separado.')) return;
    publicationLock.current = true;
    setPublishing(true);
    setMsg('');
    const snapshot = content;
    try {
      const url = await publish();
      setPublished({ content: snapshot, url });
      setMsg('PR creada. Revisa y fusiona para publicar; el borrador local se conserva.');
    } catch (error) {
      setMsg(error instanceof Error ? error.message : 'No se pudo crear la PR.');
    } finally {
      publicationLock.current = false;
      setPublishing(false);
    }
  };

  if (!isAdmin || !editMode) return null;
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-signal/40 bg-ink-900/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-3 px-6 py-3">
          <span className="font-mono text-xs text-signal">● MODO EDICIÓN</span>
          <span className="font-mono text-xs text-slate-400">
            {saveError
              ? 'No se pudo guardar el borrador (almacenamiento no disponible). Exporta tus cambios.'
              : hasDraft
                ? 'Borrador guardado en este navegador'
                : 'Sin cambios'}
          </span>
          {msg ? <span role="status" className="font-mono text-xs text-amber-400">{msg}</span> : null}
          {published ? <a href={published.url} target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-signal underline">Revisar PR</a> : null}
          <div className="ml-auto flex flex-wrap gap-2">
            {import.meta.env.VITE_DATASET !== 'sample' ? (
              <button type="button" className={`${btn} border-signal text-signal disabled:opacity-40`} onClick={publishDraft} disabled={publishing || published?.content === content}>
                {publishing ? 'Creando PR…' : 'Publicar cambios'}
              </button>
            ) : null}
            <button type="button" className={btn} onClick={exportJson}>
              Exportar content.json
            </button>
            <button type="button" className={btn} onClick={() => fileRef.current?.click()}>
              Importar
            </button>
            <button
              type="button"
              className={btn}
              onClick={() => window.confirm('¿Descartar el borrador local?') && reset()}
            >
              Restaurar
            </button>
            <button type="button" className={`${btn} border-signal text-signal`} onClick={toggleEdit}>
              Salir
            </button>
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            hidden
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              try {
                await importJson(f);
                setMsg('');
              } catch {
                setMsg('Archivo no válido');
              }
              e.target.value = '';
            }}
          />
        </div>
      </div>
    </>
  );
}
