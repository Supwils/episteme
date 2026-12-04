import { FOOTNOTE_DEFINITION_LINE } from "./markdown-footnotes";
import { listItemStartsInline, markdownList, scanMarkdownSource } from "./markdown-source";

const HEADING_LINE = /^#{1,4} /;

/** Fences are already isolated; paired display-math delimiters protect their lines. */
function togglesVerbatim(line: string): boolean {
  return (line.match(/\$\$/g)?.length ?? 0) % 2 === 1;
}

const QUOTE_LINE = /^>/;
const TABLE_LINE = /^\| /;
// A separator row is often written `|---|---|`: it continues a table without the space.
const TABLE_ROW = /^\|/;

/** A blank line inside `$$ … $$` is part of the formula, not a block boundary. */
function joinDisplayMath(blocks: string[]): string[] {
  // An unpaired delimiter would swallow the rest of the article into one formula.
  const delimiters = blocks.join("\n").split("\n").filter(togglesVerbatim).length;
  if (delimiters % 2 === 1) return blocks;
  const joined: string[] = [];
  let open = false;
  for (const block of blocks) {
    if (open) joined[joined.length - 1] += `\n\n${block}`;
    else joined.push(block);
    for (const line of block.split("\n")) if (togglesVerbatim(line)) open = !open;
  }
  return joined;
}

/**
 * A heading, quote or table can start a block even when the author omits the
 * blank line before it. Without the break the quote's `>` and the table's
 * pipes reach the reader as literal paragraph text.
 */
function splitGluedBlock(block: string, inlineOpening: boolean): string[] {
  const groups: string[][] = [[]];
  let verbatim = false;
  let afterHeading = false;
  for (const [index, line] of block.split("\n").entries()) {
    const current = groups.at(-1)!;
    if (!verbatim && current.length > 0) {
      const heading = HEADING_LINE.test(line);
      const previous = current.at(-1)!;
      const opensQuote = QUOTE_LINE.test(line) && !QUOTE_LINE.test(current[0]!);
      const opensTable = TABLE_LINE.test(line) && !TABLE_ROW.test(previous);
      if (heading || afterHeading || opensQuote || opensTable) groups.push([]);
    }
    groups.at(-1)!.push(line);
    afterHeading = (index !== 0 || !inlineOpening) && !verbatim && HEADING_LINE.test(line);
    if (togglesVerbatim(line)) verbatim = !verbatim;
  }
  return groups.map((lines) => lines.join("\n").trim()).filter(Boolean);
}

export function splitMarkdownBlocks(
  content: string,
  inlineOpening = false,
  sourceColumn = 0
): string[] {
  return scanMarkdownSource(content, inlineOpening, sourceColumn).flatMap((source, index) => {
    if (source.kind === "fence") return [source.text];
    if (source.kind === "list") {
      // Retain the authored spacing of independent, single-paragraph lists.
      return source.hasBlockContinuation ? [source.text] : source.text.split(/\n{2,}/);
    }
    return joinDisplayMath(source.text.split("\n\n"))
      .map((block) =>
        block
          .split("\n")
          .filter((line) => !FOOTNOTE_DEFINITION_LINE.test(line.trim()))
          .join("\n")
          .trim()
      )
      .filter(Boolean)
      .flatMap((block, i) => splitGluedBlock(block, inlineOpening && index === 0 && i === 0));
  });
}

export function parseMarkdownList(text: string, sourceColumn = 0) {
  const list = markdownList(text, sourceColumn);
  if (!list) return null;
  const items = list.items.map((source) => {
    const inline =
      listItemStartsInline(source.text) && !FOOTNOTE_DEFINITION_LINE.test(source.text.trimStart());
    const blocks = splitMarkdownBlocks(source.text, inline, source.sourceColumn);
    return { lead: inline ? blocks.shift() : undefined, blocks, sourceColumn: source.sourceColumn };
  });
  return { start: list.start, items };
}

export function markdownQuoteLines(block: string): string[] {
  return block.split("\n").map((line) => line.replace(/^>\s?/, ""));
}

/** Paragraphs of a quote: an empty `>` line separates them. */
export function markdownQuoteParagraphs(block: string): string[] {
  return markdownQuoteLines(block)
    .join("\n")
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}
