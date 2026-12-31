const COLUMN_COUNTS = { levels: 3, compare: Infinity, steps: 2, timeline: 2 } as const;
type RowKind = keyof typeof COLUMN_COUNTS;

export type AuthorBlock =
  | { kind: RowKind; rows: string[][] }
  | { kind: "aside"; paragraphs: string[] }
  | { kind: "figure"; id: string; caption: string };

/** The fields rendered by the author kit, in document order. */
export function parseAuthorBlock(language: string, code: string): AuthorBlock | undefined {
  if (language === "aside") {
    return {
      kind: "aside",
      paragraphs: code
        .split(/\n\s*\n/)
        .map((part) => part.trim())
        .filter(Boolean),
    };
  }
  if (language === "figure") {
    const [id = "", ...caption] = code.trim().split("\n");
    return { kind: "figure", id: id.trim(), caption: caption.join(" ").trim() };
  }
  if (!Object.hasOwn(COLUMN_COUNTS, language)) return undefined;
  const kind = language as RowKind;
  const rows = code
    .split("\n")
    .filter((line) => line.trim())
    .map((line) =>
      line
        .split(/\s+\|\s+/)
        .slice(0, COLUMN_COUNTS[kind])
        .map((cell) => cell.trim())
    );
  return { kind, rows };
}
