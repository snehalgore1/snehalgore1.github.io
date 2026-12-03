import { profile, photos, heroProof } from '../data/portfolio';
import { ContactRow } from './ContactLinks';

// First screen: who, the one-line pitch, three proof points, and how to reach her.
export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="relative overflow-hidden bg-cream/50 px-5 pb-16 pt-28 sm:px-8 sm:pt-36 lg:pb-24">
      <div aria-hidden="true" className="pointer-events-none absolute -top-32 right-0 h-[560px] w-[560px] rounded-full bg-butter/25 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.5fr_1fr]">
        <div>
          {profile.openToWork && (
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-sage/30 bg-sage/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-sage">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-sage" />
              </span>
              New grad · Available Jan 2027
            </p>
          )}

          <h1 id="hero-heading" className="font-serif text-[3.25rem] font-semibold leading-[0.98] tracking-[-0.03em] text-espresso sm:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-2 font-serif text-xl italic text-gold sm:text-2xl">{profile.role}</p>

          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-espresso/90 sm:text-[1.35rem]">
            {profile.positioning}
          </p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-cocoa">{profile.newGradLine}</p>

          <ul className="mt-9 grid max-w-2xl grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-6">
            {heroProof.map((s) => (
              <li key={s.label} className="border-l-2 border-butter-deep pl-4">
                <p className="font-serif text-3xl font-semibold tracking-tight text-espresso">{s.value}</p>
                <p className="mt-1 text-sm leading-snug text-cocoa">{s.label}</p>
              </li>
            ))}
          </ul>

          <ContactRow start className="mt-10" />
        </div>

        <figure className="hidden justify-end lg:flex">
          <img
            src={photos.portrait}
            alt="Snehal Gore on a riverside trail"
            width={960}
            height={1280}
            fetchPriority="high"
            className="h-auto w-80 rotate-[1.5deg] rounded-[2rem] shadow-[var(--shadow-lg)] ring-4 ring-butter/50"
          />
        </figure>
      </div>
    </section>
  );
}
