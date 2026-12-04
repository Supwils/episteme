import { isSafeInternalPath } from "@/lib/urls";
import {
  locate,
  overlappingSpan,
  PASSAGE_SEPARATOR,
  snippet,
  textFragment,
  type Corpus,
  type ImageLocation,
  type TextFragment,
} from "./corpus";
import { MIN_HAN_QUERY, MIN_LATIN_QUERY, normalizePhraseQuery } from "./phrase-query";
import { tokenizeWithCase } from "./tokenize";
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
  /** A formula may need a real section anchor. Null means only the article URL is known. */
  formulaSectionId?: string | null;
  imageLocation?: ImageLocation;
  /** Visible text and local context for navigation to the matching passage. */
  fragment?: TextFragment;
  occurrences: number;
  /** False when the phrase itself was absent and the query was matched by parts. */
  exact: boolean;
  /** Fraction of the query's bigrams present in the article; 1 for exact hits. */
  coverage: number;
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
    normalized.push({ sourceStart: start, text: canonical, spanStarts, spans });
  }
  // Keep the original searchable view. Only the few affected articles need an NFC view.
  const view = { text: corpus.text, normalized };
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

interface SearchTerm {
  text: string;
  pattern?: RegExp;
}

function searchTerm(text: string): SearchTerm {
  // Unicode ignoreCase uses simple case folding and reports source indices.
  // Uncased phrases (including Han-only queries) retain the literal fast path.
  if (!/\p{Cased}/u.test(text)) return { text };
  const literal = text.replace(/[.*+?^$${}()|[\]\\]/g, "\\$&");
  return { text, pattern: new RegExp(literal, "giu") };
}

function sameTerm(term: SearchTerm, candidate: string): boolean {
  if (!term.pattern) return term.text === candidate;
  return candidate.matchAll(term.pattern).next().value?.[0] === candidate;
}

/** Matches in this view, skipping overlaps unless scoring the visible excerpt. */
function* positions(haystack: string, { text, pattern }: SearchTerm, overlaps: boolean) {
  if (pattern) {
    const matcher = overlaps ? new RegExp(`(?=(${pattern.source}))`, pattern.flags) : pattern;
    for (const match of haystack.matchAll(matcher)) {
      yield { at: match.index, length: match[overlaps ? 1 : 0]!.length };
    }
    return;
  }
  let from = 0;
  let at: number;
  while ((at = haystack.indexOf(text, from)) !== -1) {
    yield { at, length: text.length };
    from = at + (overlaps ? 1 : text.length);
  }
}

