import { allWork, selectedWorkIds, workById, type ProjectMedia } from '../data/portfolio';
import { highlight } from '../lib/highlight';
import { workHref } from './SelectedWork';
import { workCharts } from './WorkCharts';

const label = 'font-mono text-[11px] uppercase tracking-[0.18em] text-gold';

function Media({ m }: { m: ProjectMedia }) {
  return (
    <figure className="rounded-3xl border border-butter/60 bg-cream/40 p-3 sm:p-4">
      {/* Opens full size in a new tab, so a detailed diagram stays readable on a phone. */}
      <a href={m.src} target="_blank" rel="noreferrer" className="block overflow-hidden rounded-2xl bg-ivory" aria-label={`Open full size: ${m.caption}`}>
        <img src={m.src} alt={m.alt} width={m.width} height={m.height} loading="lazy" className="h-auto w-full" />
      </a>
      <figcaption className="px-2 pb-1 pt-3 text-sm leading-relaxed text-cocoa">
        {m.caption} <span className="whitespace-nowrap text-cocoa/60">(open full size ↗)</span>
      </figcaption>
    </figure>
  );
}

// One page per piece of work, at #/work/<id>. The full story lives here so the homepage stays short.
export function WorkPage({ id }: { id: string }) {
  const p = workById(id);

  if (!p) {
    return (
      <section className="mx-auto max-w-3xl px-5 pb-24 pt-36 sm:px-8">
        <h1 className="font-serif text-4xl font-semibold">That project wandered off.</h1>
        <a href="#work" className="mt-6 inline-block font-semibold text-gold">← Back to all work</a>
      </section>
    );
  }

  // "Next" cycles through the selected work first, then everything else.
  const order = [...selectedWorkIds, ...allWork.map((w) => w.id).filter((w) => !selectedWorkIds.includes(w))];
  const next = workById(order[(order.indexOf(p.id) + 1) % order.length])!;
  const Chart = workCharts[p.id];

  return (
    <article className="pb-24">
      <header className="bg-espresso px-5 pb-14 pt-28 text-ivory sm:px-8 sm:pb-20 sm:pt-36">
        <div className="mx-auto max-w-3xl">
          <a href="#work" className="text-sm font-semibold text-butter hover:underline">← All work</a>
          <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-butter">
            {p.org ?? 'Personal project'} · {p.category}
          </p>
          <h1 className="mt-3 font-serif text-[2.4rem] font-semibold leading-[1.05] text-ivory sm:text-6xl">{p.title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-cream/85 sm:text-xl">{p.tagline}</p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {p.outcomes.map((o) => (
              <li key={o} className="rounded-md bg-butter px-3 py-1.5 font-mono text-xs font-medium text-espresso">
                {o}
              </li>
            ))}
          </ul>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        {Chart && (
          <section className="mt-12">
            <Chart />
          </section>
        )}
        {p.media?.filter((m) => m.placement === 'top').map((m) => (
          <section key={m.src} className="mt-12">
            <Media m={m} />
          </section>
        ))}

        <section className="mt-14">
          <h2 className={label}>What it is</h2>
          <p className="mt-3 text-lg leading-relaxed text-espresso/90">{p.whatItIs}</p>
        </section>

        <section className="mt-12">
          <h2 className={label}>Why it was hard</h2>
          <p className="mt-3 text-lg leading-relaxed text-espresso/90">{p.whyItMatters}</p>
        </section>

        <section className="mt-12">
          <h2 className={label}>{p.org ? 'What I did' : 'What I built'}</h2>
          <ol className="mt-4 space-y-4">
            {p.whatIBuilt.map((b, i) => (
              <li key={i} className="grid grid-cols-[2rem_1fr] gap-2 leading-relaxed text-cocoa">
                <span className="font-mono text-sm text-gold">{String(i + 1).padStart(2, '0')}</span>
                <span>{highlight(b)}</span>
              </li>
            ))}
          </ol>
        </section>

        {p.media?.filter((m) => m.placement === 'end').map((m) => (
          <section key={m.src} className="mt-12">
            <Media m={m} />
          </section>
        ))}

        {p.reflection && (
          <section className="mt-12 border-l-4 border-butter-deep pl-5">
            <h2 className={label}>Looking back</h2>
            <p className="mt-3 text-lg leading-relaxed text-espresso/90">{p.reflection}</p>
          </section>
        )}

        <section className="mt-12">
          <h2 className={label}>Built with</h2>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {p.tech.map((t) => (
              <li key={t} className="rounded-md bg-cream/70 px-2.5 py-1 font-mono text-[11px] text-cocoa ring-1 ring-butter/40">
                {t}
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-12 flex flex-wrap items-center gap-3">
          {p.github ? (
            <a
              href={p.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-espresso px-6 py-3 text-sm font-semibold text-ivory shadow-[var(--shadow-sm)] transition-all hover:-translate-y-0.5 hover:brightness-110"
            >
              View the code on GitHub ↗
            </a>
          ) : (
            <p className="text-sm italic text-cocoa/80">This was built at {p.org?.split(' · ')[0]}, so the code is private. Happy to walk through it in an interview.</p>
          )}
        </div>

        <a
          href={workHref(next.id)}
          className="group mt-16 block rounded-3xl border border-butter/60 bg-cream/50 p-7 transition-all hover:-translate-y-0.5 hover:border-gold hover:shadow-[var(--shadow-md)]"
        >
          <p className={label}>Next</p>
          <p className="mt-2 font-serif text-2xl font-semibold text-espresso">
            {next.title} <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>
          </p>
          <p className="mt-1 text-sm text-cocoa">{next.tagline}</p>
        </a>
      </div>
    </article>
  );
}
