import { readFileSync } from "node:fs";
import matter from "gray-matter";
import { collectArticleSources, type ArticleSource } from "../../lib/search/article-sources.ts";
import type { AuditArticle, CheckResult } from "./types.ts";
import { checkInventoryCoverage } from "./coverage.ts";

export type ContentPolicy = "structured" | "frontier" | "legacy";

// These collections predate the universal metadata and editorial structure.
// Syntax, non-empty bodies and shared prose/link checks still apply; legacy
// depth requirements remain in the existing per-loader contracts.
export const LEGACY_COLLECTIONS: Readonly<Record<string, string>> = {
  "cosmology/dialogues": "Legacy dialogue metadata has participants but no publication fields.",
  "cosmology/knowledge-base": "Legacy nested knowledge base.",
  "human-history/knowledge": "Legacy history route alias for the nested knowledge base.",
  "life-science/knowledge-base": "Legacy nested knowledge base.",
  "mathematics/knowledge-base": "Legacy nested knowledge base; a separate depth contract applies.",
  "universe-physics/knowledge-base": "Legacy nested knowledge base.",
  "economics/knowledge-base": "Legacy Markdown knowledge-base entries coexist with structured MDX.",
};

export function contentPolicy(
  source: Pick<ArticleSource, "domain" | "section" | "file">
): ContentPolicy {
  if (source.section === "frontier") return "frontier";
  const collection = `${source.domain}/${source.section}`;
  if (
    LEGACY_COLLECTIONS[collection] &&
    (source.file.endsWith(".md") || collection === "cosmology/dialogues")
  )
    return "legacy";
  return "structured";
}

export function readAuditInventory(root = process.cwd()): {
  articles: AuditArticle[];
  failures: CheckResult[];
  total: number;
} {
  const sources = collectArticleSources(root);
  const articles: AuditArticle[] = [];
  const failures: CheckResult[] = checkInventoryCoverage(root, sources);
  for (const source of sources) {
    try {
      const raw = readFileSync(source.file, "utf8");
      // gray-matter treats indented frontmatter as article prose without reporting a parse error.
      if (/^[\t \r\n]+---\r?\n[\w-]+:[\t ]/.test(raw))
        throw new Error("The opening frontmatter delimiter must start on the first line");
      const parsed = matter(raw, {});
      articles.push({
        ...source,
        frontmatter: parsed.data as Record<string, unknown>,
        body: parsed.content,
      });
    } catch (error) {
      failures.push({
        file: source.file,
        issues: [
          { type: "error", message: `Failed to parse frontmatter: ${(error as Error).message}` },
        ],
      });
    }
  }
  return { articles, failures, total: sources.length };
}
