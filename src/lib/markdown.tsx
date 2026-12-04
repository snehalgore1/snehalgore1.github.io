import type { ReactNode } from 'react';
import { workCharts } from '../components/WorkCharts';

// A small Markdown renderer for the posts in src/content/writing. It covers what the posts use:
// ## and ### headings, paragraphs, nested "-" lists, tables, ``` code blocks, **bold**, *italic*,
// `code` and [links](url). Two extras:
//   {{chart:<project id>}}  embeds that project's chart from WorkCharts
//   **[YOU]** ...           marks a line still to be written (shown as a callout; drafts only)

const INLINE = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\)|\*[^*\s][^*]*\*)/g;

function inline(text: string): ReactNode[] {
  return text.split(INLINE).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4)
      return <strong key={i} className="font-semibold text-espresso">{part.slice(2, -2)}</strong>;
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2)
      return <code key={i} className="rounded bg-cream px-1.5 py-0.5 font-mono text-[0.88em] text-espresso">{part.slice(1, -1)}</code>;
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (link) {
      const external = /^https?:/.test(link[2]);
      return (
        <a key={i} href={link[2]} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} className="font-semibold text-gold underline decoration-butter-deep underline-offset-4 hover:text-espresso">
          {link[1]}
        </a>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) return <em key={i}>{part.slice(1, -1)}</em>;
    return part;
  });
}

type Item = { text: string; children: Item[] };

function List({ items }: { items: Item[] }) {
  return (
    <ul className="mt-3 list-disc space-y-2 pl-6 marker:text-butter-deep">
      {items.map((it, i) => (
        <li key={i} className="pl-1">
          {inline(it.text)}
          {it.children.length > 0 && <List items={it.children} />}
        </li>
      ))}
    </ul>
  );
}

function parseList(lines: string[]): Item[] {
  const root: Item[] = [];
  const stack: { indent: number; items: Item[] }[] = [{ indent: -1, items: root }];
  for (const line of lines) {
    const m = /^(\s*)- (.*)$/.exec(line);
    if (!m) {
      // A wrapped continuation line belongs to the previous item.
      const last = stack[stack.length - 1].items.at(-1);
      if (last) last.text += ' ' + line.trim();
      continue;
    }
    const indent = m[1].length;
    while (stack.length > 1 && indent <= stack[stack.length - 1].indent) stack.pop();
    const item = { text: m[2], children: [] };
    stack[stack.length - 1].items.push(item);
    stack.push({ indent, items: item.children });
  }
  return root;
}

const cells = (row: string) => row.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());

export function renderMarkdown(src: string, { draft = false } = {}): ReactNode[] {
  const lines = src.replace(/\r/g, '').split('\n');
  const out: ReactNode[] = [];
  let i = 0;
  const k = () => out.length;

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }

    const chart = /^\{\{chart:([\w-]+)\}\}$/.exec(line.trim());
    if (chart) {
      const Chart = workCharts[chart[1]];
      if (Chart) out.push(<div key={k()} className="my-10"><Chart /></div>);
      i++;
      continue;
    }

    if (line.startsWith('```')) {
      const code: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith('```')) code.push(lines[i++]);
      i++;
      out.push(
        <pre key={k()} className="my-6 overflow-x-auto rounded-2xl bg-espresso p-5 font-mono text-[13px] leading-relaxed text-cream">
          <code>{code.join('\n')}</code>
        </pre>,
      );
      continue;
    }

    const h = /^(#{2,3}) (.*)$/.exec(line);
    if (h) {
      out.push(
        h[1] === '##' ? (
          <h2 key={k()} className="mt-14 font-serif text-3xl font-semibold leading-tight text-espresso">{inline(h[2])}</h2>
        ) : (
          <h3 key={k()} className="mt-10 font-serif text-2xl font-semibold leading-snug text-espresso">{inline(h[2])}</h3>
        ),
      );
      i++;
      continue;
    }

    if (line.trim().startsWith('|')) {
      const rows: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) rows.push(lines[i++]);
      const [head, , ...body] = rows;
      out.push(
        <div key={k()} className="my-6 overflow-x-auto rounded-2xl border border-butter/60">
          <table className="w-full text-left text-sm">
            <thead className="bg-cream/70 font-mono text-[11px] uppercase tracking-[0.1em] text-cocoa">
              <tr>{cells(head).map((c, j) => <th key={j} className="px-4 py-3 font-medium">{inline(c)}</th>)}</tr>
            </thead>
            <tbody>
              {body.map((r, ri) => (
                <tr key={ri} className="border-t border-butter/40">
                  {cells(r).map((c, j) => <td key={j} className="px-4 py-2.5 text-cocoa">{inline(c)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    if (/^\s*- /.test(line)) {
      const block: string[] = [];
      while (i < lines.length && lines[i].trim() && !lines[i].trim().startsWith('|') && !/^#{2,3} /.test(lines[i])) block.push(lines[i++]);
      out.push(<div key={k()} className="text-lg leading-relaxed text-espresso/90"><List items={parseList(block)} /></div>);
      continue;
    }

    // Paragraph: consecutive non-blank lines that don't start another block.
    const para: string[] = [];
    while (i < lines.length && lines[i].trim() && !/^(#{2,3} |```|\s*- |\s*\||\{\{chart:)/.test(lines[i])) para.push(lines[i++].trim());
    const text = para.join(' ');

    if (text.startsWith('**[YOU]**')) {
      // Unwritten lines only show while drafting; a published post must not contain any.
      if (draft) {
        out.push(
          <aside key={k()} className="my-6 rounded-2xl border-2 border-dashed border-butter-deep bg-butter/15 px-5 py-4 text-base leading-relaxed text-cocoa">
            <span className="mr-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">To write</span>
            {inline(text.replace('**[YOU]**', '').trim())}
          </aside>,
        );
      }
      continue;
    }

    out.push(<p key={k()} className="mt-5 text-lg leading-relaxed text-espresso/90">{inline(text)}</p>);
  }
  return out;
}
