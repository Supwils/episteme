import { WIKI_LINK_INDEX, resolveWikiLink } from "../../lib/wiki-link-index.ts";
import { splitMarkdownFences } from "../../lib/markdown-fences.ts";
import type { AuditArticle, CheckResult, Issue } from "./types.ts";

const WIKI_LINK = /\[\[([^\]|]+?)(?:\|[^\]]+)?\]\]/g;

function duplicateSlugIssues(articles: readonly AuditArticle[]): CheckResult[] {
  const byDomain = new Map<string, AuditArticle[]>();
  const referenced = new Set<string>();
  for (const article of articles) {
    const bare = article.keys.at(-1)!;
    const key = `${article.domain}/${bare}`;
    byDomain.set(key, [...(byDomain.get(key) ?? []), article]);
    for (const match of article.body.matchAll(WIKI_LINK)) referenced.add(match[1]!.trim());
  }
  return [...byDomain].flatMap(([key, matches]) => {
    const bare = matches[0]!.keys.at(-1)!;
    return matches.length > 1 && referenced.has(bare)
      ? [
          {
            file: matches[0]!.file,
            issues: [
              {
                type: "warning" as const,
                message: `duplicate slug "${key}" in ${matches.length} articles; referenced bare key [[${bare}]] is ambiguous`,
              },
            ],
          },
        ]
      : [];
  });
}

export function checkWikiLinks(articles: readonly AuditArticle[]): CheckResult[] {
  const results = articles.map((article) => {
    const issues: Issue[] = [];
    const prose = splitMarkdownFences(article.body)
      .filter((segment) => !segment.fenced)
      .map((segment) => segment.text)
      .join("\n");
    const targets = new Set([...prose.matchAll(WIKI_LINK)].map((match) => match[1]!.trim()));
    for (const target of targets) {
      if (!WIKI_LINK_INDEX[target])
        issues.push({ type: "error", message: `unresolved wiki target [[${target}]]` });
      else if (resolveWikiLink(target, article.domain) === article.url)
        issues.push({
          type: "error",
          message: `Article links to itself through alias/key [[${target}]]`,
        });
    }
    return { file: article.file, issues };
  });
  return [...results, ...duplicateSlugIssues(articles)];
}
