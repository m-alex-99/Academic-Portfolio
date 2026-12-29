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

export default function EditToolbar({ publication }: { publication: { publishDraft: () => Promise<void>; publishing: boolean; disabled: boolean } }) {
  const { isAdmin } = useAdmin();
  const { editMode, toggleEdit, exportJson, importJson, reset, hasDraft, saveError } = useContent();
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState('');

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
          <div className="ml-auto flex flex-wrap gap-2">
            {import.meta.env.VITE_DATASET !== 'sample' ? (
              <button type="button" className={`${btn} border-signal text-signal disabled:opacity-40`} onClick={publication.publishDraft} disabled={publication.disabled}>
                {publication.publishing ? 'Creando PR…' : 'Publicar cambios'}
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
