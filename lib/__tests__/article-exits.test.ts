import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import matter from "gray-matter";
import { describe, expect, it } from "vitest";
import { ArticleExits } from "@/components/article/ArticleExits";
import ARTICLE_EXITS from "@/generated/article-exits.json";
import { COGNITIVE_NODES } from "@/lib/cognitive-nodes";
import { sidewaysExit, upwardExit } from "@/lib/article-exits";

describe("三向出口", () => {
  it("goes up to a higher-level article that lists this one as a prerequisite", () => {
    const byUrl = new Map(COGNITIVE_NODES.map((node) => [node.url, node]));
    // Several graph nodes can share one article URL (a curated anchor and the
    // article's own node); any of them being the prerequisite qualifies.
    const idsAt = (url: string) =>
      COGNITIVE_NODES.filter((node) => node.url === url).map((n) => n.id);
    const entries = Object.entries(
      ARTICLE_EXITS as unknown as Record<string, { level: number; up: [string, string, number] }>
    );
    expect(entries.length).toBeGreaterThan(1000);
    for (const [url, entry] of entries.slice(0, 300)) {
      const exit = upwardExit(url)!;
      expect(exit.level!, url).toBeGreaterThan(entry.level);
      const prerequisites = COGNITIVE_NODES.filter((node) => node.url === exit.href).flatMap(
        (node) => node.prerequisiteIds ?? []
      );
      expect(
        idsAt(url).some((id) => prerequisites.includes(id)),
        url
      ).toBe(true);
      expect(byUrl.has(exit.href)).toBe(true);
    }
  });

  it("has no upward exit for an article nothing builds on", () => {
    expect(upwardExit("/no/such/article")).toBeNull();
  });

  it("goes sideways to the first cross-domain neighbor the author listed", () => {
    const { content } = matter(readFileSync("content/law/foundations/why-law-exists.mdx", "utf8"));
    const side = sidewaysExit(content, "/law/foundations/why-law-exists")!;
    expect(side.title).toBe("托马斯·霍布斯");
    expect(side.domain).not.toBe("law");
  });

  it("uses bold paragraph leads as cross-domain neighbors in the Eiffel Tower article", () => {
    const { content } = matter(
      readFileSync("content/arts/architecture/eiffel-tower-1889.mdx", "utf8")
    );
    expect(sidewaysExit(content, "/arts/architecture/eiffel-tower-1889")).toEqual({
      title: "经典力学",
      domain: "universe-physics",
      href: "/universe-physics/knowledge-base/经典物理--lagrangian-hamiltonian-mechanics",
    });
  });

  it("ignores cross-domain-looking text in fenced examples and inside ordinary paragraphs", () => {
    const content = [
      "## 跨域连接",
      "",
      "~~~md",
      "**[[materials-strength|材料强度]]**：示例中的段首链接。",
      "- **[[materials-strength|材料强度]]**：示例中的列表链接。",
      "~~~",
      "",
      "这里只是在一句话里提到 **[[materials-strength|材料强度]]**：不构成段首。",
      "**[[materials-strength|材料强度]]**：这一行仍属于上面的段落。",
    ].join("\n");
    expect(sidewaysExit(content, "/arts/example")).toBeNull();
  });

  it("skips same-domain neighbors and unresolvable links", () => {
    const content = "## 跨域连接\n\n- **[[no-such-slug|无处]]**：甲。\n- 普通条目";
    expect(sidewaysExit(content, "/law/x/y")).toBeNull();
  });
});

describe("文章的知识图谱入口", () => {
  it("links to a known article's graph location", () => {
    const url = "/law/foundations/why-law-exists";
    const html = renderToStaticMarkup(createElement(ArticleExits, { url, content: "" }));
    expect(html).toContain(
      `href="/knowledge-graph?at=${encodeURIComponent(url)}&amp;source=article-exit"`
    );
    expect(html).toContain("在知识图谱中定位");
  });

  it("offers general graph browsing when the article has no graph node", () => {
    const url = "/life-science/species/stromatolite";
    const html = renderToStaticMarkup(createElement(ArticleExits, { url, content: "" }));
    expect(html).toContain('href="/knowledge-graph"');
    expect(html).toContain("浏览知识图谱");
    expect(html).not.toContain("在知识图谱中定位");
  });
});

it("names the article's route memberships separately from the floating route bar", () => {
  const url = "/law/foundations/why-law-exists";
  const html = renderToStaticMarkup(createElement(ArticleExits, { url, content: "" }));
  expect(html).toContain('aria-label="本文所在路线"');
  expect(html).toContain(`href="${url}?path=how-courts-learned-to-decide&amp;step=1"`);
});
