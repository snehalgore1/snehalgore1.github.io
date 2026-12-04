// Post bodies, keyed by the post id in src/data/portfolio.ts.
//   <id>.md        published: on the live site
//   <id>.draft.md  draft: shown only in local dev, and its text never ships in the production build
// To publish a draft, fill in every **[YOU]** line and rename the file to drop ".draft".
// (Vite needs the glob options written inline, not in a shared variable.)

type Raw = Record<string, string>;
const published = import.meta.glob(['./*.md', '!./*.draft.md'], { query: '?raw', import: 'default', eager: true }) as Raw;
const drafts: Raw = import.meta.env.DEV ? (import.meta.glob('./*.draft.md', { query: '?raw', import: 'default', eager: true }) as Raw) : {};

export function postBody(id: string): { body: string; draft: boolean } | undefined {
  const p = published[`./${id}.md`];
  if (p !== undefined) return { body: p, draft: false };
  const d = drafts[`./${id}.draft.md`];
  return d !== undefined ? { body: d, draft: true } : undefined;
}
