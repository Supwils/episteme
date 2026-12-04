import { replaceSearchMath } from "@/lib/search/plain-math";
import { parseAuthorBlock } from "@/lib/markdown-author-blocks";
import { Fragment } from "react";
import { markdownQuoteParagraphs, parseMarkdownList } from "@/lib/markdown-blocks";
import { parseHeadingLine, takeHeadingId } from "@/lib/markdown-heading";
import { fencedCode } from "@/lib/markdown-fences";
import { matchMarkdownImage } from "@/lib/markdown-link";
import { markdownTableRows } from "@/lib/markdown-tables";
import { MarkdownCodeBlock } from "@/components/markdown/MarkdownInteractions";
import { MarkdownImage } from "./image";
import { renderInline, type Footnotes } from "./inline";
import { renderAuthorBlock } from "./AuthorBlocks";

export type BlockContext = {
  footnotes: Footnotes;
  domain: string;
  accentColor: string;
  /** Heading ids already emitted in this article, including its h2s. */
  usedHeadingIds: Set<string>;
  /** Apparatus sections render lists denser (references) or ruled (cross-domain). */
  variant?: "narrative" | "references" | "cross-domain";
};

function wikiLinkLabels(source: string): string {
  return source.replace(
    /\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g,
    (_match, target: string, label?: string) => (label ?? target).trim()
  );
}

/** `#` permalink on section headings (pure CSS, zero client JS). Hover and keyboard focus reveal it; touch screens keep it tappable. */
export function HeadingAnchor({ id, text }: { id: string; text: string }) {
  return (
    <a href={`#${id}`} aria-label={`链接到本节：${text}`} data-heading-anchor className="md-anchor">
      <span aria-hidden="true">#</span>
    </a>
  );
}

function renderHeading({
  level,
  id,
  text,
  ctx,
}: {
  level: 2 | 3;
  id: string;
  text: string;
  ctx: BlockContext;
}) {
  const label = headingPlainText(text);
  const Heading = level === 2 ? "h2" : "h3";
  const style =
    level === 2
      ? { color: `color-mix(in oklab, ${ctx.accentColor} 42%, var(--color-fg-primary))` }
      : undefined;
  return (
    <div className={`md-heading md-heading--h${level} group`}>
      <Heading id={id} data-toc-label={label} className={`md-h${level}`} style={style}>
        {renderInline(text, ctx.footnotes, ctx.domain)}
      </Heading>
      <HeadingAnchor id={id} text={label} />
    </div>
  );
}

export function renderSectionHeading(props: { id: string; text: string; ctx: BlockContext }) {
  return renderHeading({ ...props, level: 2 });
}

/**
 * The TOC and permalinks share this readable label: KaTeX emits each
 * formula twice (MathML + HTML), so `textContent` would repeat it.
 */
function headingPlainText(source: string): string {
  return replaceSearchMath(wikiLinkLabels(source))
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*`]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function renderTable({ text, ctx }: { text: string; ctx: BlockContext }) {
  const rows = markdownTableRows(text);
  const headers = rows[0] ?? [];
  const maxTitleLength = 24;
  const label = headers
    .map(headingPlainText)
    .filter(Boolean)
    .slice(0, 2)
    .map((title) => {
      const characters = [...title];
      return characters.length > maxTitleLength
        ? `${characters.slice(0, maxTitleLength).join("")}…`
        : title;
    })
    .join("、");
  return (
    <div
      tabIndex={0}
      role="region"
      aria-label={label ? `可横向滚动的数据表，${label}` : "可横向滚动的数据表"}
      className="md-table"
    >
      <table>
        <thead>
          {rows.length > 0 && (
            <tr>
              {headers.map((cell, ci) => (
                <th key={ci}>{renderInline(cell, ctx.footnotes, ctx.domain)}</th>
              ))}
            </tr>
          )}
        </thead>
        <tbody>
          {rows.slice(1).map((row, ri) => (
            <tr key={ri}>
              {row.map((cell, ci) => (
                <td key={ci}>{renderInline(cell, ctx.footnotes, ctx.domain)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function renderList(
  list: NonNullable<ReturnType<typeof parseMarkdownList>>,
  ctx: BlockContext
): React.ReactNode {
  const { start } = list;
  const items = list.items.map((item, li) => (
    <li key={li}>
      {item.lead && renderInline(item.lead, ctx.footnotes, ctx.domain)}
      {item.blocks.map((text, index) => (
        <Fragment key={index}>
          {renderMarkdownBlock({ text, ctx, sourceColumn: item.sourceColumn })}
        </Fragment>
      ))}
    </li>
  ));
  const props = { className: "md-list", "data-variant": ctx.variant ?? "narrative" };
  return start !== null ? (
    <ol {...props} data-ordered start={start === 1 ? undefined : start}>
      {items}
    </ol>
  ) : (
    <ul {...props}>{items}</ul>
  );
}

/** One blank-line-separated markdown block. Headings at h2 level are handled by the section layer. */
export function renderMarkdownBlock({
  text,
  ctx,
  sourceColumn = 0,
}: {
  text: string;
  ctx: BlockContext;
  sourceColumn?: number;
}): React.ReactNode {
  if (/^#{1,2} /.test(text)) {
    const parsed = parseHeadingLine(text.replace(/^#{1,2} /, ""));
    const id = takeHeadingId(parsed.id, ctx.usedHeadingIds);
    return renderSectionHeading({ id, text: parsed.text, ctx });
  }
  if (text.startsWith("### ")) {
    const parsed = parseHeadingLine(text.slice(4));
    const id = takeHeadingId(parsed.id, ctx.usedHeadingIds);
    return renderHeading({ level: 3, id, text: parsed.text, ctx });
  }
  if (text.startsWith("#### ")) {
    const parsed = parseHeadingLine(text.slice(5));
    const headingText = parsed.text;
    const id = takeHeadingId(parsed.id, ctx.usedHeadingIds);
    return (
      <h4 id={id} className="md-h4">
        {renderInline(headingText, ctx.footnotes, ctx.domain)}
      </h4>
    );
  }
  const code = fencedCode(text);
  if (code) {
    const { language } = code;
    const author = parseAuthorBlock(language, code.code);
    if (author) return renderAuthorBlock(author, ctx);
    return <MarkdownCodeBlock code={code.code} language={language} accentColor={ctx.accentColor} />;
  }
  if (text.startsWith(">")) {
    return (
      <blockquote className="md-quote">
        {markdownQuoteParagraphs(text).map((paragraph, index) => (
          <p key={index}>{renderInline(paragraph, ctx.footnotes, ctx.domain)}</p>
        ))}
      </blockquote>
    );
  }
  if (text.startsWith("| ")) return renderTable({ text, ctx });
  const image = matchMarkdownImage(text);
  if (image?.source === text) {
    return <MarkdownImage src={image.src} alt={image.alt} accentColor={ctx.accentColor} />;
  }
  if (text.startsWith("---")) {
    return (
      <div className="md-rule" aria-hidden>
        <span />
      </div>
    );
  }
  const list = parseMarkdownList(text, sourceColumn);
  if (list) return renderList(list, ctx);
  return (
    <p className="md-p" data-variant={ctx.variant === "references" ? "references" : undefined}>
      {renderInline(text, ctx.footnotes, ctx.domain)}
    </p>
  );
}
