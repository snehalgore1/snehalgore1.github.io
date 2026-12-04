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
import { WritingPage } from './components/WritingPage';
import { Writing } from './components/Writing';
import { MiniTerminal } from './components/MiniTerminal';
import { postById, workById } from './data/portfolio';
import { trackPage } from './lib/analytics';

const HOME_TITLE = 'Snehal Gore · Software Engineer, AI & ML';

// Tiny hash router: "#/work/<id>" opens a project page, "#/writing/<id>" a post;
// any other hash is a homepage section.
type Route = { kind: 'work' | 'writing'; id: string } | null;
const routeFromHash = (): Route => {
  const m = /^#\/(work|writing)\/(.+)$/.exec(window.location.hash);
  return m ? { kind: m[1] as 'work' | 'writing', id: m[2] } : null;
};

export default function App() {
  const [route, setRoute] = useState<Route>(routeFromHash);
  const [terminalOpen, setTerminalOpen] = useState(false);

  useEffect(() => {
    const onHash = () => {
      const next = routeFromHash();
      setRoute(next);
      if (next) {
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else {
        // Coming back from a project page or post: wait for the homepage to render, then jump to the section.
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

  // Each project page and post gets its own tab title, and each route is counted once.
  const routeKey = route ? `/${route.kind}/${route.id}` : '/';
  useEffect(() => {
    const page = !route ? undefined : route.kind === 'work' ? workById(route.id) : postById(route.id);
    document.title = page ? `${page.title} · Snehal Gore` : HOME_TITLE;
    trackPage(page ? routeKey : '/', document.title);
    // routeKey captures everything about the route that matters here.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [routeKey]);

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
      <Navbar dusk={!!route} />
      <main id="main">
        {route?.kind === 'work' ? (
          <WorkPage key={route.id} id={route.id} />
        ) : route?.kind === 'writing' ? (
          <WritingPage key={route.id} id={route.id} />
        ) : (
          <>
            <Hero />
            <SelectedWork />
            <Experience />
            <MoreProjects />
            <Writing />
            <About />
          </>
        )}
        <Footer />
      </main>

      {terminalOpen && <MiniTerminal onClose={() => setTerminalOpen(false)} />}
    </MotionConfig>
  );
}
