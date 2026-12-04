// One level of balanced parentheses covers DOI URLs such as 10.1016/S0140-6736(25)01375-3.
export const MARKDOWN_LINK_TARGET = String.raw`\(((?:[^()]|\([^()]*\))+)\)`;
export const MARKDOWN_LINK_AT_START = new RegExp(String.raw`^\[([^\]]+)\]` + MARKDOWN_LINK_TARGET);
const MARKDOWN_IMAGE_AT_START = new RegExp(String.raw`^!\[([^\]]*)\]` + MARKDOWN_LINK_TARGET);
export const WIKI_LINK_AT_START = /^\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/;

export function matchMarkdownImage(text: string) {
  const match = text.match(MARKDOWN_IMAGE_AT_START);
  if (match) return { source: match[0], alt: match[1]!, src: match[2]!.trim() };
}

export function registeredImageId(src: string) {
  return src.match(/^\/images\/([a-z0-9-]+)$/)?.[1];
}
