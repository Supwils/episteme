import {
  historyKnowledgeBlocks,
  historyKnowledgeInline,
  type HistoryKnowledgeBlock,
} from "../history-knowledge-markdown";
import { loadRegisteredImage } from "../image-rights";
import { parseAuthorBlock } from "../markdown-author-blocks";
import { markdownQuoteParagraphs, parseMarkdownList } from "../markdown-blocks";
import { fenceOpening, fencedCode } from "../markdown-fences";
import { extractFootnotes, FOOTNOTE_REFERENCE, type Footnotes } from "../markdown-footnotes";
import { parseHeadingLine } from "../markdown-heading";
import { matchMarkdownImage, registeredImageId } from "../markdown-link";
import {
  CONCEPT_DEFINITION_HEADING,
  parseFactCards,
  parseMisconceptions,
  parseQuote,
  sectionKind,
  splitEpigraphs,
  splitSections,
  type Section,
} from "../markdown-sections";
import { markdownTableRows } from "../markdown-tables";
import { isSafeHref } from "../urls";
import { PASSAGE_SEPARATOR, type FormulaSpan, type ImageSpan, type SearchableBody } from "./corpus";
import { plainMath, replaceSearchMath } from "./plain-math";

// Require a tag name and valid attribute boundaries so comparisons cannot consume prose.
const HTML_MARKUP =
  /<!--[\s\S]*?-->|<\/?[A-Za-z][\w:-]*(?:\s+[A-Za-z_:][\w:.-]*(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*\s*\/?>/g;
const HEADING_BLOCK = /^(#{1,6})[ \t]+(.+)$/;
const FOOTNOTE_MARKER = new RegExp(FOOTNOTE_REFERENCE, "g");

/** Strip the inline markers that survive inside a heading or a line of prose. */
function stripInline(text: string): string {
  return text
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1") // images: keep alt text
    .replace(/\[\[[^\]|]*\|([^\]]+)\]\]/g, "$1") // wiki-link with label
    .replace(/\[\[([^\]]+)\]\]/g, "$1") // bare wiki-link
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1") // markdown link: keep text
    .replace(/[*_~`]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Section headings of an article, level 2–3. Deep articles here carry most of
 * their topical signal in headings, which is why the client index can stay at
 * ~400KB and still reach every article: indexing title + headings scores 100%
 * recall@5 on both mid-title and heading queries, where full-text costs 9.9MB.
 */
export function extractHeadings(markdown: string, url = ""): string[] {
  const headings = isHistoryKnowledgeArticle(url)
    ? historyKnowledgeBlocks(markdown).flatMap((block) =>
        block.kind === "heading" && block.level <= 3 ? [block.text] : []
      )
    : splitSections(markdown).flatMap(({ heading, blocks, articleTitle }) => [
        ...(heading && !articleTitle ? [heading.text] : []),
        ...blocks.flatMap((block) => {
          const subheading = block.match(/^### (.+)$/);
          return subheading ? [parseHeadingLine(subheading[1]!).text] : [];
        }),
      ]);
  return headings.map(stripInline).filter((text) => text && text !== CONCEPT_DEFINITION_HEADING);
}

type InlineToken =
  | { text: string; kind: "text" | "formula" }
  | { text: string; kind: "image"; caption: string | null };

function imageTokens(alt: string, src: string, inline: boolean): InlineToken[] {
  if (!isSafeHref(src)) return [];
  const id = registeredImageId(src);
  const entry = id ? loadRegisteredImage(id) : undefined;
  if (id && !entry) return [];

  const description = alt.replace(/\s+/g, " ").trim();
  const caption = entry ? entry.title.replace(/\s+/g, " ").trim() : inline ? "" : description;
  const tokens: InlineToken[] = [];
  if (description && description !== caption) {
    tokens.push({ kind: "image", text: description, caption: caption || null });
  }
  if (caption) tokens.push({ kind: "text", text: caption });
  return tokens;
}

function restoreInlineTokens(
  text: string,
  marker: RegExp,
  tokens: readonly InlineToken[]
): SearchableBody {
  const spans: FormulaSpan[] = [];
  const images: ImageSpan[] = [];
  let restored = "";
  let from = 0;
  const append = (piece: string) => {
    restored += !restored || restored.endsWith(" ") ? piece.replace(/^ /, "") : piece;
  };
  for (const match of text.matchAll(marker)) {
    const token = tokens[Number(match[1])]!;
    append(text.slice(from, match.index));
    const start = restored.length;
    append(token.text);
    const end = restored.length;
    if (token.kind === "formula" && start < end) spans.push([start, end]);
    if (token.kind === "image") images.push([start, end, token.caption]);
    from = match.index + match[0].length;
  }
  append(text.slice(from));
  return { text: restored.trimEnd(), formulas: spans, ...(images.length && { images }) };
}

function searchableParts(
  source: string,
  footnotes: Footnotes,
  inlineImages = true
): SearchableBody[] {
  // Carry inline text through Markdown cleanup without letting it act as markup.
  let prefix = "\uE000";
  while (source.includes(prefix)) prefix += "\uE000";
  const tokens: InlineToken[] = [];
  const save = (token: InlineToken) => {
    tokens.push(token);
    return `${prefix}${tokens.length - 1}\uE001`;
  };
  const text = replaceSearchMath(
    source,
    (tex) =>
      save({
        kind: "formula",
        text: stripInline(plainMath(tex)).replaceAll("&lt;", "<").replaceAll("&gt;", ">"),
      }),
    ({ label, imageSrc, gloss }) => {
      if (imageSrc !== undefined) {
        return ["", ...imageTokens(label, imageSrc, inlineImages).map(save), ""].join(
          PASSAGE_SEPARATOR
        );
      }
      const display = save({ kind: "text", text: label.replace(/\s+/g, " ") });
      if (gloss === undefined) return display;
      return [display, save({ kind: "text", text: gloss.replace(/\s+/g, " ") }), ""].join(
        PASSAGE_SEPARATOR
      );
    }
  ).replace(HTML_MARKUP, " ");
  const marker = tokens.length ? new RegExp(`${prefix}(\\d+)\uE001`, "g") : undefined;
  return text
    .replace(FOOTNOTE_MARKER, (literal, id: string) =>
      footnotes.has(id) ? PASSAGE_SEPARATOR : literal
    )
    .split(PASSAGE_SEPARATOR)
    .map((part) => part.replace(/\s+/g, " ").trim().replaceAll("&lt;", "<").replaceAll("&gt;", ">"))
    .map((part) =>
      marker ? restoreInlineTokens(part, marker, tokens) : { text: part, formulas: [] }
    )
    .filter(({ text }) => text.length > 0);
}

function blockPassages(block: string, footnotes: Footnotes, sourceColumn = 0): SearchableBody[] {
  if (fenceOpening(block.split("\n", 1)[0]!)) {
    const { language, code } = fencedCode(block)!;
    const author = parseAuthorBlock(language, code);
    if (!author) return [];
    const fields =
      author.kind === "figure"
        ? [author.caption]
        : author.kind === "aside"
          ? author.paragraphs
          : author.rows.flat();
    return fields.flatMap((text) => searchableParts(text, footnotes));
  }
  const heading = block.match(HEADING_BLOCK);
  if (heading) return searchableParts(parseHeadingLine(heading[2]!).text, footnotes);
  if (block.startsWith(">")) {
    return markdownQuoteParagraphs(block).flatMap((paragraph) =>
      searchableParts(paragraph, footnotes)
    );
  }
  if (block.startsWith("---") || block === ">") return [];
  const list = parseMarkdownList(block, sourceColumn);
  if (list) {
    return list.items.flatMap(({ lead, blocks, sourceColumn }) => [
      ...(lead ? searchableParts(lead, footnotes) : []),
      ...blocks.flatMap((text) => blockPassages(text, footnotes, sourceColumn)),
    ]);
  }
  if (block.startsWith("| ")) {
    return markdownTableRows(block).flatMap((row) =>
      row.flatMap((cell) => searchableParts(cell, footnotes))
    );
  }
  if (matchMarkdownImage(block)?.source === block) return searchableParts(block, footnotes, false);
  return searchableParts(block, footnotes);
}

function sectionPassages({ blocks, kind }: Section, footnotes: Footnotes): SearchableBody[] {
  const fromBlock = (block: string) => blockPassages(block, footnotes);
  const fromInline = (text: string | null) => (text ? searchableParts(text, footnotes) : []);
  if (kind === "misconception") {
    const { intro, myths, after, notes } = parseMisconceptions(blocks);
    return [
      ...intro.flatMap(fromBlock),
      ...myths.flatMap(({ claim, rest, more }) => [
        ...fromInline(claim),
        ...fromInline(rest),
        ...more.flatMap(fromBlock),
      ]),
      ...after.flatMap(fromBlock),
      ...notes.flatMap(fromInline),
    ];
  }
  if (kind === "facts") {
    return blocks.flatMap((block) => {
      const cards = parseFactCards(block);
      return cards
        ? cards.flatMap(({ label, text }) => [...fromInline(label), ...fromInline(text)])
        : fromBlock(block);
    });
  }
  if (kind === "quotes") {
    return blocks.flatMap((block) =>
      block.startsWith(">")
        ? splitEpigraphs(block).flatMap((part) => {
            const quote = parseQuote(part.trim());
            return quote
              ? [...fromInline(quote.text), ...fromInline(quote.source)]
              : fromBlock(part);
          })
        : fromBlock(block)
    );
  }
  return blocks.flatMap(fromBlock);
}

function collectPassages(markdown: string): SearchableBody {
  const sections = splitSections(markdown);
  const footnotes = extractFootnotes(markdown);
  const passages: string[] = [];
  const formulas: FormulaSpan[] = [];
  const images: ImageSpan[] = [];
  let offset = 0;

  function append(parts: SearchableBody[], sectionId?: string) {
    for (const part of parts) {
      for (const [start, end] of part.formulas) {
        const span: FormulaSpan = [offset + start, offset + end];
        if (sectionId) span.push(sectionId);
        formulas.push(span);
      }
      for (const [start, end, caption] of part.images ?? []) {
        const span: ImageSpan = [offset + start, offset + end, caption];
        if (sectionId) span.push(sectionId);
        images.push(span);
      }
      passages.push(part.text);
      offset += part.text.length + PASSAGE_SEPARATOR.length;
    }
  }

  for (const section of sections) {
    if (section.kind === "keywords") continue;
    const id = section.heading?.id;
    if (section.heading) append(searchableParts(section.heading.text, footnotes), id);
    append(sectionPassages(section, footnotes), id);
  }
  for (const note of footnotes.values()) append(searchableParts(note, footnotes));
  return { text: passages.join(PASSAGE_SEPARATOR), formulas, ...(images.length && { images }) };
}

/** Soft wraps remain spaces. Rendered block boundaries cannot be part of one exact match. */
export function toSearchableText(markdown: string): string {
  return collectPassages(markdown).text;
}

function historyBlockText(block: HistoryKnowledgeBlock): string[] {
  switch (block.kind) {
    case "quote":
      return block.lines;
    case "list":
      return block.items;
    case "table":
      return block.rows.flat();
    case "paragraph":
      return [block.text];
    default:
      return [];
  }
}

function historySearchBody(source: string): SearchableBody {
  const passages: string[] = [];
  let keywords = false;
  for (const block of historyKnowledgeBlocks(source)) {
    if (block.kind === "heading" && block.level === 2) {
      keywords = sectionKind(block.text) === "keywords";
    }
    if (keywords) continue;
    if (block.kind === "heading") {
      passages.push(block.text);
      continue;
    }
    const text = historyBlockText(block).map((part) =>
      historyKnowledgeInline(part)
        .map((segment) => segment.text)
        .join("")
    );
    passages.push(...text);
  }
  const text = passages.map((part) => part.replace(/\s+/g, " ").trim()).filter(Boolean);
  return { text: text.join(PASSAGE_SEPARATOR), formulas: [] };
}

function isHistoryKnowledgeArticle(url: string): boolean {
  return url.startsWith("/human-history/knowledge/");
}

export function extractArticleSearchBody(article: { body: string; url: string }): SearchableBody {
  return isHistoryKnowledgeArticle(article.url)
    ? historySearchBody(article.body)
    : collectPassages(article.body);
}
