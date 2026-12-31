import type { Options } from "minisearch";
import type { PackedIndex } from "./packed-index";
import { tokenize } from "./tokenize";

/** Bumped for incompatible changes, so an older artifact is ignored rather
 *  than misread. Optional display fields can be absent in cached indexes. */
export const SEARCH_INDEX_VERSION = 2;

export const SEARCH_INDEX_URL = "/search-index.json";

/** Display metadata for one searchable item, parallel to the MiniSearch id. */
export interface SearchDoc {
  /** title */
  t: string;
  /** subtitle (English title, or an entity's descriptor) */
  s: string;
  /** url */
  u: string;
  /** section — the knowledge domain this belongs to */
  c: string;
  /** kind — the content type, e.g. "thinker" / "knowledgeBase" */
  k: string;
  /** Standalone display description for an interactive result. */
  d?: string;
  /** This result can be located by article URL in the graph. Absent in older indexes. */
  g?: 1;
}

export interface SearchIndexArtifact {
  v: number;
  docs: SearchDoc[];
  index: PackedIndex;
}

interface IndexedFields {
  id: number;
  title: string;
  text: string;
}

/**
 * Shared by the build-time generator and every consumer. `MiniSearch.loadJSON`
 * must be handed the same options the index was built with — in particular the
 * same `tokenize`, or queries tokenize differently from the index and silently
 * return nothing.
 *
 * `storeFields` is deliberately empty: the display metadata lives in the compact
 * `docs` array instead, and `packed-index.ts` refuses an index that has any.
 */
export const SEARCH_INDEX_OPTIONS: Options<IndexedFields> = {
  fields: ["title", "text"],
  storeFields: [],
  tokenize,
  searchOptions: {
    boost: { title: 3 },
    prefix: true,
    combineWith: "AND",
  },
};
