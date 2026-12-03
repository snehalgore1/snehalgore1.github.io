import type { ReactNode } from 'react';

// One visual per selected project. Every number here is from the résumé or the project's own repo
// (mini-tensorrt: docs/RESULTS.md, GEMM ladder at N=1024 FP32 on an Apple M1 Pro).

const cap = 'mt-4 text-sm leading-relaxed text-cocoa';
const tag = 'font-mono text-[11px] uppercase tracking-[0.14em]';

function Figure({ label, children, caption }: { label: string; children: ReactNode; caption: ReactNode }) {
  return (
    <figure aria-label={label} className="rounded-3xl border border-butter/60 bg-cream/40 p-6 sm:p-8">
      {children}
      <figcaption className={cap}>{caption}</figcaption>
    </figure>
  );
}

function Bar({ label, value, pct, tone }: { label: string; value: string; pct: number; tone: 'muted' | 'strong' | 'ref' }) {
  const fill =
    tone === 'strong' ? 'bg-butter-deep' : tone === 'ref' ? 'border-2 border-dashed border-cocoa/40 bg-transparent' : 'bg-cocoa/25';
  return (
    <div className="grid grid-cols-[7.5rem_1fr] items-center gap-3 sm:grid-cols-[10rem_1fr]">
      <span className="text-right text-xs leading-tight text-cocoa sm:text-sm">{label}</span>
      <div className="flex items-center gap-2">
        <div className={`h-6 rounded-md ${fill}`} style={{ width: `${Math.max(pct, 1.5)}%` }} />
        <span className="whitespace-nowrap font-mono text-xs text-espresso">{value}</span>
      </div>
    </div>
  );
}

// ── Dryer ETR ────────────────────────────────────────────────
function DryerChart() {
  const candidates = [
    { name: 'LSTM', fits: false },
    { name: 'XGBoost', fits: false },
    { name: 'Random Forest', fits: false },
    { name: 'ANN, under 1K parameters', fits: true },
  ];
  return (
    <Figure
      label="Dryer time-remaining error fell from plus or minus 35 minutes to plus or minus 5 minutes; only a sub-1K-parameter network fit the controller."
      caption="The best offline model was useless if it couldn't fit on the dryer's controller, so model size was a hard constraint, not a nice-to-have."
    >
      <p className={`${tag} text-gold`}>Prediction error, lower is better</p>
      <div className="mt-4 space-y-3">
        <Bar label="Rule-based logic" value="±35 min" pct={85} tone="muted" />
        <Bar label="On-device neural net" value="±5 min · 7× better" pct={(5 / 35) * 85} tone="strong" />
      </div>

      <p className={`${tag} mt-8 text-gold`}>Does it fit in the controller's memory?</p>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {candidates.map((c) => (
          <li
            key={c.name}
            className={`flex items-center justify-between gap-3 rounded-xl px-4 py-2.5 text-sm ${
              c.fits ? 'bg-espresso font-semibold text-ivory' : 'bg-ivory text-cocoa ring-1 ring-butter/50'
            }`}
          >
            <span>{c.name}</span>
            <span className={c.fits ? 'text-butter' : 'text-cocoa/60'}>{c.fits ? 'Fits · shipped to 1M+ dryers' : 'Too big'}</span>
          </li>
        ))}
      </ul>
    </Figure>
  );
}

// ── MiniTensorRT GEMM ladder (log scale) ─────────────────────
const LADDER = [
  { step: 'Naive loops', v: 1.7 },
  { step: 'Loop reorder', v: 25.8 },
  { step: 'Register blocking', v: 25.5 },
  { step: 'Cache tiling', v: 26.8 },
  { step: 'Panel packing', v: 26.2 },
  { step: 'NEON microkernel', v: 77.7 },
  { step: '8 threads', v: 310.4 },
];
const ACCELERATE = 2319.4;
const logPct = (v: number) => (Math.log10(v) / Math.log10(ACCELERATE * 1.15)) * 100;

function GemmChart() {
  return (
    <Figure
      label="GEMM throughput climbed from 1.7 to 310 GFLOP/s across seven optimization steps, about 180 times faster."
      caption={
        <>
          Matrix multiply, N = 1024, FP32, Apple M1 Pro, log scale. The big jumps are the loop reorder (cache-friendly access)
          and the hand-written NEON microkernel; the single-core NEON kernel reaches ~79% of that core's peak. Apple's own
          library is faster still because it uses a matrix coprocessor (AMX) that plain NEON code can't reach.
        </>
      }
    >
      <p className={`${tag} text-gold`}>GFLOP/s, higher is better</p>
      <div className="mt-4 space-y-2">
        {LADDER.map((s, i) => (
          <Bar key={s.step} label={`${i}. ${s.step}`} value={s.v.toFixed(1)} pct={logPct(s.v)} tone={i >= 5 ? 'strong' : 'muted'} />
        ))}
        <Bar label="Apple Accelerate (reference)" value={ACCELERATE.toFixed(0)} pct={logPct(ACCELERATE)} tone="ref" />
      </div>
    </Figure>
  );
}

// ── Distributed object store: hash ring + rebalancing ────────
const C = 120;
const R = 82;
const pt = (deg: number, r = R) => {
  const a = (deg * Math.PI) / 180;
  return { x: C + r * Math.sin(a), y: C - r * Math.cos(a) };
};