function* phrasePositions(view: PhraseText, term: SearchTerm, overlaps = false) {
  const normalized = new Map<number, number>();
  for (const document of view.normalized) {
    for (const { at: position, length } of positions(document.text, term, overlaps)) {
      const end = position + length;
      const lastSpan = locate(document.spanStarts, end - 1);
      const span = document.spans[lastSpan];
      // The full raw scan already sees matches that do not touch a changed grapheme.
      if (!span || document.spanStarts[lastSpan]! >= end || span.viewEnd <= position) continue;
      const at = originalIndex(document, position);
      const sourceLength = originalIndex(document, end, true) - at;
      normalized.set(at, Math.max(normalized.get(at) ?? 0, sourceLength));
    }
  }
  const additional = normalized.entries();
  let next = additional.next().value;
  for (const { at, length } of positions(view.text, term, overlaps)) {
    while (next && next[0] < at) {
      yield { at: next[0], length: next[1] };
      next = additional.next().value;
    }
    if (next?.[0] === at) {
      yield { at, length: Math.max(length, next[1]) };
      next = additional.next().value;
    } else {
      yield { at, length };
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
  for (const { at, length } of phrasePositions(phraseText(corpus), searchTerm(query))) {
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

function fallbackTerms(query: string): SearchTerm[] {
  const terms: SearchTerm[] = [];
  for (const token of tokenizeWithCase(query)) {
    if (isInformativeTerm(token) && !terms.some((term) => sameTerm(term, token))) {
      terms.push(searchTerm(token));
      if (terms.length === MAX_BIGRAM_TERMS) break;
    }
  }
  // A lone term identical to the phrase cannot find a new candidate.
  if (terms.length === 1 && sameTerm(terms[0]!, query)) return [];
  return terms;
}

function bigramMatches(
  corpus: Corpus,
  terms: readonly SearchTerm[],
  inFallbackSection: (document: number) => boolean
): Map<number, Match> {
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

interface TermOccurrence {
  at: number;
  length: number;
  term: number;
}

/** Score distinct terms in the excerpt's context radius before rounding its edges to graphemes. */
function bestPartialExcerpt(corpus: Corpus, document: number, terms: readonly SearchTerm[]) {
  const offset = corpus.offsets[document]!;
  const text = corpus.text.slice(offset, corpus.offsets[document + 1]);
  const view = phraseText({ text, offsets: [0] });
  const occurrences: TermOccurrence[] = [];
  for (const [term, search] of terms.entries()) {
    for (const position of phrasePositions(view, search, true)) {
      occurrences.push({ ...position, term });
    }
  }
  occurrences.sort((a, b) => a.at - b.at);

  const nearbyTerms = new Set<number>();
  let passageStart = 0;
  let passageEnd = text.indexOf(PASSAGE_SEPARATOR);
  let left = 0;
  let highestScore = 0;
  let best: TermOccurrence | undefined;
  for (const candidate of occurrences) {
    while (passageEnd !== -1 && passageEnd < candidate.at) {
      passageStart = passageEnd + 1;
      passageEnd = text.indexOf(PASSAGE_SEPARATOR, passageStart);
    }
    const start = Math.max(passageStart, candidate.at - SNIPPET_RADIUS);
    const end = Math.min(
      passageEnd === -1 ? text.length : passageEnd,
      candidate.at + candidate.length + SNIPPET_RADIUS
    );
    while (occurrences[left]!.at < start) left++;

    nearbyTerms.clear();
    for (let i = left; i < occurrences.length && occurrences[i]!.at < end; i++) {
      const { at, length, term } = occurrences[i]!;
      if (at + length <= end) nearbyTerms.add(term);
    }
    if (nearbyTerms.size > highestScore) {
      best = candidate;
      highestScore = nearbyTerms.size;
      if (highestScore === terms.length) break;
    }
  }
  return best && { at: offset + best.at, length: best.length };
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
  mode: "page" | "overlay"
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
    (mode === "page" &&
      docs.some((_, document) => inFallbackSection(document) && available(document)));
  const terms = hasFallbackSection ? fallbackTerms(trimmed) : [];
  const partial = terms.length
    ? [...bigramMatches(corpus, terms, inFallbackSection).values()].filter(({ document }) =>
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
    .map((match): PhraseHit => {
      const doc = docs[match.document]!;
      const best =
        match.exact || terms.length === 1
          ? undefined
          : bestPartialExcerpt(corpus, match.document, terms);
      const at = best?.at ?? match.first;
      const length = best?.length ?? match.firstLength;
      const context = snippet(corpus, at, length, SNIPPET_RADIUS);
      const formula = overlappingSpan(corpus.formulas, at, length);
      const hit: PhraseHit = {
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
      };
      if (formula) {
        hit.formulaSectionId = formula[2] ?? null;
      } else {
        const image = overlappingSpan(corpus.images, at, length);
        if (image) hit.imageLocation = { caption: image[2], sectionId: image[3] };
        else hit.fragment = textFragment(corpus, at, length);
      }
      return hit;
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
  return searchCorpus(corpus, docs, query, limit, options, "page");
}

export function searchPhrases(
  corpus: Corpus,
  docs: readonly SearchDoc[],
  query: string,
  limit: number
): PhraseHit[] {
  return searchCorpus(corpus, docs, query, limit, {}, "overlay").hits;
}
