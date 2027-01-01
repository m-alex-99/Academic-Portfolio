import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { profile as defaultProfile, type Profile } from './profile';
import { projects as defaultProjects, type Project } from './projects';
import { profile as sampleProfile } from './sample/profile';
import { projects as sampleProjects } from './sample/projects';
import type { Localized } from '../i18n';
import { assetUrl } from '../utils';
import { OWNER_LOGIN, useAdmin } from '../admin';
import { upgradeProfileLocation, upgradeProjectDrafts } from './draftMigration';
import { publishContent } from './publishContent';

export interface Content {
  profile: Profile;
  projects: Project[];
  wecallLinksUpdated?: boolean;
  wecallInstallerCardUpdated?: boolean;
  additionalProjectsAdded?: boolean;
  projectCatalogUpdated?: boolean;
}

type StoredContent = Omit<Content, 'profile'> & {
  profile: Omit<Profile, 'location'> & { location: string | Localized };
};

const SAMPLE = import.meta.env.VITE_DATASET === 'sample';
const DRAFT_KEY = SAMPLE ? 'portfolio.sample.draft.v1' : 'portfolio.draft.v1';

const defaults: Content = SAMPLE
  ? { profile: sampleProfile, projects: sampleProjects }
  : { profile: defaultProfile, projects: defaultProjects, additionalProjectsAdded: true, projectCatalogUpdated: true };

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

const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
const isStr = (v: unknown): v is string => typeof v === 'string';
const isLoc = (v: unknown): boolean => isObj(v) && isStr(v.es) && isStr(v.en);
const isArr = (v: unknown, ok: (x: unknown) => boolean): boolean => Array.isArray(v) && v.every(ok);
const isStrArr = (v: unknown): boolean => isArr(v, isStr);

const isTimeline = (v: unknown): boolean =>
  isObj(v) && isLoc(v.title) && isStr(v.place) && isLoc(v.period) &&
  (v.location === undefined || isLoc(v.location)) &&
  (v.bullets === undefined || isArr(v.bullets, isLoc)) && (v.description === undefined || isLoc(v.description));

const isProfile = (p: unknown): boolean =>
  isObj(p) &&
  [p.name, p.email, p.linkedin, p.github].every(isStr) &&
  (isStr(p.location) || isLoc(p.location)) &&
  [p.headline, p.tagline, p.summary].every(isLoc) &&
  isArr(p.skills, (g) => isObj(g) && isLoc(g.label) && isStrArr(g.items)) &&
  [p.experience, p.education, p.training].every((l) => isArr(l, isTimeline)) &&
  // Early drafts stored soft skills as a bare localized string (upgraded by normalize).
  isArr(p.softSkills, (s) => isLoc(s) || (isObj(s) && isLoc(s.title) && isLoc(s.description))) &&
  isArr(p.languages, (l) => isObj(l) && isLoc(l.name) && isLoc(l.level)) &&
  isObj(p.cv) && isStr(p.cv.es);

const isProject = (p: unknown): boolean =>
  isObj(p) &&
  isStr(p.slug) && isStr(p.title) && (p.prominence === undefined || p.prominence === 'minor') && isLoc(p.summary) && isLoc(p.description) &&
  (p.category === undefined || p.category === 'leisure' || p.category === 'utilities') &&
  isArr(p.objectives, isLoc) && isStrArr(p.tech) &&
  isArr(p.architecture, (b) => isObj(b) && isLoc(b.title) && isLoc(b.description)) &&
  (p.architectureConnections === undefined || isArr(p.architectureConnections, (c) =>
    isObj(c) && isLoc(c.from) && isLoc(c.to) && isLoc(c.label))) &&
  (p.showcase === undefined || isArr(p.showcase, (image) =>
    isObj(image) && isStr(image.path) && isLoc(image.caption))) &&
  isObj(p.links) && isStr(p.links.code) && isStr(p.links.demo) &&
  (p.links.product === undefined || isStr(p.links.product));

const isContent = (v: unknown): v is StoredContent =>
  isObj(v) && isProfile(v.profile) && isArr(v.projects, isProject);

// Fills profile fields added after a draft or content.json was saved.
const normalize = (c: StoredContent): Content => {
  const profile = { ...defaults.profile, ...c.profile, location: upgradeProfileLocation(c.profile.location) };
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
  /** True when the last attempt to persist the draft to localStorage failed. */
  saveError: boolean;
  set: (path: string, value: unknown) => void;
  setMany: (entries: [string, unknown][]) => void;
  addItem: (path: string, item: unknown) => void;
  removeItem: (path: string, index: number) => void;
  moveItem: (path: string, from: number, to: number) => void;
  exportJson: () => void;
  importJson: (file: File) => Promise<void>;
  publish: () => Promise<string>;
  reset: () => void;
}

