import path from "node:path";
import { loadContentBySlug } from "@/lib/content-article";
import { getDomainContentDir } from "@/lib/content-paths";
import { articleDateOnly, authorSummary } from "@/lib/content-utils";

/**
 * The scientist detail page is registry-driven (scientists.ts), but some
 * scientists also have a long-form `.mdx` bio in content/life-science/scientists/
 * named after the registry id. When present, its body is rendered below the
 * structured fact cards — otherwise the page falls back to the registry fields.
 */
const SCIENTISTS_DIR = path.join(getDomainContentDir("life-science"), "scientists");

type ScientistArticle = { body: string; summary?: string; updated?: string };

const scientistBodyCache = new Map<string, ScientistArticle | null>();

export function getScientistArticle(id: string): ScientistArticle | null {
  const article = loadContentBySlug(SCIENTISTS_DIR, id, scientistBodyCache, (data, content) => ({
    body: content.replace(/^\s*#\s+.+\n+/, "").trim(),
    summary: authorSummary(data),
    updated: data.status === "published" ? articleDateOnly(data.updated) : undefined,
  }));
  if (!article || !article.body) return null;
  return article;
}

export function getScientistArticleBody(id: string): string | null {
  return getScientistArticle(id)?.body ?? null;
}
