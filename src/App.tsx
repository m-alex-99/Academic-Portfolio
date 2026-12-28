import { Link, Route, Routes } from 'react-router-dom';
import LanguageToggle from './components/LanguageToggle';
import ProjectCard from './components/ProjectCard';
import ProjectDetail from './components/ProjectDetail';
import ResumeSection from './components/ResumeSection';
import SectionTitle from './components/SectionTitle';
import SkillsSection from './components/SkillsSection';
import { projects } from './data/projects';
import { LangProvider, useLang } from './i18n';

function Home() {
  const { t } = useLang();
  return (
    <main className="mx-auto max-w-5xl space-y-14 px-6 pb-20">
      <ResumeSection />
      <section>
        <SectionTitle>{t.projects}</SectionTitle>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>
      <SkillsSection />
    </main>
  );
}

export default function App() {
  return (
    <LangProvider>
      <header className="sticky top-0 z-10 border-b border-ink-700 bg-ink-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3">
          <Link to="/" className="font-mono text-sm text-slate-200">
            <span className="text-signal">~/</span>portfolio<span className="animate-pulse text-signal">_</span>
          </Link>
          <LanguageToggle />
        </div>
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
      </Routes>
    </LangProvider>
  );
}
