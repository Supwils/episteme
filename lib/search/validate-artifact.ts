import type { PackedIndex } from "./packed-index";
import { SEARCH_INDEX_VERSION, type SearchDoc, type SearchIndexArtifact } from "./types";

export function isSearchDoc(value: unknown): value is SearchDoc {
  if (!value || typeof value !== "object") return false;
  const { t, s, u, c, k } = value as Partial<SearchDoc>;
  return (
    typeof t === "string" &&
    typeof s === "string" &&
    typeof u === "string" &&
    typeof c === "string" &&
    typeof k === "string"
  );
}

export function validateSearchIndexArtifact(value: unknown): SearchIndexArtifact {
  if (!value || typeof value !== "object") throw new Error("invalid search index artifact");

  const { v, docs, index } = value as Partial<SearchIndexArtifact>;
  if (v !== SEARCH_INDEX_VERSION) {
    throw new Error(`search index version ${v} != expected ${SEARCH_INDEX_VERSION}`);
  }
  if (
    !Array.isArray(docs) ||
    !index ||
    typeof index !== "object" ||
    !("documentCount" in index) ||
    index.documentCount !== docs.length
  ) {
    throw new Error("invalid search index documents");
  }
  if (!docs.every(isSearchDoc)) {
    throw new Error("invalid search index document fields");
  }
  return { v, docs, index: index as PackedIndex };
}
