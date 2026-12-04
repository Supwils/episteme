import type { SearchResult, Section } from "./types";
import { TYPE_LABELS, SECTION_META } from "./types";
import { isSafeInternalPath } from "@/lib/urls";
import { isPlainSearchLinkClick } from "./link-click";
import { searchResultHref } from "./result-navigation";

/** Highlight the query where it appears verbatim. Chinese queries are typed as
 *  a contiguous run, so a plain substring match marks what the reader looked
 *  for without the noise of marking each individual bigram. */
function highlight(text: string, query: string): React.ReactNode {
  const at = query ? text.toLowerCase().indexOf(query.toLowerCase()) : -1;
  if (at === -1) return text;
  return (
    <>
      {text.slice(0, at)}
      <mark className="gs-highlight">{text.slice(at, at + query.length)}</mark>
      {text.slice(at + query.length)}
    </>
  );
}

/** Body hits arrive with the match already located, so highlight by offset. */
function highlightSnippet(snippet: string, matchStart: number, length: number): React.ReactNode {
  if (matchStart < 0 || matchStart >= snippet.length) return snippet;
  return (
    <>
      …{snippet.slice(0, matchStart)}
      <mark className="gs-highlight">{snippet.slice(matchStart, matchStart + length)}</mark>
      {snippet.slice(matchStart + length)}…
    </>
  );
}

interface SearchResultItemProps {
  result: SearchResult;
  /** DOM id the listbox's aria-activedescendant points at. */
  domId?: string;
  query: string;
  isActive: boolean;
  onClick: (url: string) => void;
  onMouseEnter: () => void;
  /** Body hits are not grouped by domain, so the row itself has to say which subject it is. */
  showSectionLabel?: boolean;
}

/** Dozens of curiosity hooks share one URL (and one kind), so no field of a
 *  result is unique. Identity is its position in the walkable list. */
export function searchResultDomId(index: number): string {
  return `gs-item-${index}`;
}

export function SearchResultItem({
  result,
  domId,
  query,
  isActive,
  onClick,
  onMouseEnter,
  showSectionLabel = false,
}: SearchResultItemProps) {
  const typeLabel = TYPE_LABELS[result.kind];
  const sectionLabel = showSectionLabel
    ? SECTION_META[result.section as Section]?.label
    : undefined;

  if (!isSafeInternalPath(result.url)) return null;
  const href = searchResultHref(result);

  return (
    <a
      id={domId}
      href={href}
      role="option"
      data-kind={result.kind}
      aria-selected={isActive}
      className="gs-item"
      data-active={isActive}
      onClick={(event) => {
        if (!isPlainSearchLinkClick(event)) return;
        event.preventDefault();
        onClick(href);
      }}
      onMouseEnter={onMouseEnter}
    >
      <div className="gs-item-title">
        {highlight(result.title, query)}
        {result.subtitle && (
          <span className="gs-item-subtitle">{highlight(result.subtitle, query)}</span>
        )}
        {typeLabel && <span className="gs-item-type">{typeLabel}</span>}
        {sectionLabel && <span className="gs-item-type">{sectionLabel}</span>}
      </div>
      {result.snippet && (
        <div className="gs-item-desc">
          {highlightSnippet(
            result.snippet,
            result.matchStart ?? -1,
            result.matchLength ?? query.length
          )}
        </div>
      )}
    </a>
  );
}
