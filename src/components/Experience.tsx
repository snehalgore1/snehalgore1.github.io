import { experience, education, profile } from '../data/portfolio';
import { highlight } from '../lib/highlight';

// Condensed on purpose: the one-line summary plus the two strongest bullets per role.
// Everything else is in the résumé, one click away.
export function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 bg-cream/40 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-gold">Experience</p>
            <h2 className="font-serif text-[2rem] font-semibold leading-[1.08] text-espresso sm:text-5xl">Where I've worked</h2>
          </div>
          <a href={profile.resumeFile} target="_blank" rel="noreferrer" className="text-sm font-semibold text-gold hover:underline">
            Full details in my résumé ↗
          </a>
        </div>

        <ol className="mt-12 divide-y divide-butter/50 border-y border-butter/50">
          {experience.map((job) => {
            const bullets = (job.keyBullets ?? [0, 1]).map((i) => job.bullets[i]).filter(Boolean);
            return (
              <li key={job.company} className="grid gap-4 py-9 md:grid-cols-[14rem_1fr] md:gap-10">
                <div>
                  <p className="font-mono text-xs font-semibold text-gold">{job.period}</p>
                  <h3 className="mt-1.5 font-serif text-2xl font-semibold text-espresso">{job.company}</h3>
                  <p className="mt-0.5 text-sm text-cocoa">{job.role}</p>
                  <p className="text-sm text-cocoa/70">{job.location}</p>
                </div>
                <div>
                  {job.summary && <p className="font-serif text-lg italic leading-snug text-espresso">{job.summary}</p>}
                  <ul className="mt-4 space-y-2.5">
                    {bullets.map((b) => (
                      <li key={b} className="flex gap-3 text-[0.95rem] leading-relaxed text-cocoa">
                        <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-butter-deep" />
                        <span>{highlight(b)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {education.map((e) => (
            <div key={e.school}>
              <p className="font-mono text-xs font-semibold text-sage">{e.period}</p>
              <h3 className="mt-1 font-serif text-lg font-semibold text-espresso">{e.school}</h3>
              <p className="text-sm text-cocoa">{e.degree}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
