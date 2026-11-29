import type { Citation } from "./content-schemas";
import { splitMarkdownFences } from "./markdown-fences";
import { parseHeadingLine } from "./markdown-heading";
import { MARKDOWN_LINK_TARGET } from "./markdown-link";

// Headings under which authors list sources. Matches the four historical
// variants (参考文献 / 延伸阅读 / References / 推荐阅读) plus close synonyms so
// every already-written article is covered regardless of which it used.
//
// `引用` is deliberately NOT here. 206 files (mostly universe-physics KB) use
// `## 引用` for a pull-quote — a blockquote, never a source list. Verified: zero
// of them contain list items, so this heading never harvested a real
// bibliography; including it only made a quotation look like the start of the
// bibliography, which made any following section read as "content after the
// bibliography". Add a heading here only if it actually lists sources.
const CITATION_HEADING =
  /^(参考文献|延伸阅读|进一步阅读|参考书目|参考资料|参考来源|学术文献|推荐阅读|推荐阅读书目|references?|further\s+reading)$/i;
const MARKDOWN_LINK = new RegExp(String.raw`\[([^\]]+)\]` + MARKDOWN_LINK_TARGET, "g");

/**
 * Pull the bibliography out of an article body. Existing content stores sources
 * as an in-body `## 参考文献` / `## 延伸阅读` list, not as structured frontmatter,
 * so this exposes every already-written article's sources (e.g. to JSON-LD)
 * without a content migration. Returns the plain-text entry lines, markdown
 * stripped. The section ends at the next heading of equal-or-higher level.
 */
export function extractBibliography(content: string): string[] {
  const entries: string[] = [];
  let inSection = false;
  const prose = splitMarkdownFences(content).filter((segment) => !segment.fenced);
  for (const line of prose.flatMap((segment) => segment.text.split("\n"))) {
    const heading = line.match(/^(#{2,4})\s+(.+?)\s*$/);
    if (heading) {
      inSection = CITATION_HEADING.test(parseHeadingLine(heading[2]!.trim()).text);
      continue;
    }
    if (!inSection) continue;
    const item = line.match(/^\s*(?:[-*]|\d+\.|\[\d+\])\s+(.+?)\s*$/);
    if (item) entries.push(stripInline(item[1]!));
  }
  return entries;
}

function stripInline(text: string): string {
  return text
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/\*(.+?)\*/g, "$1")
    .replace(/_(.+?)_/g, "$1")
    .replace(/`(.+?)`/g, "$1")
    .replace(MARKDOWN_LINK, "$1")
    .trim();
}

/**
 * schema.org `Article.citation` accepts plain strings — good enough to signal
 * "this article is sourced" to search engines from the in-body bibliography.
 */
export function bibliographyToJsonLd(content: string): string[] {
  return extractBibliography(content);
}

/** Render a structured frontmatter Citation into a single display line. */
export function formatCitation(c: Citation): string {
  const parts: string[] = [];
  if (c.author) parts.push(c.author);
  if (c.year !== undefined) parts.push(`(${c.year})`);
  parts.push(c.title);
  if (c.publisher) parts.push(c.publisher);
  if (c.doi) parts.push(`DOI: ${c.doi}`);
  return parts.filter(Boolean).join(". ");
}
