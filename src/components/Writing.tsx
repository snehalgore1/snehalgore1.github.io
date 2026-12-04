import { visiblePosts } from '../data/portfolio';
import { postBody } from '../content/writing';
import { postHref, readMinutes } from './WritingPage';

// Homepage list of posts. Renders nothing until there's a post to show.
export function Writing() {
  if (!visiblePosts.length) return null;
  return (
    <section id="writing" className="scroll-mt-20 border-t border-butter/40 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-gold">Writing</p>
        <h2 className="font-serif text-[2rem] font-semibold leading-[1.08] text-espresso sm:text-5xl">Notes from the work</h2>

        <ul className="mt-10 border-t border-butter/50">
          {visiblePosts.map((p) => {
            const c = postBody(p.id)!;
            return (
              <li key={p.id} className="border-b border-butter/50">
                <a href={postHref(p.id)} className="group grid items-baseline gap-x-8 gap-y-1 py-6 md:grid-cols-[1fr_auto]">
                  <div>
                    <span className="font-serif text-xl font-semibold text-espresso decoration-butter-deep decoration-2 underline-offset-4 group-hover:underline">
                      {p.title}
                    </span>
                    <p className="mt-1.5 max-w-3xl text-[0.95rem] leading-relaxed text-cocoa">{p.summary}</p>
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-cocoa/60">
                    {c.draft && <span className="mr-2 rounded bg-butter px-1.5 py-0.5 text-espresso">Draft</span>}
                    {p.date} · {readMinutes(c.body)} min
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
