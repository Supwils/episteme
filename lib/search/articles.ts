/**
 * Single enumeration of every prose article that has a real route, shared by
 * the generators that must not drift from each other (`gen-links`,
 * `gen-search-index`) and by the dev-time fallback in /api/search. A slug is
 * only emitted when the section it lives in is actually routable — an
 * `app/<domain>/<section>/[slug]/page.tsx` exists — so a generated URL can
 * never 404.
 *
 * SERVER AND BUILD ONLY. Reads `content/` and `app/` from `process.cwd()`; the
 * `app/` probe means this cannot run inside a deployed function, where the app
 * sources have been compiled away. Production reads the generated corpus.
 */
import { readFileSync } from "node:fs";
import matter from "gray-matter";
import { collectArticleSources, type ArticleSource } from "./article-sources";
import { extractHeadings } from "./extract";
import { authorSummary } from "../content-utils";

export interface Article {
  domain: string;
  section: string;
  slug: string;
  url: string;
  title: string;
  /** English title from `title_en` / `titleEn` frontmatter; "" when absent. The
   *  search subtitle for engine-driven / frontier / math articles reads this
   *  directly, which is why those domains need no separate generated mirror. */
  titleEn: string;
  /** Additional title-index terms, kept out of result display and wiki keys. */
  searchAliases?: string[];
  summary?: string;
  updated?: string;
  status?: string;
  /** Raw markdown body, frontmatter removed. */
  body: string;
  /** Level 2–3 section headings, the topical signal the search index leans on. */
  headings: string[];
  /** Wiki-link keys that should resolve to this article (slug, plus aliases). */
  keys: string[];
  tags: string[];
  relations: string[];
}

const str = (value: unknown): string => (typeof value === "string" ? value : "");

function updatedDate(data: Record<string, unknown>): string {
  return data.updated instanceof Date ? data.updated.toISOString().slice(0, 10) : str(data.updated);
}

const RELATION_KEYS = [
  "related",
  "relatedTheories",
  "relatedTheorists",
  "related_thinkers",
  "relatedPhenomena",
  "keyFigures",
  "key_figures",
] as const;

const stringList = (value: unknown): string[] =>
  Array.isArray(value)
    ? value.filter((entry): entry is string => typeof entry === "string" && entry.trim() !== "")
    : [];

function articleRelations(data: Record<string, unknown>): string[] {
  return [
    ...new Set(RELATION_KEYS.flatMap((key) => stringList(data[key]).map((ref) => ref.trim()))),
  ];
}

/** English title, tolerating both frontmatter spellings the content uses:
 *  `title_en` (1030 files) and `titleEn` (512 files). Reading only one drops the
 *  search subtitle for the other half — a real regression the mirror had. */
export const englishTitle = (data: Record<string, unknown>): string =>
  str(data.title_en) || str(data.titleEn);

/** Build inputs must fail loudly; a partial record would poison every derived index. */
export function readArticleSource(source: ArticleSource): Article {
  let parsed: ReturnType<typeof matter>;
  try {
    parsed = matter(readFileSync(source.file, "utf8"), {});
  } catch (cause) {
    throw new Error(`Failed to parse public article: ${source.file}`, { cause });
  }
  const data = parsed.data as Record<string, unknown>;
  const searchAliases = [str(data.latinName), ...stringList(data.aliases)]
    .map((alias) => alias.trim())
    .filter(Boolean);
  return {
    domain: source.domain,
    section: source.section,
    slug: source.slug,
    url: source.url,
    title: str(data.title) || source.keys.at(-1)!,
    titleEn: englishTitle(data),
    searchAliases: searchAliases.length ? searchAliases : undefined,
    summary: authorSummary(data),
    updated: updatedDate(data),
    status: str(data.status),
    body: parsed.content,
    headings: extractHeadings(parsed.content, source.url),
    keys: source.keys,
    tags: stringList(data.tags),
    relations: articleRelations(data),
  };
}

export function collectArticles(): Article[] {
  return collectArticleSources().map(readArticleSource);
}
