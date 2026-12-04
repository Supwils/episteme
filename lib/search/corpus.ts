/**
 * The server-side phrase tier stores article prose as one string plus a table of
 * where each article starts. A 10MB `indexOf` scan answers in ~1ms, so exact
 * phrase search needs no inverted index at all — the full-text MiniSearch index
 * that would replace this costs 36MB and 6.8s to load.
 */

// Keep document offsets verifiable independently of the searchable block boundaries.
const SEPARATOR = "\n";
export const PASSAGE_SEPARATOR = "\u2029";
export const PHRASE_CORPUS_VERSION = 4;

export type FormulaSpan = [start: number, end: number, sectionId?: string];
export type ImageSpan = [start: number, end: number, caption: string | null, sectionId?: string];
export interface ImageLocation {
  caption: string | null;
  sectionId?: string;
}

export interface SearchableBody {
  text: string;
  formulas: FormulaSpan[];
  images?: ImageSpan[];
}

export interface Corpus {
  text: string;
  /** `offsets[i]` is where body `i` starts in `text`. */
  offsets: number[];
  formulas?: FormulaSpan[];
  images?: ImageSpan[];
}

export function buildArticleCorpus(
  bodies: readonly SearchableBody[]
): Corpus & { formulas: FormulaSpan[]; images: ImageSpan[] } {
  const corpus = buildCorpus(bodies.map(({ text }) => text));
  const formulas = bodies.flatMap(({ formulas }, index) => {
    const offset = corpus.offsets[index]!;
    return formulas.map(
      ([start, end, ...section]): FormulaSpan => [offset + start, offset + end, ...section]
    );
  });
  const images = bodies.flatMap(({ images }, index) => {
    const offset = corpus.offsets[index]!;
    return (
      images?.map(
        ([start, end, ...location]): ImageSpan => [offset + start, offset + end, ...location]
      ) ?? []
    );
  });
  return { ...corpus, formulas, images };
}

export function overlappingSpan<T extends [number, number, ...unknown[]]>(
  spans: readonly T[] | undefined,
  start: number,
  length: number
): T | undefined {
  if (!spans?.length) return undefined;
  let low = 0;
  let high = spans.length;
  while (low < high) {
    const middle = (low + high) >>> 1;
    if (spans[middle]![1] <= start) low = middle + 1;
    else high = middle;
  }
  const span = spans[low];
  return span && span[0] < start + length ? span : undefined;
}

export function buildCorpus(bodies: readonly string[]): Corpus {
  const offsets: number[] = [];
  let position = 0;
  for (const body of bodies) {
    offsets.push(position);
    position += body.length + SEPARATOR.length;
  }
  return { text: bodies.join(SEPARATOR), offsets };
}

/** Index of the document containing `position`. */
export function locate(offsets: readonly number[], position: number): number {
  let low = 0;
  let high = offsets.length - 1;
  while (low < high) {
    const mid = (low + high + 1) >> 1;
    if (offsets[mid]! <= position) low = mid;
    else high = mid - 1;
  }
  return low;
}

export interface Snippet {
  text: string;
  /** Where the match starts within `text`, for highlighting. */
  matchStart: number;
}

function containingPassage(corpus: Corpus, position: number) {
  const document = locate(corpus.offsets, position);
  const start = corpus.offsets[document]!;
  const next = corpus.offsets[document + 1];
  const body = corpus.text.slice(start, next === undefined ? undefined : next - SEPARATOR.length);
  const matchStart = position - start;
  const passageStart = matchStart > 0 ? body.lastIndexOf(PASSAGE_SEPARATOR, matchStart - 1) + 1 : 0;
  const passageEnd = body.indexOf(PASSAGE_SEPARATOR, matchStart);
  return {
    passage: body.slice(passageStart, passageEnd === -1 ? undefined : passageEnd),
    offset: start + passageStart,
  };
}

const graphemeBoundaries = new Intl.Segmenter(undefined, { granularity: "grapheme" });

/** Clip context at passage and grapheme boundaries, preserving UTF-16 match offsets. */
export function snippet(
  corpus: Corpus,
  position: number,
  matchLength: number,
  radius: number
): Snippet {
  const { passage, offset } = containingPassage(corpus, position);
  const matchStart = position - offset;
  let start = Math.max(0, matchStart - radius);
  let end = Math.min(passage.length, matchStart + matchLength + radius);
  if (start > 0 || end < passage.length) {
    const graphemes = graphemeBoundaries.segment(passage);
    if (start > 0) start = graphemes.containing(start)!.index;
    if (end < passage.length) {
      const last = graphemes.containing(end - 1)!;
      end = last.index + last.segment.length;
    }
  }
  return { text: passage.slice(start, end), matchStart: matchStart - start };
}

const wordBoundaries = new Intl.Segmenter("zh-Hans", { granularity: "word" });
const FRAGMENT_CONTEXT_RADIUS = 24;

export interface TextFragment {
  text: string;
  prefix?: string;
  suffix?: string;
}

function fragmentContext(
  words: Intl.Segments,
  left: number,
  right: number,
  passageOffset: number,
  formulas: readonly FormulaSpan[] | undefined
): string | undefined {
  if (left >= right) return undefined;
  const first = words.containing(left)!;
  const last = words.containing(right - 1)!;
  const from = first.index === left ? left : first.index + first.segment.length;
  const to = last.index + last.segment.length === right ? right : last.index;
  const text = first.input.slice(from, to).trim();
  if (
    !/[\p{L}\p{N}]/u.test(text) ||
    !text.isWellFormed() ||
    overlappingSpan(formulas, passageOffset + from, to - from)
  ) {
    return undefined;
  }
  return text;
}

/** Text fragments require word boundaries in the full passage. */
export function textFragment(
  corpus: Corpus,
  position: number,
  length: number
): TextFragment | undefined {
  const { passage, offset } = containingPassage(corpus, position);
  const matchStart = position - offset;
  if (length <= 0 || matchStart + length > passage.length) return undefined;

  const words = wordBoundaries.segment(passage);
  const first = words.containing(matchStart);
  const last = words.containing(matchStart + length - 1);
  if (!first || !last) return undefined;

  const fragmentEnd = last.index + last.segment.length;
  const fragment = passage.slice(first.index, fragmentEnd);
  if (
    !fragment.trim() ||
    !fragment.isWellFormed() ||
    overlappingSpan(corpus.formulas, offset + first.index, fragment.length)
  ) {
    return undefined;
  }
  const prefix = fragmentContext(
    words,
    Math.max(0, first.index - FRAGMENT_CONTEXT_RADIUS),
    first.index,
    offset,
    corpus.formulas
  );
  const suffix = fragmentContext(
    words,
    fragmentEnd,
    Math.min(passage.length, fragmentEnd + FRAGMENT_CONTEXT_RADIUS),
    offset,
    corpus.formulas
  );
  return { text: fragment, prefix, suffix };
}
