import { MARKDOWN_LINK_AT_START, matchMarkdownImage, WIKI_LINK_AT_START } from "./markdown-link";

export const GLOSSARY_TERM_AT_START = /^\{\{term:([^|}]+)\|([^}]+)\}\}/;
export const INLINE_CODE_AT_START = /^`([^`]+)`/;

export interface MarkdownLiteral {
  source: string;
  label: string;
  imageSrc?: string;
  gloss?: string;
}

/** The prose renderer does not parse Markdown inside link labels, code or alt text. */
export function markdownLiteralAt(text: string, start: number): MarkdownLiteral | undefined {
  const char = text[start];
  if (char === "{" && text.startsWith("{{term:", start)) {
    const term = text.slice(start).match(GLOSSARY_TERM_AT_START);
    if (term) return { source: term[0], label: term[1]!.trim(), gloss: term[2]!.trim() };
  }
  if (char !== "[" && char !== "`" && !text.startsWith("![", start)) return undefined;
  const remaining = text.slice(start);
  if (char === "!") {
    const image = matchMarkdownImage(remaining);
    if (image) return { source: image.source, label: image.alt, imageSrc: image.src };
    return undefined;
  }
  const wiki = remaining.match(WIKI_LINK_AT_START);
  if (wiki) return { source: wiki[0], label: (wiki[2] ?? wiki[1])!.trim() };
  const match = remaining.match(char === "[" ? MARKDOWN_LINK_AT_START : INLINE_CODE_AT_START);
  if (match) return { source: match[0], label: match[1]! };
  return undefined;
}
