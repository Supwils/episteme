import { useLayoutEffect, useRef } from "react";
import type { Entry } from "@/app/new/book/route";
import { Engraving } from "./Binding";
import { Ornament } from "./Icons";
import type { Volume } from "./volumes";

export const ENTRIES_PER_PAGE = 6;

type IndexProps = {
  volume: Volume;
  entries: Entry[];
  first: number;
  leaves: number;
  read: (entry: Entry) => void;
};

function TitlePage({ volume }: { volume: Volume }) {
  return (
    <div className="lib-frontispiece">
      <h2>{volume.title}</h2>
      <Engraving plate={volume.plate} />
      <div>
        <Ornament /> 格致 <Ornament />
      </div>
    </div>
  );
}

function IndexPage({ entries, first, read }: Pick<IndexProps, "entries" | "first" | "read">) {
  const rows = entries.slice(first, first + ENTRIES_PER_PAGE);
  return (
    <div className="lib-index">
      {rows.length > 0 ? (
        <>
          <h2>目 录</h2>
          <ol>
            {rows.map((entry, i) => (
              <li key={entry.url}>
                <button
                  type="button"
                  data-entry={entry.url}
                  aria-label={`阅读 ${entry.title}`}
                  onClick={() => read(entry)}
                >
                  <span>{String(first + i + 1).padStart(2, "0")}</span>
                  <span title={entry.title}>{entry.title}</span>
                </button>
              </li>
            ))}
          </ol>
        </>
      ) : (
        <div className="lib-end">{entries.length ? "卷末" : "没有匹配的文章"}</div>
      )}
    </div>
  );
}

export function Contents({ volume, entries, first, leaves, read }: IndexProps) {
  return (
    <div className="lib-contents">
      {leaves === 2 &&
        (first === 0 ? (
          <TitlePage volume={volume} />
        ) : (
          <IndexPage entries={entries} first={first} read={read} />
        ))}
      <IndexPage
        entries={entries}
        first={first === 0 || leaves === 1 ? first : first + ENTRIES_PER_PAGE}
        read={read}
      />
    </div>
  );
}

export function spreadCount(scrollWidth: number, width: number, gap: number) {
  // A column ends before the gap. Round away subpixel differences at the right edge.
  return Math.max(1, Math.ceil((scrollWidth + gap - 1) / (width + gap)));
}

type ArticleProps = {
  entry: Entry;
  paragraphs: string[];
  spread: number;
  measure: (total: number) => void;
};

export function Article({ entry, paragraphs, spread, measure }: ArticleProps) {
  const flow = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const page = flow.current!;
    const count = () => {
      if (!page.clientWidth) return;
      // clientWidth rounds each spread. Its accumulated error can add a blank page.
      const style = getComputedStyle(page);
      measure(spreadCount(page.scrollWidth, parseFloat(style.width), parseFloat(style.columnGap)));
    };
    const resize = new ResizeObserver(count);
    resize.observe(page);
    count();
    return () => resize.disconnect();
  }, [measure, paragraphs]);
  return (
    <div className="lib-window">
      <article
        ref={flow}
        aria-label={entry.title}
        style={{ transform: `translateX(calc(${-spread} * (100% + var(--gutter))))` }}
      >
        <h2>{entry.title}</h2>
        {paragraphs.map((text, i) => (
          <p key={i}>{text}</p>
        ))}
        <div className="lib-colophon">◆</div>
      </article>
    </div>
  );
}
