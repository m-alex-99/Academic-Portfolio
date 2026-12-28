import { Route, Routes } from 'react-router-dom';
import LanguageToggle from './components/LanguageToggle';
import ProjectCard from './components/ProjectCard';
import ProjectDetail from './components/ProjectDetail';
import ResumeSection from './components/ResumeSection';
import { projects } from './data/projects';
import { LangProvider, useLang } from './i18n';

function Home() {
  const { t } = useLang();
  return (
    <main className="mx-auto max-w-5xl space-y-12 p-8">
      <ResumeSection />
      <section>
        <h2 className="mb-4 text-2xl font-bold">{t.projects}</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>
    </main>
  );
}

export default function App() {
  return (
    <LangProvider>
      <div className="flex justify-end p-4">
        <LanguageToggle />
      </div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
      </Routes>
    </LangProvider>
  );
}