const Ctx = createContext<DataCtx | null>(null);

function loadDraft(): { content: Content; upgraded: boolean } | null {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : null;
    if (!isContent(parsed)) return null;
    const normalized = normalize(parsed);
    const content = SAMPLE ? normalized : upgradeProjectDrafts(normalized, defaultProjects);
    return { content, upgraded: content !== normalized || typeof parsed.profile.location === 'string' };
  } catch {
    return null;
  }
}

export function DataProvider({ children }: { children: ReactNode }) {
  const [loadedDraft] = useState(loadDraft);
  const draft = loadedDraft?.content ?? null;
  const [content, setContent] = useState<Content>(draft ?? defaults);
  const [hasDraft, setHasDraft] = useState(draft !== null);
  const [saveError, setSaveError] = useState(false);
  const { isAdmin, token } = useAdmin();
  const [editRequested, setEditMode] = useState(false);
  const editMode = editRequested && isAdmin;
  // Always the latest content, so successive updates never build on a stale snapshot.
  const contentRef = useRef(content);
  // Bumped on every commit/reset; async loads apply their result only while it is unchanged.
  const revRef = useRef(0);

  useEffect(() => {
    if (!loadedDraft?.upgraded || revRef.current !== 0) return;
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(loadedDraft.content));
    } catch {
      setSaveError(true);
    }
  }, [loadedDraft]);

  const loadPublished = useCallback((rev: number) => {
    if (SAMPLE) return;
    fetch(assetUrl('content.json'), { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((json: unknown) => {
        if (rev !== revRef.current || !isContent(json)) return;
        const next = normalize(json);
        contentRef.current = next;
        setContent(next);
      })
      .catch(() => undefined);
  }, []);

  // Published content (public/content.json) overrides the built-in defaults unless a local draft exists.
  useEffect(() => {
    if (!draft) loadPublished(revRef.current);
  }, [draft, loadPublished]);

  const commit = useCallback((next: Content) => {
    revRef.current += 1;
    contentRef.current = next;
    setContent(next);
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(next));
      setHasDraft(true);
      setSaveError(false);
    } catch {
      setHasDraft(false);
      setSaveError(true);
    }
  }, []);

  const toggleEdit = useCallback(() => {
    if (isAdmin) setEditMode((v) => !v);
  }, [isAdmin]);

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
      saveError,
      set: (path, v) => commit(setIn(contentRef.current, path.split('.'), v)),
      setMany: (entries) =>
        commit(entries.reduce((acc, [path, v]) => setIn(acc, path.split('.'), v), contentRef.current)),
      addItem: (path, item) => {
        const list = (getIn(contentRef.current, path) as unknown[] | undefined) ?? [];
        commit(setIn(contentRef.current, path.split('.'), [...list, item]));
      },
      removeItem: (path, index) => {
        const list = (getIn(contentRef.current, path) as unknown[]) ?? [];
        commit(setIn(contentRef.current, path.split('.'), list.filter((_, i) => i !== index)));
      },
      moveItem: (path, from, to) => {
        const list = [...((getIn(contentRef.current, path) as unknown[]) ?? [])];
        if (from === to || from < 0 || to < 0 || from >= list.length || to >= list.length) return;
        const [moved] = list.splice(from, 1);
        list.splice(to, 0, moved);
        commit(setIn(contentRef.current, path.split('.'), list));
      },
      exportJson: () => {
        const blob = new Blob([JSON.stringify(contentRef.current, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'content.json';
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      },
      importJson: async (file) => {
        const parsed: unknown = JSON.parse(await file.text());
        if (!isContent(parsed)) throw new Error('Formato no válido');
        const normalized = normalize(parsed);
        commit(SAMPLE ? normalized : upgradeProjectDrafts(normalized, defaultProjects));
      },
      publish: async () => {
        if (SAMPLE) throw new Error('La demo solo permite exportar los cambios; no publica contenido.');
        if (!isAdmin || !token) throw new Error('Inicia sesión en administración antes de publicar.');
        const repository = import.meta.env.VITE_GITHUB_REPOSITORY?.trim() ||
          (OWNER_LOGIN === 'm-alex-99' ? 'm-alex-99/myPortfolio' : '');
        return publishContent(contentRef.current, token, repository);
      },
      reset: () => {
        try {
          localStorage.removeItem(DRAFT_KEY);
        } catch {
          /* storage unavailable: nothing to remove */
        }
        revRef.current += 1;
        contentRef.current = defaults;
        setHasDraft(false);
        setSaveError(false);
        setContent(defaults);
        loadPublished(revRef.current);
      },
    }),
    [content, editMode, hasDraft, saveError, commit, loadPublished, toggleEdit, isAdmin, token],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useContent(): DataCtx {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useContent must be used inside DataProvider');
  return ctx;
}
