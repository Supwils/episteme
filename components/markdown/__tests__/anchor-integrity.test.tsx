// @vitest-environment happy-dom
import { readFileSync } from "node:fs";
import matter from "gray-matter";
import React from "react";
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { sectionHeadings, splitSections } from "@/lib/markdown-sections";

afterEach(cleanup);

function assertAnchors(container: HTMLElement) {
  const ids = Array.from(container.querySelectorAll("[id]"), (element) => element.id);
  expect(ids.every(Boolean)).toBe(true);
  expect(new Set(ids).size).toBe(ids.length);
  for (const link of container.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')) {
    const fragment = link.getAttribute("href")!.slice(1);
    expect(fragment).not.toBe("");
    const target = decodeURIComponent(fragment);
    expect(ids.filter((id) => id === target)).toHaveLength(1);
  }
}

describe("article fragment target integrity", () => {
  it("keeps heading names and permalinks separate on the published Rust article", async () => {
    const { default: Article } = await import("@/app/computer-science/systems/[slug]/page");
    render(await Article({ params: Promise.resolve({ slug: "rust-borrow-checker" }) }));
    for (const [level, title] of [
      [2, "三条规则，和它们各自负责排除的错误"],
      [3, "所有权：谁负责释放"],
    ] as const) {
      const heading = screen.getByRole("heading", { name: title, level });
      const permalink = screen.getByRole("link", { name: `链接到本节：${title}` });
      expect(permalink).toBe(heading.nextElementSibling);
      expect(permalink.getAttribute("href")).toBe(`#${heading.id}`);
      permalink.focus();
      expect(document.activeElement).toBe(permalink);
    }
  });

  it("links the published alienation prompts to the opening sections on the real route", async () => {
    const { default: Article } = await import("@/app/philosophy/concepts/[slug]/page");
    const { container } = render(
      await Article({ params: Promise.resolve({ slug: "alienation" }) })
    );
    const prompts = within(screen.getByRole("navigation", { name: "问问这篇" }));
    const targets = [
      ["这篇在破除什么误解？", "破除误解"],
      ["往下看核心章节", "概念定义"],
    ];
    for (const [label, heading] of targets) {
      expect(prompts.getByRole("link", { name: label }).getAttribute("href")).toBe(`#${heading}`);
      const target = container.querySelector(`h2[id="${heading}"]`);
      expect(target?.textContent).toContain(heading);
    }
    expect(container.querySelectorAll("h1")).toHaveLength(1);
  });

  it("names Taylor theorem citations and keeps their footnote focusable with return links", () => {
    const { content } = matter(
      readFileSync("content/mathematics/theorems/taylor-theorem.mdx", "utf8")
    );
    const { container } = render(<MarkdownRenderer content={content} domain="mathematics" />);
    const citations = screen.getAllByRole("link", { name: "查看脚注 analysis" });
    expect(citations.length).toBeGreaterThan(1);
    for (const citation of citations) {
      expect(citation.getAttribute("href")).toBe("#fn-analysis");
    }

    const footnote = container.querySelector<HTMLLIElement>("li#fn-analysis")!;
    expect(footnote.getAttribute("tabindex")).toBe("-1");
    footnote.focus();
    expect(document.activeElement).toBe(footnote);
    const returns = Array.from(footnote.querySelectorAll(".md-footnotes__back"), (link) =>
      link.getAttribute("href")
    );
    expect(returns).toEqual(citations.map((citation) => `#${citation.id}`));
  });

  it("keeps an unreferenced definition without inventing a return link", () => {
    const { container } = render(
      <MarkdownRenderer content={"正文。\n\n[^unused]: 只列出的来源。"} />
    );
    expect(container.querySelector(".md-footnotes li")?.textContent).toContain("只列出的来源。");
    expect(container.querySelector(".md-footnotes__back")).toBeNull();
    assertAnchors(container);
  });

  it("keeps a repeated reference distinct from another note's numeric suffix", () => {
    const { container } = render(
      <MarkdownRenderer
        content={"正文[^a]，再引[^a]，另引[^a-2]。\n\n[^a]: 第一来源。\n[^a-2]: 第二来源。"}
      />
    );
    assertAnchors(container);
    expect(container.querySelectorAll('a[href="#fn-a"]')).toHaveLength(2);
    expect(container.querySelectorAll('a[href="#fn-a-2"]')).toHaveLength(1);
    expect(container.querySelector('[id="fnref-a-2"]')?.textContent).toBe("[a-2]");
  });

  it("preserves custom heading anchors when footnote targets and references collide", () => {
    const content = [
      "## 自定义节 {#fn-a}",
      "### 自定义小节 {#fnref-a}",
      "#### 自定义条目 {#fnref-a-2}",
      "正文[^a]，再引[^a]，另引[^a-2]。",
      "[^a]: 第一来源。\n[^a-2]: 第二来源。",
    ].join("\n\n");
    const { container } = render(<MarkdownRenderer content={content} />);
    expect(container.querySelector("h2")?.id).toBe("fn-a");
    expect(container.querySelector("h3")?.id).toBe("fnref-a");
    expect(container.querySelector("h4")?.id).toBe("fnref-a-2");
    assertAnchors(container);
    const reference = container.querySelector<HTMLAnchorElement>('a[title="第一来源。"]')!;
    const target = decodeURIComponent(reference.getAttribute("href")!.slice(1));
    expect(
      Array.from(container.querySelectorAll(".md-footnotes li")).find((note) => note.id === target)
        ?.textContent
    ).toContain("第一来源。");
  });

  it.each(["a%20b", "a#b", "a?b", "a/b", "原典", "文😀", 'a"b'])(
    "encodes a fragment for the literal footnote id %s",
    (id) => {
      const { container } = render(
        <MarkdownRenderer content={`正文[^${id}]。\n\n[^${id}]: 来源。`} />
      );
      assertAnchors(container);
      expect(container.querySelector(".md-footnotes__back")).not.toBeNull();
    }
  );

  it("allocates nonempty targets for punctuation and supplementary-plane headings", () => {
    const content = "## ？！\n\n正文。\n\n## 😀\n\n正文。\n\n### 🧠\n\n正文。";
    const { container } = render(<MarkdownRenderer content={content} />);
    assertAnchors(container);
    expect(sectionHeadings(splitSections(content)).map((heading) => heading.id)).toEqual(
      Array.from(container.querySelectorAll("h2"), (heading) => heading.id)
    );
  });

  it("keeps malformed surrogate IDs well formed and distinct after normalization", () => {
    const { container } = render(
      <MarkdownRenderer
        content={
          "正文[^a\uD800]，再引[^a\uDC00]。\n\n[^a\uD800]: 第一来源。\n[^a\uDC00]: 第二来源。"
        }
      />
    );
    assertAnchors(container);
    expect(container.querySelectorAll(".md-footnotes li")).toHaveLength(2);
  });

  it("keeps discovery anchors aligned with real headings outside code fences", () => {
    const content = "```text\n## 同名标题\n```\n\n## 同名标题\n\n正文。\n\n## 后一节\n\n正文。";
    const { container } = render(<MarkdownRenderer content={content} />);
    expect(sectionHeadings(splitSections(content))).toEqual([
      { text: "同名标题", id: "同名标题" },
      { text: "后一节", id: "后一节" },
    ]);
    assertAnchors(container);
  });
});
