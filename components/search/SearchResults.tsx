import { Component } from "react";
import type { SearchResult, Section } from "./types";
import { SECTION_META } from "./types";
import { SearchResultItem, searchResultDomId } from "./SearchResultItem";
import { SectionMark } from "./SectionMark";

interface SearchResultsProps {
  query: string;
  titleGroups: ReadonlyMap<Section, SearchResult[]>;
  bodyResults: SearchResult[];
  flatResults: SearchResult[];
  activeIndex: number;
  onActivate: (index: number) => void;
  onSelect: (url: string) => void;
}

export class SearchResults extends Component<SearchResultsProps, unknown, string | null> {
  // Read native focus before React removes a body row that became a title hit.
  override getSnapshotBeforeUpdate(previous: SearchResultsProps): string | null {
    if (previous.query !== this.props.query || previous.bodyResults === this.props.bodyResults) {
      return null;
    }
    const focusedId = document.activeElement?.id;
    const bodyStart = previous.flatResults.length - previous.bodyResults.length;
    const focused = previous.bodyResults.find(
      (_, index) => searchResultDomId(bodyStart + index) === focusedId
    );
    if (!focused || this.props.bodyResults.includes(focused)) return null;
    const replacement = this.props.flatResults.findIndex(
      (hit) => hit.url === focused.url && hit.kind !== "curiosity"
    );
    return replacement < 0 ? null : searchResultDomId(replacement);
  }

  override componentDidUpdate(
    _previous: SearchResultsProps,
    _state: unknown,
    replacement?: string | null
  ) {
    if (replacement) document.getElementById(replacement)?.focus();
  }

  override render() {
    return renderResultGroups(this.props);
  }
}

/** Group title hits by knowledge domain; body hits stay in one group because
 *  "the phrase appears in this article" is a different kind of answer. */
function renderResultGroups({
  query,
  titleGroups,
  bodyResults,
  flatResults,
  activeIndex,
  onActivate,
  onSelect,
}: SearchResultsProps) {
  // Grouping reuses the same objects, so identity maps each row back to its
  // place in the keyboard walk.
  const indexOf = new Map(flatResults.map((result, index) => [result, index]));

  const renderGroup = (results: SearchResult[], showSectionLabel = false) => {
    // Rows keep their native focus when other groups arrive. Curiosity rows
    // can share a URL, so count occurrences within this group.
    const occurrences = new Map<string, number>();
    return results.map((result) => {
      const index = indexOf.get(result) ?? -1;
      const occurrence = occurrences.get(result.url) ?? 0;
      occurrences.set(result.url, occurrence + 1);
      return (
        <SearchResultItem
          key={`${result.url}:${occurrence}`}
          domId={searchResultDomId(index)}
          result={result}
          query={query}
          isActive={index === activeIndex}
          onClick={onSelect}
          onMouseEnter={() => onActivate(index)}
          showSectionLabel={showSectionLabel}
        />
      );
    });
  };

  return (
    <>
      {Array.from(titleGroups, ([section, results]) => {
        return (
          <div
            key={section}
            className="gs-group"
            role="group"
            aria-labelledby={`gs-group-${section}`}
          >
            <div id={`gs-group-${section}`} role="presentation" className="gs-group-label">
              <SectionMark section={section} />
              {SECTION_META[section].label}
            </div>
            {renderGroup(results)}
          </div>
        );
      })}

      {bodyResults.length > 0 && (
        <div
          className="gs-group"
          data-testid="gs-body-group"
          role="group"
          aria-labelledby="gs-group-body"
        >
          <div
            id="gs-group-body"
            role="presentation"
            className="gs-group-label gs-group-label-body"
          >
            正文中提到
          </div>
          {renderGroup(bodyResults, true)}
        </div>
      )}
    </>
  );
}
