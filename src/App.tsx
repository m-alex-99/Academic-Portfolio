import { useEffect, useState } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import LanguageToggle from './components/LanguageToggle';
import ProjectCard from './components/ProjectCard';
import ProjectDetail from './components/ProjectDetail';
import ResumeSection from './components/ResumeSection';
import SectionTitle from './components/SectionTitle';
import SkillsSection from './components/SkillsSection';
import AiAssistant, { AiToggle } from './components/AiAssistant';
import { AdminLogin, AdminProvider } from './admin';
import EditToolbar, { EditToggle } from './components/EditToolbar';
import { AddButton, RemoveButton } from './components/Editable';
import type { Project } from './data/projects';
import { DataProvider, useContent } from './data/store';
import { LangProvider, useLang } from './i18n';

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
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {content.projects.map((p, i) => (
            <div
              key={p.slug}
              draggable={editMode}
              onDragStart={() => setDragFrom(i)}
              onDragOver={(e) => {
                if (editMode && dragFrom !== null) {
                  e.preventDefault();
                  setDragOver(i);
                }
              }}
              onDrop={(e) => {
                e.preventDefault();
                if (dragFrom !== null) moveItem('projects', dragFrom, i);
                setDragFrom(null);
                setDragOver(null);
              }}
              onDragEnd={() => {
                setDragFrom(null);
                setDragOver(null);
              }}
              className={`flex flex-col gap-2 rounded-lg ${editMode ? 'cursor-grab' : ''} ${dragOver === i && dragFrom !== i ? 'ring-2 ring-signal' : ''} ${dragFrom === i ? 'opacity-50' : ''}`}
            >
              {editMode ? (
                <div className="flex items-center gap-2 font-mono text-xs text-signal">
                  <span>⠿ arrastra para reordenar</span>
                  <button
                    type="button"
                    disabled={i === 0}
                    onClick={() => moveItem('projects', i, i - 1)}
                    aria-label={`Mover ${p.title} hacia arriba`}
                    className="rounded border border-signal/40 px-2 py-0.5 disabled:opacity-40"
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    disabled={i === content.projects.length - 1}
                    onClick={() => moveItem('projects', i, i + 1)}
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

function SiteHeader() {
  const { t } = useLang();
  const { editMode } = useContent();
  const nav = [
    { id: 'profile', label: 'navProfile' },
    { id: 'experience', label: 'navExperience' },
    { id: 'education', label: 'navEducation' },
    { id: 'projects', label: 'navProjects' },
    { id: 'skills', label: 'navSkills' },
  ] as const;
  return (
    <header className="sticky top-0 z-10 border-b border-ink-700 bg-ink-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center justify-between">
          <Link to="/" className="font-mono text-sm text-slate-200">
            <span className="text-signal">~/</span>portfolio<span className="animate-pulse text-signal">_</span>
          </Link>
          <div className="flex items-center">
            <AiToggle />
            <EditToggle />
            <LanguageToggle />
          </div>
        </div>
        <nav aria-label={t.navigation} className="flex min-w-0 gap-4 overflow-x-auto font-mono text-xs sm:order-2 sm:ml-auto sm:gap-3 sm:text-sm">
          {nav.filter(({ id }) => id !== 'skills' || editMode).map(({ id, label }) => (
            <Link
              key={id}
              to={{ pathname: '/', hash: `#${id}` }}
              className="shrink-0 rounded px-1 py-1 text-slate-400 transition hover:text-signal focus-visible:outline focus-visible:outline-1 focus-visible:outline-signal"
            >
              <span className="text-signal">/</span>{t[label]}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default function App() {
  return (
    <LangProvider>
      <AdminProvider>
      <DataProvider>
      <ScrollToTop />
      <SiteHeader />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
        <Route path="/admin" element={<AdminLogin />} />
      </Routes>
      <EditToolbar />
      <AiAssistant />
      </DataProvider>
      </AdminProvider>
    </LangProvider>
  );
}
