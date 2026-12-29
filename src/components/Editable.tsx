import type { ElementType } from 'react';
import { getIn, useContent } from '../data/store';
import { useLang } from '../i18n';
import TechBadge from './TechBadge';

const field =
  'w-full rounded border border-signal/40 bg-ink-800 px-2 py-1 text-inherit outline-none focus:border-signal';

interface EditableProps {
  path: string;
  /** Appends the active language to the path (Localized fields). */
  localized?: boolean;
  multiline?: boolean;
  as?: ElementType;
  className?: string;
  onChange?: (value: string) => void;
}

export function Editable({ path, localized, multiline, as: Tag = 'span', className, onChange }: EditableProps) {
  const { content, editMode, set } = useContent();
  const { lang } = useLang();
  const full = localized ? `${path}.${lang}` : path;
  const value = (getIn(content, full) as string | undefined) ?? '';

  if (!editMode) {
    const cls = multiline ? `${className ?? ''} whitespace-pre-line`.trim() : className;
    return value ? <Tag className={cls}>{value}</Tag> : null;
  }

  const common = {
    value,
    onChange: (e: { target: { value: string } }) => onChange ? onChange(e.target.value) : set(full, e.target.value),
    className: field,
    'aria-label': full,
    placeholder: lang === 'es' ? 'Escribe un ejemplo' : 'Enter an example',
  };
  return multiline ? <textarea rows={5} {...common} /> : <input type="text" {...common} />;
}

/** string[] edited as a comma-separated list, rendered as badges. */
export function EditableTags({ path }: { path: string }) {
  const { content, editMode, set } = useContent();
  const items = (getIn(content, path) as string[] | undefined) ?? [];

  if (!editMode) {
    return (
      <div className="flex flex-wrap gap-1.5">
        {items.map((x, i) => (
          <TechBadge key={i} name={x} />
        ))}
      </div>
    );
  }
  const commitTags = (text: string) =>
    set(
      path,
      text
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    );
  return (
    <input
      // Remount when the underlying list changes (delete, import, restore) so the field never shows stale tags.
      key={`${path}|${items.join('\u0001')}`}
      type="text"
      className={field}
      defaultValue={items.join(', ')}
      onBlur={(e) => commitTags(e.target.value)}
      onKeyDown={(e) => {
        // Ctrl+Shift+E unmounts this input without a blur, so save pending text first.
        if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'e') commitTags(e.currentTarget.value);
      }}
      aria-label={path}
      placeholder="TypeScript, React, Git"
    />
  );
}

export function RemoveButton({ path, index, label = 'Eliminar' }: { path: string; index: number; label?: string }) {
  const { editMode, removeItem } = useContent();
  if (!editMode) return null;
  return (
    <button
      type="button"
      onClick={() => removeItem(path, index)}
      className="rounded border border-red-500/40 px-2 py-0.5 font-mono text-xs text-red-400 hover:bg-red-500/10"
      title={label || 'Eliminar'}
      aria-label={label || 'Eliminar'}
    >
      × {label}
    </button>
  );
}

export function AddButton({ path, item, label }: { path: string; item: unknown; label: string }) {
  const { editMode, addItem } = useContent();
  if (!editMode) return null;
  return (
    <button
      type="button"
      onClick={() => addItem(path, item)}
      className="rounded border border-dashed border-signal/50 px-3 py-1 font-mono text-xs text-signal hover:bg-signal/10"
    >
      + {label}
    </button>
  );
}
