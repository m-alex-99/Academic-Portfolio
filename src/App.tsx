import { useState } from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import LanguageToggle from './components/LanguageToggle';
import ProjectCard from './components/ProjectCard';
import ProjectDetail from './components/ProjectDetail';
import ResumeSection from './components/ResumeSection';
import SectionTitle from './components/SectionTitle';
import SkillsSection from './components/SkillsSection';
import AiAssistant, { AiToggle } from './components/AiAssistant';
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
      <section>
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
              {editMode ? <span className="font-mono text-xs text-signal">⠿ arrastra para reordenar</span> : null}
              <ProjectCard project={p} />
              <RemoveButton path="projects" index={i} label="Eliminar proyecto" />
            </div>
          ))}
        </div>
        <div className="mt-4">
          <AddButton path="projects" item={newProject()} label="proyecto" />
        </div>
      </section>
      <SkillsSection />
    </main>
  );
}

export default function App() {
  return (
    <LangProvider>
      <DataProvider>
      <header className="sticky top-0 z-10 border-b border-ink-700 bg-ink-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3">
          <Link to="/" className="font-mono text-sm text-slate-200">
            <span className="text-signal">~/</span>portfolio<span className="animate-pulse text-signal">_</span>
          </Link>
          <div className="flex items-center">
            <AiToggle />
            <EditToggle />
            <LanguageToggle />
          </div>
        </div>
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
      </Routes>
      <EditToolbar />
      <AiAssistant />
      </DataProvider>
    </LangProvider>
  );
}
