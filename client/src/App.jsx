import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ProjectDetail from './components/ProjectDetail';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

function parseProjectRoute(pathname) {
  const match = pathname.match(/^\/projects\/([^/]+)\/?$/);
  return match ? decodeURIComponent(match[1]) : null;
}

export default function App() {
  const [selectedProjectId, setSelectedProjectId] = useState(() =>
    parseProjectRoute(window.location.pathname)
  );

  useEffect(() => {
    const onPopState = () => {
      setSelectedProjectId(parseProjectRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateToSection = useCallback((sectionId = 'hero') => {
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', `/#${sectionId}`);
    }
    setSelectedProjectId(null);

    requestAnimationFrame(() => {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 40);
    });
  }, []);

  const openProjectDetail = useCallback((projectId) => {
    const targetPath = `/projects/${encodeURIComponent(projectId)}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setSelectedProjectId(projectId);
  }, []);

  return (
    <div className="app-shell">
      <div className="ambient-backdrop" aria-hidden="true" />
      <div className="ambient-grid" aria-hidden="true" />
      <Navbar
        isDetailView={Boolean(selectedProjectId)}
        onNavigateSection={navigateToSection}
      />
      <main>
        {selectedProjectId ? (
          <ProjectDetail
            projectId={selectedProjectId}
            onBack={() => navigateToSection('projects')}
            onNavigateContact={() => navigateToSection('contact')}
          />
        ) : (
          <>
            <Hero />
            <About />
            <Skills />
            <Projects onOpenProject={openProjectDetail} />
            <Experience />
            <Education />
            <Contact />
          </>
        )}
      </main>
      <Footer onNavigateSection={navigateToSection} />
    </div>
  );
}
