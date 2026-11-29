import { isSafeInternalPath } from "@/lib/urls";
import { locate, snippet, type Corpus } from "./corpus";
import { MIN_HAN_QUERY, MIN_LATIN_QUERY, normalizePhraseQuery } from "./phrase-query";
import { tokenize } from "./tokenize";
import type { SearchDoc } from "./types";

export { MIN_HAN_QUERY, MIN_LATIN_QUERY };

const SNIPPET_RADIUS = 40;

export interface PhraseHit {
  graphAvailable?: boolean;
  title: string;
  url: string;
  section: string;
  kind: string;
  snippet: string;
  /** Where the match starts inside `snippet`, for highlighting. */
  matchStart: number;
  /** How many characters at `matchStart` are the match. A partial hit is one bigram. */
  matchLength: number;
  occurrences: number;
  /** False when the phrase itself was absent and the query was matched by parts. */
  exact: boolean;
  /** Fraction of the query's bigrams present in the article; 1 for exact hits. */
  coverage: number;
}

/**
 * Latin letters folded to lower case, everything else untouched. ASCII folding
 * keeps every character at its original offset, so a hit found in the folded
 * view can be cut from the original text for the snippet. Full Unicode
 * `toLowerCase` cannot promise that (İ becomes two code units).
 */
export function foldAsciiCase(text: string): string {
  return text.replace(/[A-Z]+/g, (run) => run.toLowerCase());
}

interface NormalizedSpan {
  sourceStart: number;
  sourceEnd: number;
  viewEnd: number;
}

interface NormalizedDocument {
  sourceStart: number;
  text: string;
  spanStarts: number[];
  spans: NormalizedSpan[];
}

interface PhraseText {
  text: string;
  normalized: NormalizedDocument[];
}

const phraseTexts = new WeakMap<Corpus, PhraseText>();

function phraseText(corpus: Corpus): PhraseText {
  const cached = phraseTexts.get(corpus);
  if (cached) return cached;
  const normalized: NormalizedDocument[] = [];
  let graphemes: Intl.Segmenter | undefined;
  for (const [document, start] of corpus.offsets.entries()) {
    const body = corpus.text.slice(start, corpus.offsets[document + 1]);
    const canonical = body.normalize("NFC");
    if (canonical === body) continue;
    graphemes ??= new Intl.Segmenter("und", { granularity: "grapheme" });
    const spanStarts: number[] = [];
    const spans: NormalizedSpan[] = [];
    let shift = 0;
    for (const { index, segment } of graphemes.segment(body)) {
      const composed = segment.normalize("NFC");
      if (segment === composed) continue;
      const sourceStart = start + index;
      const sourceEnd = sourceStart + segment.length;
      const viewStart = index + shift;
      spanStarts.push(viewStart);
      spans.push({ sourceStart, sourceEnd, viewEnd: viewStart + composed.length });
      shift += composed.length - segment.length;
    }
    normalized.push({ sourceStart: start, text: foldAsciiCase(canonical), spanStarts, spans });
  }
  // Keep the original searchable view. Only the few affected articles need an NFC view.
  const view = { text: foldAsciiCase(corpus.text), normalized };
  phraseTexts.set(corpus, view);
  return view;
}

function originalIndex(view: NormalizedDocument, position: number, end = false): number {
  const index = locate(view.spanStarts, position);
  const span = view.spans[index];
  const start = view.spanStarts[index];
  if (!span || start === undefined || position < start) return view.sourceStart + position;
  if (position === start) return span.sourceStart;
  // A hit that covers part of a changed grapheme highlights its full original spelling.
  if (position < span.viewEnd) return end ? span.sourceEnd : span.sourceStart;
  return span.sourceEnd + position - span.viewEnd;
}

/** Every position of `needle` in `haystack`. */
function* positions(haystack: string, needle: string): Generator<number> {
  let from = 0;
  let at: number;
  while ((at = haystack.indexOf(needle, from)) !== -1) {
    yield at;
    from = at + needle.length;
  }
}

