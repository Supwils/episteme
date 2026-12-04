import { WIKI_LINK_AT_START } from "./markdown-link";

/** A `$…$` span that holds a `|` (`$f(x) = |x|$`), judged by Pandoc's TeX-math flanking. */
function mathSpanEnd(row: string, start: number): number {
  const end = row.indexOf("$", start + 1);
  if (end <= start + 1) return -1;
  const tex = row.slice(start + 1, end);
  const flanked = !/^\s|\s$/.test(tex) && !/\d/.test(row[end + 1] ?? "");
  return flanked && !/[一-鿿]/.test(tex) ? end : -1;
}

/** Pipes inside inline literals do not end a cell. */
function splitTableRow(row: string): string[] {
  const cells: string[] = [];
  let cell = "";
  for (let i = 0; i < row.length; i++) {
    const char = row[i]!;
    let spanEnd = char === "`" ? row.indexOf("`", i + 1) : char === "$" ? mathSpanEnd(row, i) : -1;
    if (char === "[" && row[i + 1] === "[") {
      const wiki = row.slice(i).match(WIKI_LINK_AT_START);
      if (wiki) spanEnd = i + wiki[0].length - 1;
    }
    if (spanEnd > i) {
      cell += row.slice(i, spanEnd + 1);
      i = spanEnd;
    } else if (char === "\\" && row[i + 1] === "|") {
      cell += "|";
      i++;
    } else if (char === "|") {
      cells.push(cell);
      cell = "";
    } else {
      cell += char;
    }
  }
  cells.push(cell);
  if (/^\s*\|/.test(row)) cells.shift();
  if (cells.length > 1 && /\|\s*$/.test(row) && cells.at(-1)!.trim() === "") cells.pop();
  return cells.map((value) => value.trim());
}

export function markdownTableRows(text: string): string[][] {
  return text
    .split("\n")
    .filter((row) => !/^\|[\s-:|]+\|$/.test(row))
    .map(splitTableRow);
}
