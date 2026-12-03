import { profile, photos, recognition } from '../data/portfolio';

// Who she is, the practical facts a recruiter needs, and awards/research, in one section.
export function About() {
  return (
    <section id="about" className="scroll-mt-20 bg-cream/40 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-gold">About</p>
        <h2 className="font-serif text-[2rem] font-semibold leading-[1.08] text-espresso sm:text-5xl">A bit about me</h2>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
          <figure>
            <img
              src={photos.trail}
              alt="Snehal on a stone trail beside a river and pine forest"
              width={1280}
              height={960}
              loading="lazy"
              className="h-auto w-full rounded-3xl shadow-[var(--shadow-md)] ring-1 ring-butter/50"
            />
          </figure>

          <div>
            {profile.aboutParagraphs.map((para) => (
              <p key={para.slice(0, 20)} className="mb-4 text-lg leading-relaxed text-espresso/90">{para}</p>
            ))}

            <dl className="mt-6 divide-y divide-butter/50 border-y border-butter/50">
              {profile.aboutFacts.map((f) => (
                <div key={f.label} className="grid grid-cols-[7rem_1fr] gap-3 py-2.5 text-sm sm:grid-cols-[8.5rem_1fr] sm:gap-4">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-gold">{f.label}</dt>
                  <dd className="text-espresso">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <h3 className="mt-16 font-mono text-xs uppercase tracking-[0.2em] text-gold">Awards & research</h3>
        <ul className="mt-4 divide-y divide-butter/50 border-y border-butter/50">
          {recognition.map((r) => (
            <li key={r.title} className="grid gap-x-6 gap-y-0.5 py-4 sm:grid-cols-[6rem_1fr_auto] sm:items-baseline">
              <span className="font-mono text-xs text-cocoa/70">{r.date}</span>
              <div>
                {r.href ? (
                  <a href={r.href} target="_blank" rel="noreferrer" className="font-semibold text-espresso hover:underline">
                    {r.title} <span className="text-gold">↗</span>
                  </a>
                ) : (
                  <span className="font-semibold text-espresso">{r.title}</span>
                )}
                <p className="text-sm text-cocoa">{r.detail}</p>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-sage">{r.kind}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
