import { useEffect, useRef, useState } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import LanguageToggle from './components/LanguageToggle';
import ProjectCard from './components/ProjectCard';
import ProjectDetail from './components/ProjectDetail';
import ResumeSection from './components/ResumeSection';
import SectionTitle from './components/SectionTitle';
import SkillsSection from './components/SkillsSection';
import AiAssistant, { AiToggle } from './components/AiAssistant';
import { AdminLogin, AdminProvider, useAdmin } from './admin';
import EditToolbar, { EditToggle } from './components/EditToolbar';
import { AddButton, RemoveButton } from './components/Editable';
import type { Project } from './data/projects';
import { DataProvider, useContent } from './data/store';
import { groupProjects } from './data/projectGroups';
import { LangProvider, useLang } from './i18n';
import { isTheme, ThemeProvider, useTheme } from './theme';
import { version } from '../package.json';

const newProject = (): Project => {
  const n = Date.now().toString(36);
  const l = (es: string, en = es) => ({ es, en });
  return {
    slug: `proyecto-${n}`,
    title: 'Nuevo proyecto',
    summary: l('Resumen breve'),
    description: l('Descripción detallada'),
    tech: [],
    objectives: [],
    architecture: [],
    links: { code: '[TODO: URL]', demo: '[TODO: URL]', product: '[TODO: URL]' },
  };
};

