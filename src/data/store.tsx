import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { profile as defaultProfile, type Profile } from './profile';
import { projects as defaultProjects, type Project } from './projects';
import type { Localized } from '../i18n';
import { assetUrl } from '../utils';

export interface Content {
  profile: Profile;
  projects: Project[];
}

const DRAFT_KEY = 'portfolio.draft.v1';

const defaults: Content = { profile: defaultProfile, projects: defaultProjects };

export const getIn = (root: unknown, path: string): unknown =>
  path.split('.').reduce<unknown>((acc, key) => (acc == null ? acc : (acc as Record<string, unknown>)[key]), root);

/** Immutable set: clones only the objects along the path. */
const setIn = <T,>(root: T, path: string[], value: unknown): T => {
  if (path.length === 0) return value as T;
  const [head, ...rest] = path;
  const clone = (Array.isArray(root) ? [...root] : { ...(root as object) }) as Record<string, unknown>;
  clone[head] = setIn(clone[head], rest, value);
  return clone as T;
};

const isContent = (v: unknown): v is Content =>
  !!v && typeof v === 'object' && 'profile' in v && Array.isArray((v as Content).projects);

// Fills profile fields added after a draft or content.json was saved.
const normalize = (c: Content): Content => {
  const profile = { ...defaultProfile, ...c.profile };
  // Early drafts stored soft skills as a bare localized string; upgrade them to title + description.
  profile.softSkills = profile.softSkills.map((s) =>
    'title' in s ? s : { title: s as unknown as Localized, description: { es: '', en: '' } },
  );
  return { ...c, profile };
};

interface DataCtx {
  content: Content;
  editMode: boolean;
  toggleEdit: () => void;
  hasDraft: boolean;
  set: (path: string, value: unknown) => void;
  addItem: (path: string, item: unknown) => void;
  removeItem: (path: string, index: number) => void;
  moveItem: (path: string, from: number, to: number) => void;
  exportJson: () => void;
  importJson: (file: File) => Promise<void>;
  reset: () => void;
}

const Ctx = createContext<DataCtx | null>(null);

function loadDraft(): Content | null {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : null;
    return isContent(parsed) ? normalize(parsed) : null;
  } catch {
    return null;
  }
}

export function DataProvider({ children }: { children: ReactNode }) {
  const [draft] = useState(loadDraft);
  const [content, setContent] = useState<Content>(draft ?? defaults);
  const [hasDraft, setHasDraft] = useState(draft !== null);
  const [editMode, setEditMode] = useState(false);

  // Published content (public/content.json) overrides the built-in defaults unless a local draft exists.
  useEffect(() => {
    if (draft) return;
    fetch(assetUrl('content.json'))
      .then((r) => (r.ok ? r.json() : null))
      .then((json: unknown) => {
        if (isContent(json)) setContent(normalize(json));
      })
      .catch(() => undefined);
  }, [draft]);

  const commit = useCallback((next: Content) => {
    setContent(next);
    setHasDraft(true);
    localStorage.setItem(DRAFT_KEY, JSON.stringify(next));
  }, []);

  const toggleEdit = useCallback(() => setEditMode((v) => !v), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'e') {
        e.preventDefault();
        toggleEdit();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [toggleEdit]);

  const value = useMemo<DataCtx>(
    () => ({
      content,
      editMode,
      toggleEdit,
      hasDraft,
      set: (path, v) => commit(setIn(content, path.split('.'), v)),
      addItem: (path, item) => {
        const list = (getIn(content, path) as unknown[] | undefined) ?? [];
        commit(setIn(content, path.split('.'), [...list, item]));
      },
      removeItem: (path, index) => {
        const list = (getIn(content, path) as unknown[]) ?? [];
        commit(setIn(content, path.split('.'), list.filter((_, i) => i !== index)));
      },
      moveItem: (path, from, to) => {
        const list = [...((getIn(content, path) as unknown[]) ?? [])];
        if (from === to || from < 0 || to < 0 || from >= list.length || to >= list.length) return;
        const [moved] = list.splice(from, 1);
        list.splice(to, 0, moved);
        commit(setIn(content, path.split('.'), list));
      },
      exportJson: () => {
        const blob = new Blob([JSON.stringify(content, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'content.json';
        a.click();
        URL.revokeObjectURL(a.href);
      },
      importJson: async (file) => {
        const parsed: unknown = JSON.parse(await file.text());
        if (!isContent(parsed)) throw new Error('Formato no válido');
        commit(normalize(parsed));
      },
      reset: () => {
        localStorage.removeItem(DRAFT_KEY);
        setHasDraft(false);
        setContent(defaults);
        fetch(assetUrl('content.json'))
          .then((r) => (r.ok ? r.json() : null))
          .then((json: unknown) => {
            if (isContent(json)) setContent(normalize(json));
          })
          .catch(() => undefined);
      },
    }),
    [content, editMode, hasDraft, commit, toggleEdit],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useContent(): DataCtx {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useContent must be used inside DataProvider');
  return ctx;
}
