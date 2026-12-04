import { listItemStartsInline, scanMarkdownSource } from "./markdown-source";

// Definitions and references must agree on which identifiers a note can use.
const FOOTNOTE_ID = String.raw`[^\]\s]+`;
export const FOOTNOTE_REFERENCE = String.raw`\[\^(${FOOTNOTE_ID})\]`;
export const FOOTNOTE_DEFINITION_LINE = new RegExp(`^${FOOTNOTE_REFERENCE}:`);
const FOOTNOTE_DEFINITION = new RegExp(String.raw`${FOOTNOTE_REFERENCE}:\s*`, "g");

export type Footnotes = Map<string, string>;

function* proseLines(content: string, inlineOpening = false, sourceColumn = 0): Generator<string> {
  for (const block of scanMarkdownSource(content, inlineOpening, sourceColumn)) {
    if (block.kind === "prose") yield* block.text.split("\n");
    if (block.kind === "list") {
      for (const { text, sourceColumn } of block.items) {
        yield* proseLines(text, listItemStartsInline(text), sourceColumn);
      }
    }
  }
}

export function extractFootnotes(content: string): Footnotes {
  const footnotes = new Map<string, string>();
  for (const rawLine of proseLines(content)) {
    const line = rawLine.trim();
    const marks = [...line.matchAll(FOOTNOTE_DEFINITION)];
    const first = marks[0];
    if (!first || first.index !== 0) continue;
    for (let i = 0; i < marks.length; i++) {
      const mark = marks[i]!;
      const bodyStart = mark.index! + mark[0].length;
      const bodyEnd = i + 1 < marks.length ? marks[i + 1]!.index! : line.length;
      const body = line.slice(bodyStart, bodyEnd).trim();
      if (body) footnotes.set(mark[1]!, body);
    }
  }
  return footnotes;
}