function Home() {
  const { t } = useLang();
  const { content, editMode, moveItem } = useContent();
  const [dragFrom, setDragFrom] = useState<number | null>(null);
  const [dragOver, setDragOver] = useState<number | null>(null);
  return (
    <main className="mx-auto max-w-5xl space-y-14 px-6 pb-20">
      <ResumeSection />
      <section id="projects" className="scroll-mt-28">
        <SectionTitle>{t.projects}</SectionTitle>
        {content.projects.some((project) => project.category) ? (
          <p className="mb-6 text-sm text-slate-400">{t.installersPending}</p>
        ) : null}
        <div className="space-y-6">
          {groupProjects(content.projects).map((group, groupIndex) => group.length ? (
            <div key={groupIndex} className="space-y-4">
              {content.projects.some((project) => project.category) ? (
                <h3 className="font-mono text-lg text-signal">
                  {[t.leisureProjects, t.utilityProjects, t.otherProjects][groupIndex]}
                </h3>
              ) : null}
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {group.map(({ project: p, index: i }, position) => (
                <div
                  key={p.slug}
                  draggable={editMode}
                  onDragStart={() => setDragFrom(i)}
                  onDragOver={(e) => {
                    if (editMode && dragFrom !== null && group.some(({ index }) => index === dragFrom)) {
                      e.preventDefault();
                      setDragOver(i);
                    }
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    if (dragFrom !== null && group.some(({ index }) => index === dragFrom)) moveItem('projects', dragFrom, i);
                    setDragFrom(null);
                    setDragOver(null);
                  }}
                  onDragEnd={() => {
                    setDragFrom(null);
                    setDragOver(null);
                  }}
                  className={`flex flex-col gap-2 rounded-lg ${p.prominence === 'minor' ? 'self-start' : ''} ${editMode ? 'cursor-grab' : ''} ${dragOver === i && dragFrom !== i ? 'ring-2 ring-signal' : ''} ${dragFrom === i ? 'opacity-50' : ''}`}
                >
                  {editMode ? (
                    <div className="flex items-center gap-2 font-mono text-xs text-signal">
                      <span>⠿ arrastra para reordenar</span>
                      <button
                        type="button"
                        disabled={position === 0}
                        onClick={() => moveItem('projects', i, group[position - 1].index)}
                        aria-label={`Mover ${p.title} hacia arriba`}
                        className="rounded border border-signal/40 px-2 py-0.5 disabled:opacity-40"
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        disabled={position === group.length - 1}
                        onClick={() => moveItem('projects', i, group[position + 1].index)}
                        aria-label={`Mover ${p.title} hacia abajo`}
                        className="rounded border border-signal/40 px-2 py-0.5 disabled:opacity-40"
                      >
                        ↓
                      </button>
                    </div>
                  ) : null}
                  <ProjectCard project={p} />
                  <RemoveButton path="projects" index={i} label="Eliminar proyecto" />
                </div>
              ))}
              </div>
            </div>
          ) : null)}
        </div>
        <div className="mt-4">
          <AddButton path="projects" item={newProject()} label="proyecto" />
        </div>
      </section>
      {editMode ? <SkillsSection /> : null}
    </main>
  );
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

interface Publication {
  publishDraft: () => Promise<void>;
  publishing: boolean;
  disabled: boolean;
  msg: string;
  url: string | null;
}

function SiteHeader({ publication }: { publication: Publication }) {
  const { t } = useLang();
  const { theme, setTheme } = useTheme();
  const { editMode } = useContent();
  const { isAdmin } = useAdmin();
  const canPublish = isAdmin && import.meta.env.VITE_DATASET !== 'sample';
  const nav = [
    { id: 'profile', label: 'navProfile' },
    { id: 'experience', label: 'navExperience' },
    { id: 'projects', label: 'navProjects' },
    { id: 'skills', label: 'navSkills' },
  ] as const;
  return (
    <header className="sticky top-0 z-10 border-b border-ink-700 bg-ink-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-5 gap-y-3 px-4 py-3 sm:flex-nowrap sm:px-6">
        <Link to="/" className="shrink-0 font-mono text-sm text-slate-200">
          <span className="text-accent">~/</span>portfolio<span className="animate-pulse text-signal">_</span>
          <span className="ml-1 text-xs text-slate-400">v{version.replace(/\.0$/, '')}</span>
        </Link>
        <nav aria-label={t.navigation} className="order-3 flex w-full min-w-0 gap-4 overflow-x-auto font-mono text-xs sm:order-none sm:w-auto sm:flex-1 sm:gap-3 sm:text-sm">
          {nav.filter(({ id }) => id !== 'skills' || editMode).map(({ id, label }) => (
            <Link
              key={id}
              to={{ pathname: '/', hash: `#${id}` }}
              className="shrink-0 rounded px-1 py-1 text-slate-400 transition hover:text-signal"
            >
              <span className="text-signal">/</span>{t[label]}
            </Link>
          ))}
          <Link to="/admin" className="shrink-0 rounded px-1 py-1 text-slate-400 transition hover:text-signal">
            <span className="text-signal">/</span>{t.navAdmin}
          </Link>
        </nav>
        <div className="ml-auto flex shrink-0 items-center">
          <AiToggle />
          {canPublish ? (
            <button type="button" className="mr-3 rounded border border-signal px-2.5 py-1 font-mono text-sm text-signal disabled:opacity-40" onClick={publication.publishDraft} disabled={publication.disabled} title={publication.publishing ? 'Creando PR…' : 'Publicar cambios'} aria-label={publication.publishing ? 'Creando PR…' : 'Publicar cambios'}>
              ↑
            </button>
          ) : null}
          <EditToggle />
          <label className="mr-3 flex items-center gap-1 font-mono text-xs text-slate-400">
            <span className="sr-only">{t.theme}</span>
            <select
              aria-label={t.theme}
              value={theme}
              onChange={(event) => {
                if (isTheme(event.target.value)) setTheme(event.target.value);
              }}
              className="max-w-28 rounded-md border border-ink-700 bg-ink-900 px-1 py-1 text-slate-200"
            >
              <option value="clasic">Clasic</option>
              <option value="dark">{t.themeDark}</option>
              <option value="midnight">Medianoche</option>
              <option value="light">Light</option>
            </select>
          </label>
          <LanguageToggle />
        </div>
      </div>
      {canPublish && (publication.publishing || publication.msg || publication.url) ? (
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-3 px-4 pb-3 font-mono text-xs sm:px-6">
          {publication.publishing || publication.msg ? <span role="status" className="text-amber-400">{publication.publishing ? 'Creando PR…' : publication.msg}</span> : null}
          {publication.url ? <a href={publication.url} target="_blank" rel="noopener noreferrer" className="text-signal underline">Revisar PR</a> : null}
        </div>
      ) : null}
    </header>
  );
}

function AppContent() {
  const { content, publish } = useContent();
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
  const publication = { publishDraft, publishing, disabled: publishing || published?.content === content, msg, url: published?.url ?? null };

  return (
    <>
      <ScrollToTop />
      <SiteHeader publication={publication} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
        <Route path="/admin" element={<AdminLogin />} />
      </Routes>
      <EditToolbar publication={publication} />
      <AiAssistant />
    </>
  );
}

export default function App() {
  return (
    <LangProvider>
      <ThemeProvider>
      <AdminProvider>
      <DataProvider>
      <AppContent />
      </DataProvider>
      </AdminProvider>
      </ThemeProvider>
    </LangProvider>
  );
}