function* phrasePositions(view: PhraseText, needle: string) {
  const normalized = new Map<number, number>();
  for (const document of view.normalized) {
    for (const position of positions(document.text, needle)) {
      const end = position + needle.length;
      const lastSpan = locate(document.spanStarts, end - 1);
      const span = document.spans[lastSpan];
      // The full raw scan already sees matches that do not touch a changed grapheme.
      if (!span || document.spanStarts[lastSpan]! >= end || span.viewEnd <= position) continue;
      const at = originalIndex(document, position);
      const length = originalIndex(document, end, true) - at;
      normalized.set(at, Math.max(normalized.get(at) ?? 0, length));
    }
  }
  const additional = normalized.entries();
  let next = additional.next().value;
  for (const at of positions(view.text, needle)) {
    while (next && next[0] < at) {
      yield { at: next[0], length: next[1] };
      next = additional.next().value;
    }
    if (next?.[0] === at) {
      yield { at, length: Math.max(needle.length, next[1]) };
      next = additional.next().value;
    } else {
      yield { at, length: needle.length };
    }
  }
  while (next) {
    yield { at: next[0], length: next[1] };
    next = additional.next().value;
  }
}

/** An article sharing fewer than this many of the query's bigrams is a
 *  coincidence, not an answer. */
export const MIN_BIGRAM_COVERAGE = 0.6;

interface Match {
  document: number;
  exact: boolean;
  first: number;
  /** Length of the term found at `first`. */
  firstLength: number;
  occurrences: number;
  coverage: number;
}

function exactMatches(corpus: Corpus, query: string): Map<number, Match> {
  const byDocument = new Map<number, Match>();
  for (const { at, length } of phrasePositions(phraseText(corpus), foldAsciiCase(query))) {
    const document = locate(corpus.offsets, at);
    const nextDocument = corpus.offsets[document + 1];
    if (nextDocument !== undefined && at + length >= nextDocument) continue;
    const existing = byDocument.get(document);
    if (existing) existing.occurrences += 1;
    else
      byDocument.set(document, {
        document,
        exact: true,
        first: at,
        firstLength: length,
        occurrences: 1,
        coverage: 1,
      });
  }
  return byDocument;
}

/** A lone Han character or a two-letter fragment occurs in most articles, so it
 *  adds noise and one more full-corpus scan without telling articles apart. */
function isInformativeTerm(term: string): boolean {
  const length = [...term].length;
  return length >= (/\p{Script=Han}/u.test(term) ? MIN_HAN_QUERY : MIN_LATIN_QUERY);
}

/**
 * Articles covering most of the query's bigrams, for when the phrase never
 * occurs verbatim. Demanding *every* bigram would be barely weaker than exact
 * matching — one misremembered word breaks a junction bigram — so articles are
 * scored by how much of the query they contain.
 *
 * Each bigram costs one ~1ms scan of the corpus, so a handful of them is still
 * far cheaper than the 36MB full-text index this tier exists to avoid.
 */
export const MAX_BIGRAM_TERMS = 16;

function bigramMatches(
  corpus: Corpus,
  query: string,
  inFallbackSection: (document: number) => boolean
): Map<number, Match> {
  const terms = [...new Set(tokenize(query))].filter(isInformativeTerm).slice(0, MAX_BIGRAM_TERMS);
  // A lone term identical to the phrase cannot find a new candidate.
  if (terms.length === 0 || (terms.length === 1 && terms[0] === foldAsciiCase(query))) {
    return new Map();
  }

  const view = phraseText(corpus);
  const byDocument = new Map<number, Match>();
  for (const term of terms) {
    const seen = new Set<number>();
    for (const { at, length } of phrasePositions(view, term)) {
      const document = locate(corpus.offsets, at);
      if (!inFallbackSection(document)) continue;
      const existing = byDocument.get(document);
      if (existing) {
        existing.occurrences += 1;
        if (at < existing.first) {
          existing.first = at;
          existing.firstLength = length;
        }
        if (!seen.has(document)) existing.coverage += 1;
      } else {
        byDocument.set(document, {
          document,
          exact: false,
          first: at,
          firstLength: length,
          occurrences: 1,
          coverage: 1,
        });
      }
      seen.add(document);
    }
  }

  const matches = new Map<number, Match>();
  for (const [document, match] of byDocument) {
    match.coverage /= terms.length;
    if (match.coverage >= MIN_BIGRAM_COVERAGE) matches.set(document, match);
  }
  return matches;
}

