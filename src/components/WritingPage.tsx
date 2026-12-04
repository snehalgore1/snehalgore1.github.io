import { postById, workById } from '../data/portfolio';
import { postBody } from '../content/writing';
import { renderMarkdown } from '../lib/markdown';
import { workHref } from './SelectedWork';

export const postHref = (id: string) => `#/writing/${id}`;

export const readMinutes = (body: string) => Math.max(1, Math.round(body.split(/\s+/).length / 230));

// One page per post, at #/writing/<id>. Same dark header as a project page, then a readable column.
export function WritingPage({ id }: { id: string }) {
  const post = postById(id);
  const content = postBody(id);

  if (!post || !content) {
    return (
      <section className="mx-auto max-w-3xl px-5 pb-24 pt-36 sm:px-8">
        <h1 className="font-serif text-4xl font-semibold">That post isn't here.</h1>
        <a href="#writing" className="mt-6 inline-block font-semibold text-gold">← Back to writing</a>
      </section>
    );
  }

  const project = post.project ? workById(post.project) : undefined;

  return (
    <article className="pb-24">
      <header className="bg-espresso px-5 pb-14 pt-28 text-ivory sm:px-8 sm:pb-20 sm:pt-36">
        <div className="mx-auto max-w-3xl">
          <a href="#writing" className="text-sm font-semibold text-butter hover:underline">← All writing</a>
          <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-butter">
            {post.date} · {readMinutes(content.body)} min read
          </p>
          <h1 className="mt-3 font-serif text-[2.1rem] font-semibold leading-[1.08] text-ivory sm:text-5xl">{post.title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-cream/85 sm:text-xl">{post.summary}</p>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        {content.draft && (
          <p className="mt-8 rounded-2xl bg-butter/25 px-5 py-3 text-sm text-espresso">
            <strong>Draft, only visible locally.</strong> Fill in the "To write" boxes, then rename the file to drop
            ".draft" to publish it.
          </p>
        )}

        <div className="mt-6">{renderMarkdown(content.body, { draft: content.draft })}</div>

        {project && (
          <a
            href={workHref(project.id)}
            className="group mt-16 block rounded-3xl border border-butter/60 bg-cream/50 p-7 transition-all hover:-translate-y-0.5 hover:border-gold hover:shadow-[var(--shadow-md)]"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold">The project behind this post</p>
            <p className="mt-2 font-serif text-2xl font-semibold text-espresso">
              {project.title} <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>
            </p>
            <p className="mt-1 text-sm text-cocoa">{project.tagline}</p>
          </a>
        )}
      </div>
    </article>
  );
}
