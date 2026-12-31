/**
 * Builds both tiers of knowledge search from articles. The body tier also
 * reads the generated image manifest for visible captions.
 *
 *   public/search-index.json      tier 1 — bigram MiniSearch over titles and
 *     section headings. Loaded in a Worker, answers as the reader types. ~650KB
 *     brotli; postings are gap-coded, see lib/search/packed-index.ts.
 *   generated/corpus.txt          tier 2 — article prose as one string.
 *   generated/corpus-meta.json    tier 2 — where each article starts, plus the
 *     metadata needed to render a hit.
 *
 * Tier 2 is regenerated on every build and is not committed: 10MB of prose in
 * git would grow the history by that much on every content change. Tier 1 is
 * committed, like the other generated indexes, so `pnpm dev` and the unit tests
 * work without a build.
 *
 * Run: pnpm gen-search-index
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import MiniSearch from "minisearch";
import { collectArticles, type Article } from "../lib/search/articles";
import { articleType, SECTION_BY_DOMAIN } from "../lib/search/article-meta";
import { collectEntityDocuments } from "../lib/search-index";
import { extractArticleSearchBody } from "../lib/search/extract";
import {
  buildArticleCorpus,
  PHRASE_CORPUS_VERSION,
  type SearchableBody,
} from "../lib/search/corpus";
import { COGNITIVE_NODES } from "../lib/cognitive-nodes";
import { resolveNodeUrl } from "../subjects/knowledge-graph/components/detail-panel/constants";
import { packIndex } from "../lib/search/packed-index";
import {
  SEARCH_INDEX_OPTIONS,
  SEARCH_INDEX_VERSION,
  type SearchDoc,
  type SearchIndexArtifact,
} from "../lib/search/types";

const ROOT = process.cwd();
const OUT_INDEX = join(ROOT, "public", "search-index.json");
const GENERATED = join(ROOT, "generated");
const OUT_CORPUS = join(GENERATED, "corpus.txt");
const OUT_CORPUS_META = join(GENERATED, "corpus-meta.json");
const OUT_STATS = join(GENERATED, "search-stats.json");

interface Indexed {
  id: number;
  title: string;
  text: string;
}

/**
 * Tier 1 must grow with the number of documents, not with their length: the
 * artifact is fetched whole into a Worker and has a hard size budget. Two rules
 * bound each article's contribution.
 *
 * 1. Structural headings are dropped. "参考文献" / "跨域连接" / "延伸阅读" appear in
 *    almost every article, so their bigrams carried posting lists thousands of
 *    entries long while being useless as queries — a search for 参考文献 matching
 *    2300 articles is noise, not recall. The cut is by document frequency rather
 *    than a hand-written list, so a new domain template's boilerplate is excluded
 *    automatically as the corpus grows.
 * 2. What survives is deduplicated and truncated to a character budget. Heading
 *    text also lives in the tier-2 prose corpus, so an article stays reachable by
 *    its later sections on /search; the budget only bounds what answers instantly
 *    while typing.
 */
const HEADING_STOPWORD_RATIO = 0.015;
const HEADING_STOPWORD_FLOOR = 20;
// 2026-10-29 the title index was 722303 bytes brotli, past decision 14's 720 KB
// watch line and under the 800 KB hard cap. Heading text stays in the tier-2
// corpus, so later sections remain phrase-searchable. The instant index keeps
// only the earliest distinctive headings. Do not raise the hard cap for this.
const HEADING_CHAR_BUDGET = 40;

function countByDomain(articles: Article[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const article of articles) counts[article.domain] = (counts[article.domain] ?? 0) + 1;
  return Object.fromEntries(Object.entries(counts).sort(([a], [b]) => a.localeCompare(b)));
}

function buildHeadingSelector(articles: Article[]): {
  select: (article: Article) => string;
  stopwords: string[];
} {
  const documentFrequency = new Map<string, number>();
  for (const article of articles) {
    for (const heading of new Set(article.headings.map((h) => h.trim()).filter(Boolean))) {
      documentFrequency.set(heading, (documentFrequency.get(heading) ?? 0) + 1);
    }
  }
  const threshold = Math.max(
    HEADING_STOPWORD_FLOOR,
    Math.round(articles.length * HEADING_STOPWORD_RATIO)
  );
  const stopwords = [...documentFrequency]
    .filter(([, count]) => count >= threshold)
    .sort((a, b) => b[1] - a[1])
    .map(([heading]) => heading);
  const stopwordSet = new Set(stopwords);

  return {
    stopwords,
    select(article) {
      const kept: string[] = [];
      let used = 0;
      // A question-shaped title may never name its subject. Let the author's
      // first tag share the heading budget so that subject is still findable.
      const topic = article.tags[0]?.trim();
      const terms =
        topic && topic.length <= HEADING_CHAR_BUDGET && !article.title.includes(topic)
          ? [topic, ...article.headings]
          : article.headings;
      for (const heading of new Set(terms.map((h) => h.trim()))) {
        if (!heading || stopwordSet.has(heading)) continue;
        if (used + heading.length > HEADING_CHAR_BUDGET) break;
        kept.push(heading);
        used += heading.length;
      }
      return kept.join(" ");
    },
  };
}

