import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Experience from './components/Experience';
import Contact from './components/Contact';
import ADFlowchart from './components/ADFlowchart';
import { ThemeProvider } from './components/ThemeContext';
import { DataProvider } from './contexts/DataContext';

const App: React.FC = () => {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handlePopState = () => setCurrentPath(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleLaunchApp = (url: string) => {
    window.history.pushState({}, '', url);
    setCurrentPath(url);
    window.scrollTo(0, 0);
  };

  const isADApp = currentPath === '/ad-flowchart';

  return (
    <DataProvider>
      <ThemeProvider>
        {isADApp ? (
          <ADFlowchart />
        ) : (
          <div className="bg-ink-bg min-h-screen text-ink-text font-sans">
            <Navbar />
            <main>
              <Hero />
              <About />
              <Projects onLaunchApp={handleLaunchApp} />
              <Certifications />
              <Experience />
              <Contact />
            </main>
          </div>
        )}
      </ThemeProvider>
    </DataProvider>
  );
};

export default App;
