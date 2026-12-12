import type { ReadingPathChapter } from "@/lib/reading-paths";

export function ReadingPathNoScriptNav({ chapters }: { chapters: readonly ReadingPathChapter[] }) {
  if (chapters.length === 0) return null;
  return (
    <noscript>
      <nav aria-label="阅读路线" className="text-fg-secondary mt-4 space-y-2 text-sm">
        {chapters.map(({ path, step }) => {
          const directory = `/read/${path.slug}`;
          const next = path.steps[step];
          return (
            <p key={path.slug} className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
              <a className="underline underline-offset-4" href={`${directory}#chapter-${step}`}>
                《{path.title}》目录 · 第 {step} 章
              </a>
              {next ? (
                <a
                  className="underline underline-offset-4"
                  href={`${next.href}?path=${path.slug}&step=${step + 1}`}
                >
                  下一章：{next.title}
                </a>
              ) : (
                <a className="underline underline-offset-4" href={`${directory}#continue-reading`}>
                  接着读
                </a>
              )}
            </p>
          );
        })}
      </nav>
    </noscript>
  );
}
