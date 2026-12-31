import Link from "next/link";
import { chapterEntry, nextReading, READING_GUIDES } from "@/lib/reading-guides";
import type { ReadingPath } from "@/lib/reading-paths";

export function ChapterQuestions({ path }: { path: ReadingPath }) {
  const guide = READING_GUIDES[path.slug];
  if (!guide) return null;
  return (
    <nav aria-label="按问题选章" className="mt-8 lg:mt-0">
      <h2 className="font-display text-fg-primary text-lg font-semibold">想从哪个问题读起？</h2>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {guide.entries.map(({ question, chapter }) => {
          const entry = chapterEntry(path, chapter);
          return (
            entry && (
              <Link
                key={chapter}
                href={entry.href}
                className="border-border-subtle hover:border-brass bg-bg-elevated flex flex-col justify-between gap-3 border p-4 transition-colors"
              >
                <span className="text-fg-primary leading-relaxed">{question}</span>
                <span className="text-brass-ink text-sm">
                  第 {entry.number} 章 · {entry.title} →
                </span>
              </Link>
            )
          );
        })}
      </div>
    </nav>
  );
}

export function RouteContinuation({ path }: { path: ReadingPath }) {
  const guide = READING_GUIDES[path.slug];
  const next = guide && nextReading(guide);
  return (
    <section
      id="continue-reading"
      tabIndex={-1}
      aria-labelledby="continue-title"
      className="border-border-subtle mt-10 scroll-mt-20 border-t pt-6"
    >
      <h2 id="continue-title" className="font-display text-fg-primary text-xl font-semibold">
        接下来读什么？
      </h2>
      {next && (
        <>
          <p className="text-fg-secondary mt-3 leading-relaxed">{next.reason}</p>
          <Link
            href={next.entry.href}
            className="text-brass-ink mt-2 inline-flex min-h-11 items-center font-medium underline-offset-4 hover:underline"
          >
            《{next.path.title}》第 {next.entry.number} 章 · {next.entry.title} →
          </Link>
        </>
      )}
      <div>
        <Link
          href="/read"
          className="text-fg-secondary inline-flex min-h-11 items-center text-sm underline"
        >
          浏览全部阅读路线
        </Link>
      </div>
    </section>
  );
}
