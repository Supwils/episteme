import type { ImageLocation, TextFragment } from "./corpus";
import { getPhraseCorpus, isEmptyPhraseCorpus } from "./corpus-store";
import { loadEngine, type SearchEngine } from "./engine";
import { searchPhrasePage } from "./phrase";
import { normalizePhraseQuery } from "./phrase-query";
import { normalizeSearchQuery } from "./query";
import { readTitleIndexArtifact } from "./read-title-index";

// Page both tiers together so a broad title match cannot bury matching passages.
export const TITLE_LIMIT = 12;
export const BODY_LIMIT = 20;

export interface ServerSearchResult {
  title: string;
  subtitle: string;
  url: string;
  section: string;
  kind: string;
  preview?: string;
  snippet?: string;
  matchStart?: number;
  matchLength?: number;
  formulaSectionId?: string | null;
  imageLocation?: ImageLocation;
  fragment?: TextFragment;
}

export interface DomainFacet {
  section: string;
  count: number;
}

export interface SearchPage {
  titleAvailable: boolean;
  bodyAvailable: boolean;
  titleResults: ServerSearchResult[];
  bodyResults: ServerSearchResult[];
  facets: DomainFacet[];
  /** Every match in scope (the selected domain, or all of them); the result
   *  lists are capped, this is not. */
  total: number;
  pageCount: number;
  titleTotal: number;
}

const EMPTY: SearchPage = {
  titleAvailable: true,
  bodyAvailable: true,
  titleResults: [],
  bodyResults: [],
  facets: [],
  total: 0,
  pageCount: 1,
  titleTotal: 0,
};

/** MiniSearch scores every match anyway; asking for all of them only costs the
 *  mapping, and lets the domain filter and the facet counts see past the cap. */
const ALL_TITLE_HITS = Number.MAX_SAFE_INTEGER;

let engine: SearchEngine | null = null;

/** The same artifact the browser fetches, read from disk so /search can render
 *  on the server and be shared, crawled and linked. */
function getTitleEngine(): SearchEngine | null {
  if (engine) return engine;
  try {
    engine = loadEngine(readTitleIndexArtifact());
  } catch (error) {
    console.error("[search] title index unavailable:", error);
    // A temporary read failure must not disable title search for this process.
    engine = null;
  }
  return engine;
}

export async function searchEverything(
  query: string,
  domain?: string,
  page = 1
): Promise<SearchPage> {
  const trimmed = normalizeSearchQuery(query);
  if (!trimmed) return EMPTY;

  const titleEngine = getTitleEngine();
  const allTitleHits = titleEngine?.search(trimmed, ALL_TITLE_HITS) ?? [];
  const phraseCorpus = normalizePhraseQuery(trimmed) ? await getPhraseCorpus() : null;

  // A curiosity can link to an article without matching its title or headings.
  // Only article hits should hide passages at the same URL.
  const body = phraseCorpus
    ? searchPhrasePage(phraseCorpus.corpus, phraseCorpus.docs, trimmed, BODY_LIMIT, {
        section: domain,
        offset: (page - 1) * BODY_LIMIT,
        exclude: new Set(
          allTitleHits.filter((hit) => hit.kind !== "curiosity").map((hit) => hit.url)
        ),
      })
    : { hits: [], sectionCounts: new Map<string, number>() };

  // Facets describe the whole query, so narrowing to one domain still shows what
  // the other domains hold.
  const counts = new Map(body.sectionCounts);
  for (const hit of allTitleHits) {
    counts.set(hit.section, (counts.get(hit.section) ?? 0) + 1);
  }
  const facets = [...counts.entries()]
    .map(([section, count]) => ({ section, count }))
    .sort((a, b) => b.count - a.count || a.section.localeCompare(b.section));

  const titleInScope = domain ? allTitleHits.filter((hit) => hit.section === domain) : allTitleHits;
  const total = domain
    ? (counts.get(domain) ?? 0)
    : facets.reduce((sum, facet) => sum + facet.count, 0);

  return {
    titleAvailable: titleEngine !== null,
    bodyAvailable: phraseCorpus === null || !isEmptyPhraseCorpus(phraseCorpus),
    titleResults: titleInScope.slice((page - 1) * TITLE_LIMIT, page * TITLE_LIMIT),
    bodyResults: body.hits.map((hit) => ({ ...hit, subtitle: "" })),
    facets,
    total,
    titleTotal: titleInScope.length,
    pageCount: Math.max(
      1,
      Math.ceil(titleInScope.length / TITLE_LIMIT),
      Math.ceil((total - titleInScope.length) / BODY_LIMIT)
    ),
  };
}