function RingChart() {
  const key = 15;
  const nodes = [
    { name: 'Node 1', deg: 60, replica: true },
    { name: 'Node 2', deg: 150, replica: true },
    { name: 'Node 3', deg: 240, replica: true },
    { name: 'Node 4', deg: 330, replica: false },
  ];
  const k = pt(key);
  const end = pt(240);
  return (
    <Figure
      label="An object's key hashes onto a ring; the next three nodes clockwise hold its replicas. Adding a fourth node moved 25% of keys versus 75% with modulo hashing."
      caption="Each object's key hashes to a point on the ring, and the next three nodes clockwise store its replicas (RF = 3). A write succeeds once two of them confirm (W = 2). Because only neighbours on the ring change hands, adding a node moves about a quarter of the keys instead of three quarters."
    >
      <div className="grid items-center gap-8 md:grid-cols-[17rem_1fr]">
        <svg viewBox="-30 0 300 240" className="mx-auto w-full max-w-[17rem]" aria-hidden="true">
          <circle cx={C} cy={C} r={R} fill="none" stroke="var(--color-butter)" strokeWidth="2" />
          <path d={`M${k.x} ${k.y} A${R} ${R} 0 1 1 ${end.x} ${end.y}`} fill="none" stroke="var(--color-butter-deep)" strokeWidth="6" strokeLinecap="round" opacity="0.55" />
          {nodes.map((n) => {
            const p = pt(n.deg);
            const l = pt(n.deg, R + 20);
            const side = Math.sin((n.deg * Math.PI) / 180);
            const anchor = side > 0.3 ? 'start' : side < -0.3 ? 'end' : 'middle';
            return (
              <g key={n.name}>
                <circle cx={p.x} cy={p.y} r="11" fill={n.replica ? 'var(--color-espresso)' : 'var(--color-ivory)'} stroke="var(--color-espresso)" strokeWidth="2" />
                <text x={l.x} y={l.y + 4} textAnchor={anchor} fontSize="11" fontFamily="var(--font-sans)" fill="var(--color-cocoa)">
                  {n.name}
                </text>
              </g>
            );
          })}
          <circle cx={k.x} cy={k.y} r="6" fill="var(--color-butter)" stroke="var(--color-espresso)" strokeWidth="1.5" />
          <text x={pt(key, R - 22).x} y={pt(key, R - 22).y + 4} textAnchor="middle" fontSize="11" fontWeight="600" fontFamily="var(--font-sans)" fill="var(--color-espresso)">
            key
          </text>
          <text x={C} y={C + 4} textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill="var(--color-cocoa)">
            3 replicas
          </text>
        </svg>

        <div>
          <p className={`${tag} text-gold`}>Keys moved when a 4th node joins, lower is better</p>
          <div className="mt-4 space-y-3">
            <Bar label="Modulo hashing" value="74.99%" pct={74.99} tone="muted" />
            <Bar label="Consistent hashing" value="25.25% · ~3× fewer" pct={25.25} tone="strong" />
          </div>
        </div>
      </div>
    </Figure>
  );
}

// ── AiSnap request flow ──────────────────────────────────────
function AiSnapFlow() {
  const steps = ['Merchant asks a question', 'Gemini picks a tool', 'Typed NestJS tool', 'Tenant-scoped PostgreSQL query', 'Gemini drafts the answer'];
  return (
    <Figure
      label="AiSnap flow: question, Gemini picks a typed tool, PostgreSQL query, draft answer, then a grounding check that forces a retry if numbers appear without a database call. Ungrounded answers fell from 45% to 5%."
      caption="The key piece is the last step. Any answer that reports figures without having called the database is rejected and regenerated with tool use forced, so numbers have to come from the data."
    >
      <ol className="flex flex-col gap-2 md:flex-row md:flex-wrap md:items-center">
        {steps.map((s, i) => (
          <li key={s} className="flex items-center gap-2 md:contents">
            <span className="rounded-xl bg-ivory px-3.5 py-2.5 text-sm text-espresso ring-1 ring-butter/60">{s}</span>
            {i < steps.length - 1 && <span aria-hidden="true" className="px-1 text-gold md:inline">→</span>}
          </li>
        ))}
      </ol>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl bg-espresso p-4 text-ivory">
          <p className={`${tag} text-butter`}>Grounding check</p>
          <p className="mt-1.5 text-sm text-cream/90">Does the answer quote figures without a database call?</p>
          <p className="mt-3 text-sm"><span className="font-semibold text-butter">Yes →</span> reject, regenerate with tool use forced</p>
          <p className="mt-1 text-sm"><span className="font-semibold text-matcha">No →</span> send the answer</p>
        </div>
        <div className="flex flex-col justify-center rounded-2xl bg-ivory p-4 ring-1 ring-butter/60">
          <p className={`${tag} text-gold`}>Ungrounded answers</p>
          <p className="mt-1 font-serif text-4xl font-semibold text-espresso">45% → 5%</p>
        </div>
      </div>
    </Figure>
  );
}

export const workCharts: Record<string, () => ReactNode> = {
  'dryer-etr': DryerChart,
  'mini-tensorrt': GemmChart,
  'distributed-object-store': RingChart,
  aisnap: AiSnapFlow,
};
