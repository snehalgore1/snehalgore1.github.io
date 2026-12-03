import { selectedWork, hiringPointers, type Project } from '../data/portfolio';

export const workHref = (id: string) => `#/work/${id}`;

function WorkCard({ p }: { p: Project }) {
  return (
    <a
      href={workHref(p.id)}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-espresso p-7 text-ivory shadow-[var(--shadow-md)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lg)] sm:p-8"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-butter/15 blur-3xl transition-opacity duration-500 group-hover:opacity-80" />
      <p className="relative font-mono text-[11px] uppercase tracking-[0.18em] text-butter">
        {p.org ?? 'Personal project'} · {p.category}
      </p>
      <h3 className="relative mt-4 font-serif text-2xl font-semibold leading-tight text-ivory sm:text-[1.75rem]">
        {p.title}
      </h3>
      <p className="relative mt-3 text-[0.95rem] leading-relaxed text-cream/80">{p.tagline}</p>
      <ul className="relative mt-6 flex flex-wrap gap-2">
        {p.outcomes.slice(0, 2).map((o) => (
          <li key={o} className="rounded-md bg-white/10 px-2.5 py-1 font-mono text-[11px] text-cream">
            {o}
          </li>
        ))}
      </ul>
      <span className="relative mt-auto inline-flex items-center gap-1.5 pt-7 text-sm font-semibold text-butter">
        Read the story
        <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
      </span>
    </a>
  );
}

export function SelectedWork() {
  return (
    <section id="work" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-gold">Selected work</p>
        <h2 className="font-serif text-[2rem] font-semibold leading-[1.08] text-espresso sm:text-5xl">
          Four things I'm proud of
        </h2>
        <p className="mt-3 max-w-2xl text-cocoa">
          Two systems I shipped to production, and two I built from scratch to understand what's underneath.
        </p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {hiringPointers.map((h) => (
            <p key={h.role} className="rounded-2xl border border-butter/60 bg-cream/50 px-5 py-4 text-[0.95rem] leading-relaxed text-cocoa">
              <span className="font-semibold text-espresso">Hiring for {h.role}?</span> Start with{' '}
              {h.links.map((l, i) => (
                <span key={l.href}>
                  <a href={l.href} className="font-semibold text-espresso underline decoration-butter-deep decoration-2 underline-offset-4 hover:text-gold">
                    {l.label}
                  </a>
                  {i < h.links.length - 2 ? ', ' : i === h.links.length - 2 ? ' and ' : '.'}
                </span>
              ))}
            </p>
          ))}
        </div>
        <ul className="mt-8 grid gap-5 md:grid-cols-2">
          {selectedWork.map((p) => (
            <li key={p.id}>
              <WorkCard p={p} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
