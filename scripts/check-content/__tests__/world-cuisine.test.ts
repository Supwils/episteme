import { readFileSync } from "node:fs";
import matter from "gray-matter";
import { it, expect } from "vitest";
import { collectArticleSources } from "../../../lib/search/article-sources";
import { countCjkChars } from "../depth";
import { checkArticleMetadata } from "../frontmatter";
import { checkWikiLinks } from "../links";
import { checkProse } from "../prose";

it("publishes atlas guides with the standard depth, citations and cross-domain connections", () => {
  const sources = collectArticleSources();
  const knownSlugs = new Set(sources.flatMap((entry) => entry.keys));
  const articles = sources
    .filter(({ domain }) => domain === "world-cuisine")
    .map((source) => {
      const { data, content } = matter(readFileSync(source.file, "utf8"), {});
      return { ...source, frontmatter: data as Record<string, unknown>, body: content };
    });
  expect(articles.length).toBeGreaterThan(0);
  for (const article of articles) {
    const { file, body, frontmatter } = article;
    expect(frontmatter.status, file).toBe("published");
    expect(checkArticleMetadata(article, knownSlugs), file).toEqual([]);
    expect(checkProse(body), file).toEqual([]);
    const bridges = /^## 跨域连接\n([\s\S]*?)(?=^## )/m.exec(body)?.[1] ?? "";
    expect(countCjkChars(bridges), file).toBeGreaterThanOrEqual(400);
    expect(bridges.match(/^- /gm)?.length ?? 0, file).toBeGreaterThanOrEqual(4);
    expect(bridges.match(/^- \*\*\[\[/gm)?.length ?? 0, file).toBeGreaterThanOrEqual(3);
    const citations = body.split("## 参考文献").at(-1) ?? "";
    expect(citations.match(/^- /gm)?.length ?? 0, file).toBeGreaterThanOrEqual(2);
  }
  expect(checkWikiLinks(articles).filter(({ issues }) => issues.length > 0)).toEqual([]);
});
