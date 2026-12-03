import { moreWork } from '../data/portfolio';
import { workHref } from './SelectedWork';

// Everything that isn't in Selected work, as a scannable list. Each row opens its own page.
export function MoreProjects() {
  return (
    <section id="projects" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-gold">More work</p>
        <h2 className="font-serif text-[2rem] font-semibold leading-[1.08] text-espresso sm:text-5xl">Projects & research</h2>

        <ul className="mt-10 border-t border-butter/50">
          {moreWork.map((p) => (
            <li key={p.id} className="border-b border-butter/50">
              <div className="group grid items-baseline gap-x-8 gap-y-1 py-5 md:grid-cols-[1fr_auto]">
                <div>
                  <a href={workHref(p.id)} className="font-serif text-xl font-semibold text-espresso decoration-butter-deep decoration-2 underline-offset-4 group-hover:underline">
                    {p.title}
                  </a>
                  <p className="mt-1 text-[0.95rem] text-cocoa">{p.tagline}</p>
                </div>
                <div className="flex items-center gap-4 md:justify-end">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-cocoa/60">
                    {p.org ? p.org.split(' · ')[0] : p.category}
                  </span>
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noreferrer" className="text-sm font-semibold text-gold hover:underline" aria-label={`${p.title} on GitHub`}>
                      GitHub ↗
                    </a>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
