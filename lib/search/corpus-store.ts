import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  buildArticleCorpus,
  PASSAGE_SEPARATOR,
  PHRASE_CORPUS_VERSION,
  type Corpus,
  type FormulaSpan,
  type ImageSpan,
} from "./corpus";
import { extractArticleSearchBody } from "./extract";
import type { SearchDoc } from "./types";
import { isSearchDoc } from "./validate-artifact";

export interface PhraseCorpus {
  corpus: Corpus;
  docs: SearchDoc[];
}

const GENERATED = join(process.cwd(), "generated");

function validOptionalSection(section: unknown[]): boolean {
  return (
    section.length === 0 ||
    (section.length === 1 &&
      typeof section[0] === "string" &&
      Boolean(section[0]) &&
      !/[^\w\u4e00-\u9fff-]/.test(section[0]))
  );
}

function validImageLocation([caption, ...section]: unknown[]): boolean {
  return (
    (caption === null ||
      (typeof caption === "string" &&
        !!caption.trim() &&
        caption.isWellFormed() &&
        !caption.includes("\n") &&
        !caption.includes(PASSAGE_SEPARATOR))) &&
    validOptionalSection(section)
  );
}

function parseSpans<T extends FormulaSpan | ImageSpan>(
  value: unknown,
  text: string,
  kind: "formula" | "image",
  validLocation: (location: unknown[]) => boolean
): T[] {
  if (!Array.isArray(value)) throw new Error(`invalid corpus ${kind} spans`);
  let previousEnd = 0;
  for (const span of value) {
    if (!Array.isArray(span)) throw new Error(`invalid corpus ${kind} span`);
    const [start, end, ...location] = span;
    if (
      !Number.isSafeInteger(start) ||
      !Number.isSafeInteger(end) ||
      start < previousEnd ||
      end <= start ||
      end > text.length ||
      !validLocation(location)
    ) {
      throw new Error(`invalid corpus ${kind} span`);
    }
    const contents = text.slice(start, end);
    if (
      !contents.isWellFormed() ||
      contents.includes("\n") ||
      contents.includes(PASSAGE_SEPARATOR)
    ) {
      throw new Error(`invalid corpus ${kind} span`);
    }
    previousEnd = end;
  }
  return value as T[];
}

/** Fast path: the artifact `pnpm gen-search-index` writes during `prebuild`.
 *  ~60ms for 10M characters, versus ~560ms to rebuild it from `content/`. */
export function parsePhraseCorpusArtifact(text: string, metaJson: string): PhraseCorpus {
  const meta = JSON.parse(metaJson) as {
    v?: unknown;
    offsets?: unknown;
    docs?: unknown;
    formulas?: unknown;
    images?: unknown;
  };
  if (!meta || !Array.isArray(meta.offsets) || !Array.isArray(meta.docs)) {
    throw new Error("invalid corpus meta");
  }
  if (meta.v !== PHRASE_CORPUS_VERSION) {
    throw new Error(`invalid corpus meta version; expected ${PHRASE_CORPUS_VERSION}`);
  }
  if (meta.offsets.length !== meta.docs.length) {
    throw new Error("corpus offsets/docs length mismatch");
  }
  if (!meta.docs.every(isSearchDoc)) {
    throw new Error("invalid corpus document fields");
  }

  // buildCorpus separates each body with a newline and uses UTF-16 string offsets.
  let nextOffset: number | null = 0;
  for (const offset of meta.offsets) {
    if (nextOffset === null || offset !== nextOffset) throw new Error("invalid corpus offsets");
    const separator = text.indexOf("\n", nextOffset);
    nextOffset = separator === -1 ? null : separator + 1;
  }
  if (meta.offsets.length === 0 ? text.length !== 0 : nextOffset !== null) {
    throw new Error("invalid corpus offsets");
  }
  return {
    corpus: {
      text,
      offsets: meta.offsets as number[],
      formulas: parseSpans<FormulaSpan>(meta.formulas, text, "formula", validOptionalSection),
      images: parseSpans<ImageSpan>(meta.images, text, "image", validImageLocation),
    },
    docs: meta.docs,
  };
}

function fromArtifact(): PhraseCorpus {
  return parsePhraseCorpusArtifact(
    readFileSync(join(GENERATED, "corpus.txt"), "utf-8"),
    readFileSync(join(GENERATED, "corpus-meta.json"), "utf-8")
  );
}

/** Dev path: `generated/` is gitignored, so a fresh clone running `pnpm dev`
 *  has no artifact. Rebuilding from source produces a byte-identical corpus.
 *  Only viable outside a deployed function, where `app/` still exists on disk. */
async function fromContent(): Promise<PhraseCorpus> {
  const { collectArticles } = await import("./articles");
  const { toCorpusSearchDoc } = await import("./article-meta");
  const { readTitleIndexArtifact } = await import("./read-title-index");
  const articles = collectArticles();
  const indexedByUrl = new Map<string, SearchDoc>();
  try {
    for (const doc of readTitleIndexArtifact().docs) {
      // A trivia card can point to the same article while keeping its own title and kind.
      if (doc.k !== "curiosity") indexedByUrl.set(doc.u, doc);
    }
  } catch {
    // Source passages are still searchable before the title index is available.
  }
  return {
    corpus: buildArticleCorpus(articles.map(extractArticleSearchBody)),
    docs: articles.map((article) => toCorpusSearchDoc(article, indexedByUrl.get(article.url))),
  };
}

const EMPTY: PhraseCorpus = { corpus: { text: "", offsets: [] }, docs: [] };

let cached: Promise<PhraseCorpus> | null = null;

export function isEmptyPhraseCorpus(value: PhraseCorpus): boolean {
  return value.docs.length === 0 && value.corpus.text.length === 0;
}

async function load(): Promise<PhraseCorpus> {
  try {
    return fromArtifact();
  } catch {
    try {
      return await fromContent();
    } catch (error) {
      // An empty corpus degrades body search to nothing; a throw would take the
      // whole search endpoint down. Production smoke tests catch the difference.
      console.error("[search] no phrase corpus available:", error);
      return EMPTY;
    }
  }
}

/** Loaded once per process. Fluid Compute reuses instances, so warm requests
 *  pay nothing and a cold one pays the ~60ms read. A failed empty fallback is
 *  not remembered — the next request may find a freshly generated artifact. */
export function getPhraseCorpus(): Promise<PhraseCorpus> {
  if (!cached) {
    const pending = load().then((result) => {
      if (isEmptyPhraseCorpus(result) && cached === pending) cached = null;
      return result;
    });
    cached = pending;
  }
  return cached;
}
