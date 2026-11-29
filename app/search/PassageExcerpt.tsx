import type { ServerSearchResult } from "@/lib/search/server";
import { passageHref } from "./search-navigation";

export function PassageExcerpt({ result }: { result: ServerSearchResult }) {
  const { snippet, matchStart, matchLength, url } = result;
  if (!snippet) return null;

  const hasMatch =
    matchStart !== undefined &&
    matchLength !== undefined &&
    matchStart >= 0 &&
    matchLength > 0 &&
    matchStart + matchLength <= snippet.length;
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
          aria-label={`跳到匹配段落 · ${result.title}`}
          className="text-accent ml-2 inline-flex min-h-8 items-center underline underline-offset-4"
          href={passageHref(url, snippet, matchStart, matchLength)}
        >
          跳到匹配段落
        </a>
      )}
    </p>
  );
}