async function main(): Promise<void> {
  const articles = collectArticles();

  // Entity documents (history figures, species, economists…) live in typed data
  // modules rather than MDX. Reuse the existing collectors so the new pipeline
  // never covers less than the one it replaces.
  const entities = await collectEntityDocuments();
  const curiosities = entities.filter((d) => d.id.startsWith("curiosity-"));
  const rest = entities.filter((d) => !d.id.startsWith("curiosity-"));
  const entityByUrl = new Map(rest.map((d) => [d.url, d]));

  const headings = buildHeadingSelector(articles);

  const docs: SearchDoc[] = [];
  const indexed: Indexed[] = [];
  const bodies: SearchableBody[] = [];
  const corpusDocs: SearchDoc[] = [];

  for (const article of articles) {
    const entity = entityByUrl.get(article.url);
    entityByUrl.delete(article.url);

    const doc: SearchDoc = {
      t: article.title,
      s: entity?.subtitle ?? article.titleEn,
      u: article.url,
      c: entity?.section ?? SECTION_BY_DOMAIN[article.domain] ?? article.domain,
      k: entity?.type ?? articleType(article),
    };
    const titleTerms = [doc.t, doc.s, entity?.aliases, ...(article.searchAliases ?? [])];
    if (doc.k === "species") titleTerms.push(article.titleEn);
    indexed.push({
      id: docs.length,
      // Aliases stay out of `s`: the subtitle is what the result row prints.
      title: [...new Set(titleTerms.filter(Boolean))].join(" "),
      text: headings.select(article),
    });
    docs.push(doc);

    corpusDocs.push(doc);
    bodies.push(extractArticleSearchBody(article));
  }

  // Whatever is left has no MDX prose: index its title and descriptor so the
  // reader can still reach it.
  for (const entity of entityByUrl.values()) {
    const doc: SearchDoc = {
      t: entity.title,
      s: entity.subtitle,
      u: entity.url,
      c: entity.section,
      k: entity.type,
      ...(entity.preview ? { d: entity.preview } : {}),
    };
    indexed.push({
      id: docs.length,
      title: [doc.t, doc.s, entity.aliases].filter(Boolean).join(" "),
      text: entity.content,
    });
    docs.push(doc);
  }

  // Curiosities must stay their own hits. Merging them onto article URLs
  // used to overwrite English subtitles with「奇趣知识」and drop the punchy title.
  for (const curiosity of curiosities) {
    const doc: SearchDoc = {
      t: curiosity.title,
      s: curiosity.subtitle,
      u: curiosity.url,
      c: curiosity.section,
      k: curiosity.type,
    };
    // Title-only MiniSearch: punchy hooks already live in `t`.
    // Indexing the 80-char detail slice blew the 800 KB brotli budget (decision #14).
    indexed.push({
      id: docs.length,
      title: doc.t,
      text: "",
    });
    docs.push(doc);
  }

  // The graph owns URL resolution. Ship only a capability bit with each hit;
  // both tiers share the same SearchDoc instance for a prose article.
  const graphUrls = new Set(COGNITIVE_NODES.map(resolveNodeUrl));
  for (const doc of docs) {
    if (doc.k !== "page" && doc.k !== "curiosity" && graphUrls.has(doc.u.split(/[?#]/)[0]!)) {
      doc.g = 1;
    }
  }
  const index = new MiniSearch<Indexed>(SEARCH_INDEX_OPTIONS);
  index.addAll(indexed);

  const artifact: SearchIndexArtifact = {
    v: SEARCH_INDEX_VERSION,
    docs,
    index: packIndex(index.toJSON()),
  };
  writeFileSync(OUT_INDEX, JSON.stringify(artifact));

  const corpus = buildArticleCorpus(bodies);
  mkdirSync(GENERATED, { recursive: true });
  writeFileSync(OUT_CORPUS, corpus.text);
  writeFileSync(
    OUT_CORPUS_META,
    JSON.stringify({
      v: PHRASE_CORPUS_VERSION,
      offsets: corpus.offsets,
      docs: corpusDocs,
      formulas: corpus.formulas,
      images: corpus.images,
    })
  );
  // Tiny committed snapshot the portal stats strip reads — keeps the homepage
  // numbers in lockstep with the index instead of drifting between content rounds.
  writeFileSync(
    OUT_STATS,
    JSON.stringify({
      v: SEARCH_INDEX_VERSION,
      documents: docs.length,
      articles: articles.length,
      entities: docs.length - articles.length,
      // Per-domain split of `articles`, so a domain's count and the site total
      // come from the same set and always add up.
      byDomain: countByDomain(articles),
    })
  );

  const indexBytes = readFileSync(OUT_INDEX).byteLength;
  console.log(
    `✅ search tier 1: ${docs.length} documents ` +
      `(${articles.length} articles + ${docs.length - articles.length} entities), ` +
      `${(indexBytes / 1024).toFixed(0)}KB\n` +
      `   heading budget: ${headings.stopwords.length} structural headings excluded ` +
      `(top: ${headings.stopwords.slice(0, 3).join(" / ")}), ` +
      `${HEADING_CHAR_BUDGET} chars kept per article\n` +
      `✅ search tier 2: ${corpusDocs.length} bodies, ` +
      `${(corpus.text.length / 1e6).toFixed(2)}M characters`
  );
}

void main();
