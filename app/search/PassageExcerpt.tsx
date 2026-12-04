import type { ServerSearchResult } from "@/lib/search/server";
import { passageDestination } from "@/lib/search/passage-navigation";

export function PassageExcerpt({ result }: { result: ServerSearchResult }) {
  const { snippet, matchStart, matchLength } = result;
  if (!snippet) return null;

  const hasMatch =
    matchStart !== undefined &&
    matchLength !== undefined &&
    matchStart >= 0 &&
    matchLength > 0 &&
    matchStart + matchLength <= snippet.length;
  const { label, href } = passageDestination(result);
  return (
    <p className="text-fg-secondary mt-1 text-sm leading-relaxed">
      …
      {hasMatch ? (
        <>
          {snippet.slice(0, matchStart)}
          <mark className="rounded-sm bg-[var(--highlight-bg)] px-0.5 text-[var(--highlight-text)]">
            {snippet.slice(matchStart, matchStart + matchLength)}
          </mark>
          {snippet.slice(matchStart + matchLength)}
        </>
      ) : (
        snippet
      )}
      …
      {hasMatch && (
        <a
          aria-label={`${label} · ${result.title}`}
          className="text-accent ml-2 inline-flex min-h-8 items-center underline underline-offset-4"
          href={href}
        >
          {label}
        </a>
      )}
    </p>
  );
}
