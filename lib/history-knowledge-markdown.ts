import { fencedCode, splitMarkdownFences } from "./markdown-fences";
import { parseHeadingLine, takeHeadingId } from "./markdown-heading";
import { markdownQuoteLines } from "./markdown-blocks";

export type HistoryKnowledgeInline =
  | { kind: "text" | "strong"; text: string }
  | { kind: "link" | "wiki"; text: string; target: string };

export function historyKnowledgeInline(text: string): HistoryKnowledgeInline[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\[\[[^\]]+\]\]|\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return { kind: "strong", text: part.slice(2, -2) };
    }
    const wiki = part.match(/^\[\[([^\]|]+)(?:\|([^\]]+))?\]\]$/);
    if (wiki) return { kind: "wiki", text: (wiki[2] ?? wiki[1])!.trim(), target: wiki[1]!.trim() };
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) return { kind: "link", text: link[1]!, target: link[2]! };
    return { kind: "text", text: part };
  });
}

export type HistoryKnowledgeBlock =
  | { kind: "heading"; level: 2 | 3 | 4; id: string; text: string }
  | { kind: "diagram" | "paragraph"; text: string }
  | { kind: "quote"; lines: string[] }
  | { kind: "list"; items: string[]; ordered: boolean }
  | { kind: "table"; rows: string[][] }
  | { kind: "rule" };

function parseBlock(raw: string, headingIds: Set<string>): HistoryKnowledgeBlock | undefined {
  const diagram = fencedCode(raw);
  if (diagram) return { kind: "diagram", text: diagram.code };
  const text = raw.trim();
  if (!text || text.startsWith("# ")) return undefined;

  const heading = text.match(/^(#{2,4}) ([\s\S]+)$/);
  if (heading) {
    const parsed = parseHeadingLine(heading[2]!);
    const level = heading[1]!.length as 2 | 3 | 4;
    return { kind: "heading", level, id: takeHeadingId(parsed.id, headingIds), text: parsed.text };
  }
  if (text.startsWith("> ")) {
    return { kind: "quote", lines: markdownQuoteLines(text) };
  }
  if (text.startsWith("---")) return { kind: "rule" };
  if (text.startsWith("- ") || text.startsWith("* ")) {
    return {
      kind: "list",
      items: text.split("\n").map((line) => line.replace(/^[-*]\s*/, "")),
      ordered: false,
    };
  }
  if (/^\d+\.\s/.test(text)) {
    return {
      kind: "list",
      items: text.split("\n").map((line) => line.replace(/^\d+\.\s*/, "")),
      ordered: true,
    };
  }
  if (text.startsWith("| ")) {
    const rows = text.split("\n").filter((row) => !/^\|[\s-|]+\|$/.test(row));
    return {
      kind: "table",
      rows: rows.map((row) =>
        row
          .split("|")
          .filter(Boolean)
          .map((cell) => cell.trim())
      ),
    };
  }
  return { kind: "paragraph", text };
}

export function historyKnowledgeBlocks(content: string): HistoryKnowledgeBlock[] {
  const headingIds = new Set<string>();
  return splitMarkdownFences(content)
    .flatMap(({ text, fenced }) => (fenced ? [text] : text.split("\n\n")))
    .map((block) => parseBlock(block, headingIds))
    .filter((block) => block !== undefined);
}
