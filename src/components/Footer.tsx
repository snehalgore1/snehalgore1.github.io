import { profile } from '../data/portfolio';
import { CopyEmail } from './ContactLinks';

export function Footer() {
  return (
    <>
      {/* Contact */}
      <footer id="contact" className="scroll-mt-20 border-t border-butter/40 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 text-center sm:px-8">
          <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-gold">Contact</p>
          <h2 className="font-serif text-[2rem] font-semibold leading-[1.08] text-espresso sm:text-5xl">
            Let's build something
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-cocoa">
            I'm graduating in December 2026 and looking for new-grad software, ML and forward-deployed engineering roles starting January 2027, anywhere in the US. The fastest way to reach me is email.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-full bg-espresso px-6 py-3 text-sm font-semibold text-ivory shadow-[var(--shadow-sm)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[var(--shadow-md)] hover:brightness-110"
            >
              {profile.email}
            </a>
            <CopyEmail className="rounded-full border border-espresso/15 px-6 py-3 text-sm font-semibold text-espresso transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-gold" />
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-espresso/15 px-6 py-3 text-sm font-semibold text-espresso transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-gold"
            >
              LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-espresso/15 px-6 py-3 text-sm font-semibold text-espresso transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-gold"
            >
              GitHub
            </a>
          </div>

          <p className="mt-12 font-mono text-xs text-cocoa/60">
            © {new Date().getFullYear()} {profile.name}.{' '}
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event('open-terminal'))}
              aria-label="Open the hidden terminal"
              title="psst… try me (or press the ` key)"
              className="ml-1 rounded px-1 text-gold transition-colors hover:bg-espresso hover:text-ivory"
            >
              &gt;<span className="cursor-blink">_</span>
            </button>
          </p>
        </div>
      </footer>
    </>
  );
}