export interface PhraseSearchOptions {
  /** Only articles in this section are returned; applied before `limit`. */
  section?: string;
  offset?: number;
  /** URLs to leave out (already answered by another tier); applied before `limit`. */
  exclude?: ReadonlySet<string>;
}

export interface PhraseSearchPage {
  hits: PhraseHit[];
  /** Uncapped counts for every section, independent of the selected section. */
  sectionCounts: Map<string, number>;
}

function searchCorpus(
  corpus: Corpus,
  docs: readonly SearchDoc[],
  query: string,
  limit: number,
  options: PhraseSearchOptions,
  fallbackBySection: boolean
): PhraseSearchPage {
  const trimmed = normalizePhraseQuery(query);
  if (!trimmed) return { hits: [], sectionCounts: new Map() };

  const available = (document: number): boolean => {
    const doc = docs[document];
    return Boolean(doc && isSafeInternalPath(doc.u) && !options.exclude?.has(doc.u));
  };
  const exact = [...exactMatches(corpus, trimmed).values()].filter(({ document }) =>
    available(document)
  );
  // A section falls back only when it has no exact match left after title deduplication.
  const exactSections = new Set(exact.map(({ document }) => docs[document]!.c));
  const inFallbackSection = (document: number): boolean => {
    const doc = docs[document];
    return Boolean(doc && !exactSections.has(doc.c) && !options.exclude?.has(doc.u));
  };
  const hasFallbackSection =
    exact.length === 0 ||
    (fallbackBySection &&
      docs.some((_, document) => inFallbackSection(document) && available(document)));
  const partial = hasFallbackSection
    ? [...bigramMatches(corpus, trimmed, inFallbackSection).values()].filter(({ document }) =>
        available(document)
      )
    : [];

  const sectionCounts = new Map<string, number>();
  const eligible: Match[] = [];
  for (const match of [...exact, ...partial]) {
    const section = docs[match.document]!.c;
    sectionCounts.set(section, (sectionCounts.get(section) ?? 0) + 1);
    if (!options.section || section === options.section) eligible.push(match);
  }

  const offset = options.offset ?? 0;
  const hits = eligible
    .sort(
      (a, b) =>
        Number(b.exact) - Number(a.exact) ||
        b.coverage - a.coverage ||
        b.occurrences - a.occurrences ||
        a.first - b.first
    )
    .slice(offset, offset + limit)
    .flatMap((match) => {
      const doc = docs[match.document]!;
      const length = match.firstLength;
      const context = snippet(corpus, match.first, length, SNIPPET_RADIUS);
      return [
        {
          title: doc.t,
          url: doc.u,
          section: doc.c,
          kind: doc.k,
          graphAvailable: doc.g === 1,
          snippet: context.text,
          matchStart: context.matchStart,
          matchLength: length,
          occurrences: match.occurrences,
          exact: match.exact,
          coverage: match.coverage,
        },
      ];
    });
  return { hits, sectionCounts };
}

export function searchPhrasePage(
  corpus: Corpus,
  docs: readonly SearchDoc[],
  query: string,
  limit: number,
  options: PhraseSearchOptions = {}
): PhraseSearchPage {
  return searchCorpus(corpus, docs, query, limit, options, true);
}

export function searchPhrases(
  corpus: Corpus,
  docs: readonly SearchDoc[],
  query: string,
  limit: number
): PhraseHit[] {
  return searchCorpus(corpus, docs, query, limit, {}, false).hits;
}
