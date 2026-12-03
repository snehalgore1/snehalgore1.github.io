import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SelectedWork } from './components/SelectedWork';
import { Experience } from './components/Experience';
import { MoreProjects } from './components/MoreProjects';
import { About } from './components/About';
import { Footer } from './components/Footer';
import { WorkPage } from './components/WorkPage';
import { MiniTerminal } from './components/MiniTerminal';
import { workById } from './data/portfolio';
import { trackPage } from './lib/analytics';

const HOME_TITLE = 'Snehal Gore · Software Engineer, AI & ML';

// Tiny hash router: "#/work/<id>" opens a project page; any other hash is a homepage section.
const WORK_PREFIX = '#/work/';
const routeFromHash = () =>
  window.location.hash.startsWith(WORK_PREFIX) ? window.location.hash.slice(WORK_PREFIX.length) : null;

export default function App() {
  const [workId, setWorkId] = useState<string | null>(routeFromHash);
  const [terminalOpen, setTerminalOpen] = useState(false);

  useEffect(() => {
    const onHash = () => {
      const id = routeFromHash();
      setWorkId(id);
      if (id) {
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else {
        // Coming back from a project page: wait for the homepage to render, then jump to the section.
        const target = window.location.hash.slice(1);
        requestAnimationFrame(() => {
          const el = target ? document.getElementById(target) : null;
          if (el) el.scrollIntoView({ behavior: 'instant' });
        });
      }
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Each project page gets its own tab title, and each route is counted once.
  useEffect(() => {
    const work = workId ? workById(workId) : undefined;
    document.title = work ? `${work.title} · Snehal Gore` : HOME_TITLE;
    trackPage(work ? `/work/${work.id}` : '/', document.title);
  }, [workId]);

  // Lock background scroll while the terminal overlay is open.
  useEffect(() => {
    document.body.style.overflow = terminalOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [terminalOpen]);

  // Backtick opens the hidden terminal; the footer's ">_" button fires the same event.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement;
      if (e.key === '`' && !typing) {
        e.preventDefault();
        setTerminalOpen((v) => !v);
      }
    };
    const onOpen = () => setTerminalOpen(true);
    document.addEventListener('keydown', onKey);
    window.addEventListener('open-terminal', onOpen);
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('open-terminal', onOpen);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only skip-link">Skip to main content</a>
      <Navbar dusk={!!workId} />
      <main id="main">
        {workId ? (
          <WorkPage key={workId} id={workId} />
        ) : (
          <>
            <Hero />
            <SelectedWork />
            <Experience />
            <MoreProjects />
            <About />
          </>
        )}
        <Footer />
      </main>

      {terminalOpen && <MiniTerminal onClose={() => setTerminalOpen(false)} />}
    </MotionConfig>
  );
}
