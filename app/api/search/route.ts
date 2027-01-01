import { NextResponse } from "next/server";
import { getPhraseCorpus, isEmptyPhraseCorpus } from "@/lib/search/corpus-store";
import { passageDestination } from "@/lib/search/passage-navigation";
import { searchPhrases } from "@/lib/search/phrase";
import { normalizePhraseQuery } from "@/lib/search/phrase-query";
import { normalizeSearchQuery } from "@/lib/search/query";

// Dynamic (reads ?q). The title tier answers in the browser; this endpoint is
// the one that can reach a phrase buried in an article's prose.
export const dynamic = "force-dynamic";

/** The corpus only changes when a deployment does, so the CDN can answer
 *  repeats of a popular query without touching a function. */
export const SEARCH_CACHE_CONTROL = "public, s-maxage=86400, stale-while-revalidate=604800";

const DEFAULT_LIMIT = 20;
const MAX_LIMIT = 50;

function parseLimit(raw: string | null): number {
  if (!raw?.trim()) return DEFAULT_LIMIT;
  const value = Number(raw);
  if (!Number.isFinite(value)) return DEFAULT_LIMIT;
  return Math.min(MAX_LIMIT, Math.max(1, Math.trunc(value)));
}

function hasRepeatedParam(searchParams: URLSearchParams, key: string): boolean {
  return searchParams.getAll(key).length > 1;
}

export async function GET(request: Request): Promise<NextResponse> {
  const { searchParams } = new URL(request.url);
  if (hasRepeatedParam(searchParams, "q") || hasRepeatedParam(searchParams, "limit")) {
    return NextResponse.json(
      { error: "Duplicate query parameter" },
      { status: 400, headers: { "Cache-Control": "private, no-store" } }
    );
  }
  const query = normalizeSearchQuery(searchParams.get("q") ?? "");
  if (!normalizePhraseQuery(query)) {
    return NextResponse.json(
      { query, hits: [] },
      { headers: { "Cache-Control": SEARCH_CACHE_CONTROL } }
    );
  }
  const limit = parseLimit(searchParams.get("limit"));

  const phraseCorpus = await getPhraseCorpus();
  if (isEmptyPhraseCorpus(phraseCorpus)) {
    return NextResponse.json(
      { query, hits: [], bodyAvailable: false },
      { headers: { "Cache-Control": "private, no-store" } }
    );
  }
  const { corpus, docs } = phraseCorpus;
  const hits = searchPhrases(corpus, docs, query, limit).map(
    ({ fragment, imageLocation, ...hit }) => {
      const { href } = passageDestination({
        url: hit.url,
        formulaSectionId: hit.formulaSectionId,
        imageLocation,
        fragment,
      });
      return href === hit.url ? hit : { ...hit, passageHash: href.slice(href.indexOf("#")) };
    }
  );

  return NextResponse.json({ query, hits }, { headers: { "Cache-Control": SEARCH_CACHE_CONTROL } });
}
