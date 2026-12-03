import { profile } from '../data/portfolio';

// Privacy-friendly page counts via GoatCounter (no cookies, no banner needed).
// Loads only when profile.goatcounterCode is set. Project pages are hash routes,
// so each route is counted explicitly as a path like /work/aisnap.

type GC = { count?: (o: { path: string; title?: string }) => void; no_onload?: boolean };
declare global { interface Window { goatcounter?: GC } }

let loaded: Promise<void> | null = null;

function load(): Promise<void> | null {
  if (!profile.goatcounterCode || typeof window === 'undefined') return null;
  if (loaded) return loaded;
  window.goatcounter = { no_onload: true };
  loaded = new Promise((resolve) => {
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://gc.zgo.at/count.js';
    s.dataset.goatcounter = `https://${profile.goatcounterCode}.goatcounter.com/count`;
    s.onload = () => resolve();
    document.head.appendChild(s);
  });
  return loaded;
}

export function trackPage(path: string, title: string) {
  load()?.then(() => window.goatcounter?.count?.({ path, title }));
}
