const BOLD_ITALIC = /^\*\*\*(.+?)\*\*\*/;
// Bold may wrap onto the next line of the same paragraph, never past a blank one.
const BOLD = /^\*\*((?:.|\n(?!\s*\n))+?)\*\*/;
const ASTERISK_ITALIC = /^\*(?=[^\s*])(.+?)(?<=[^\s*])\*(?!\*)/;
const UNDERSCORE_ITALIC = /^_(.+?)_/;
const ALPHANUMERIC = /[A-Za-z0-9]/;

export function matchMarkdownEmphasis(remaining: string, previous?: string) {
  if (remaining[0] === "*") {
    const boldItalic = remaining.match(BOLD_ITALIC);
    if (boldItalic)
      return {
        kind: "bold-italic" as const,
        content: boldItalic[1]!,
        length: boldItalic[0].length,
      };
    const bold = remaining.match(BOLD);
    if (bold) return { kind: "bold" as const, content: bold[1]!, length: bold[0].length };
    const italic = remaining.match(ASTERISK_ITALIC);
    if (italic) return { kind: "italic" as const, content: italic[1]!, length: italic[0].length };
    return undefined;
  }
  if (remaining[0] !== "_") return undefined;
  const underscore = remaining.match(UNDERSCORE_ITALIC);
  if (!underscore) return undefined;

  // Identifiers such as isec_a_00383 keep their underscores.
  const following = remaining.charAt(underscore[0].length);
  if (ALPHANUMERIC.test(previous ?? "") || ALPHANUMERIC.test(following)) return undefined;
  return { kind: "italic" as const, content: underscore[1]!, length: underscore[0].length };
}
