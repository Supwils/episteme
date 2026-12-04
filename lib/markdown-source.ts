import { closesFence, fenceOpening } from "./markdown-fences";

const LIST_MARKER = /^([ \t]*)([-*]|\d+\.)([ \t]+)(.*)$/;
const BLOCK_START = /^(?:#{1,4} |>[ \t]|\| |---)/;

type Source =
  | { kind: "prose" | "fence"; text: string }
  | {
      kind: "list";
      text: string;
      items: { text: string; sourceColumn: number }[];
      start: number | null;
      hasBlockContinuation: boolean;
    };

type ListMarker = NonNullable<ReturnType<typeof listMarker>>;
type ItemFence = {
  opening: NonNullable<ReturnType<typeof fenceOpening>>;
  column: number;
  padding: number;
};

function indentation(line: string, column = 0, limit = Infinity) {
  let offset = 0;
  while (column < limit) {
    if (line[offset] === " ") column++;
    else if (line[offset] === "\t") column += 4 - (column % 4);
    else break;
    offset++;
  }
  return { offset, column };
}

function listMarker(line: string, sourceColumn: number) {
  const match = line.match(LIST_MARKER);
  if (!match) return null;
  const marker = match[2]!;
  const absolute = indentation(match[1]!, sourceColumn).column;
  const column = absolute - sourceColumn;
  const contentColumn = indentation(match[3]!, absolute + marker.length).column - sourceColumn;
  const start = marker.endsWith(".") ? Number.parseInt(marker, 10) : null;
  return { column, contentColumn, start, text: match[4]! };
}

function removeIndent(line: string, width: number, sourceColumn: number): string {
  const limit = sourceColumn + width;
  const { offset, column } = indentation(line, sourceColumn, limit);
  return " ".repeat(Math.max(0, column - limit)) + line.slice(offset);
}

function itemFenceOpening(line: string, column: number): ItemFence | null {
  const opening = fenceOpening(line);
  return opening ? { opening, column, padding: indentation(line).column } : null;
}

/** Expand only the spaces and tabs that the enclosing list and fence consume. */
function literalItemLine(
  line: string,
  containerColumn: number,
  fence: ItemFence,
  sourceColumn: number
): string {
  const limit = containerColumn + fence.column + fence.padding;
  const consumed = Math.min(limit, indentation(line, sourceColumn).column - sourceColumn);
  return (
    " ".repeat(Math.max(0, consumed - containerColumn)) + removeIndent(line, consumed, sourceColumn)
  );
}

function advanceItemFence(
  line: string,
  columns: number[],
  fence: ItemFence | null,
  sourceColumn: number
): ItemFence | null {
  const column = indentation(line, sourceColumn).column - sourceColumn;
  if (fence && column >= fence.column) {
    return closesFence(removeIndent(line, fence.column, sourceColumn), fence.opening)
      ? null
      : fence;
  }

  while ((columns.at(-1) ?? 0) > column) columns.pop();
  const marker = listMarker(line, sourceColumn);
  if (marker) {
    columns.push(marker.contentColumn);
    return itemFenceOpening(marker.text, marker.contentColumn);
  }
  const base = columns.at(-1) ?? 0;
  return itemFenceOpening(removeIndent(line, base, sourceColumn), base);
}

function readList(
  lines: readonly string[],
  begin: number,
  first: ListMarker,
  sourceColumn: number
) {
  const items = [{ lines: [first.text], sourceColumn: sourceColumn + first.contentColumn }];
  let item = items[0]!;
  let contentColumn = first.contentColumn;
  const nestedColumns: number[] = [];
  let fence = itemFenceOpening(first.text, 0);
  let hasBlockContinuation = fence !== null;
  let previous = first.text;
  const blanks: string[] = [];
  let end = begin + 1;
  let cursor = end;

  for (; cursor < lines.length; cursor++) {
    const line = lines[cursor]!;
    if (!line.trim()) {
      blanks.push(line);
      continue;
    }
    const marker = listMarker(line, sourceColumn);
    if (marker?.column === first.column) {
      if ((marker.start === null) !== (first.start === null)) break;
      item = { lines: [marker.text], sourceColumn: sourceColumn + marker.contentColumn };
      items.push(item);
      contentColumn = marker.contentColumn;
      nestedColumns.length = 0;
      fence = itemFenceOpening(marker.text, 0);
      hasBlockContinuation ||= fence !== null;
      previous = marker.text;
    } else {
      const rawIndent = indentation(line, sourceColumn);
      const column = rawIndent.column - sourceColumn;
      if (column < contentColumn) {
        // Existing tight lists also use short indentation for nested markers.
        if (marker && marker.column > first.column && blanks.length === 0 && !fence) {
          contentColumn = marker.column;
          item.sourceColumn = sourceColumn + contentColumn;
          nestedColumns.length = 0;
        } else if (
          blanks.length ||
          fence ||
          marker ||
          BLOCK_START.test(line.trimStart()) ||
          BLOCK_START.test(previous.trimStart()) ||
          fenceOpening(previous.trimStart()) ||
          fenceOpening(line)
        ) {
          break;
        }
      }
      // The source column of a tab stop stays fixed when a container prefix is removed.
      const syntax =
        column < contentColumn
          ? line.trim()
          : " ".repeat(column - contentColumn) + line.slice(rawIndent.offset);
      const nextFence = advanceItemFence(syntax, nestedColumns, fence, item.sourceColumn);
      const text =
        fence && nextFence === fence
          ? literalItemLine(line, contentColumn, fence, sourceColumn)
          : syntax;
      for (const blank of blanks)
        item.lines.push(fence ? literalItemLine(blank, contentColumn, fence, sourceColumn) : "");
      item.lines.push(text);
      fence = nextFence;
      hasBlockContinuation ||=
        blanks.length > 0 || fence !== null || BLOCK_START.test(text.trimStart());
      previous = text;
    }
    blanks.length = 0;
    end = cursor + 1;
  }

  return {
    end,
    block: {
      kind: "list" as const,
      text: lines.slice(begin, end).join("\n"),
      items: items.map((item) => ({
        text: item.lines.join("\n"),
        sourceColumn: item.sourceColumn,
      })),
      start: first.start,
      hasBlockContinuation,
    },
  };
}

/** Keep an item's blocks together before splitting prose on blank lines. */
export function scanMarkdownSource(
  content: string,
  inlineOpening = false,
  sourceColumn = 0
): Source[] {
  const lines = content.split("\n");
  const blocks: Source[] = [];
  let proseStart = 0;
  let verbatim = false;
  let index = 0;
  while (index < lines.length) {
    const line = lines[index]!;
    const opening = index !== 0 || !inlineOpening;
    const fence = opening ? fenceOpening(line) : null;
    const marker = opening && !fence && !verbatim ? listMarker(line, sourceColumn) : null;
    if (!fence && !marker) {
      if (!line.trim()) verbatim = false;
      else if ((line.match(/\$\$/g)?.length ?? 0) % 2 === 1) verbatim = !verbatim;
      index++;
      continue;
    }

    if (proseStart < index) {
      blocks.push({ kind: "prose", text: lines.slice(proseStart, index).join("\n") });
    }
    if (marker) {
      const list = readList(lines, index, marker, sourceColumn);
      blocks.push(list.block);
      index = list.end;
    } else if (fence) {
      const start = index++;
      while (index < lines.length) {
        const line = lines[index]!;
        index++;
        if (closesFence(line, fence)) break;
      }
      blocks.push({ kind: "fence", text: lines.slice(start, index).join("\n") });
    }
    verbatim = false;
    proseStart = index;
  }
  if (proseStart < lines.length) {
    blocks.push({ kind: "prose", text: lines.slice(proseStart).join("\n") });
  }
  return blocks;
}

export function markdownList(block: string, sourceColumn: number) {
  const end = block.indexOf("\n");
  const marker = listMarker(end === -1 ? block : block.slice(0, end), sourceColumn);
  return marker ? readList(block.split("\n"), 0, marker, sourceColumn).block : null;
}

export function listItemStartsInline(item: string): boolean {
  const first = item.split("\n", 1)[0]!;
  return Boolean(first.trim()) && !fenceOpening(first);
}
