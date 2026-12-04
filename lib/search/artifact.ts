import { SEARCH_INDEX_URL, SEARCH_INDEX_VERSION, type SearchIndexArtifact } from "./types";

/** Shared by the classic worker and the main-thread fallback. Keep this loader
 * independent of `client.ts` so the worker cannot pull in its own launcher. */
export async function loadArtifact(signal?: AbortSignal): Promise<SearchIndexArtifact> {
  const response = await fetch(SEARCH_INDEX_URL, { signal });
  if (!response.ok) throw new Error(`search index request failed: ${response.status}`);

  const artifact = (await response.json()) as SearchIndexArtifact;
  if (artifact.v !== SEARCH_INDEX_VERSION) {
    throw new Error(`search index version ${artifact.v} != expected ${SEARCH_INDEX_VERSION}`);
  }
  return artifact;
}
