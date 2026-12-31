import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { FIGURES_DIR, FIGURE_COLORS, loadFigure } from "@/lib/figures";
import { collectArticles } from "@/lib/search/articles";

const ids = readdirSync(FIGURES_DIR).map((file) => path.basename(file, ".svg"));
const used = new Map(
  collectArticles().flatMap(({ url, body }) =>
    [...body.matchAll(/^```figure\n(.*)\n([\s\S]*?)```$/gm)].map(
      ([, id, caption]) => [id!, { url, caption: caption!.trim() }] as const
    )
  )
);

describe("article figures", () => {
  it("draws every figure an article names, and keeps none unused", () => {
    expect([...used.keys()].sort()).toEqual([...ids].sort());
    for (const [id, { url, caption }] of used) expect(caption, `${url} ${id}`).not.toBe("");
  });

  it("uses theme colours and readable labels only", () => {
    for (const id of ids) {
      const source = readFileSync(path.join(FIGURES_DIR, `${id}.svg`), "utf8");
      expect(source, id).toMatch(/viewBox="0 0 480 \d+"/);
      expect(source, id).not.toMatch(/#[0-9a-f]{3,8}\b|<style|<script|<image|\sid=|\son\w+=/i);
      for (const [word] of source.matchAll(/@[a-z]+/g)) {
        expect(FIGURE_COLORS, id).toHaveProperty(word);
      }
      // Shown at about three quarters of this size on a phone.
      for (const [, size] of source.matchAll(/font-size="([\d.]+)"/g)) {
        expect(Number(size), id).toBeGreaterThanOrEqual(15);
      }
      expect(loadFigure(id)!.alt.length, id).toBeGreaterThan(20);
    }
  });

  it("renders a figure with a description, a caption and no source words", () => {
    const html = renderToStaticMarkup(
      <MarkdownRenderer
        content={"```figure\ncarbon-cycle\n每年的账。\n```"}
        domain="earth-science"
      />
    );
    expect(html).toContain('aria-label="每年排放的 112 亿吨碳');
    expect(html).toMatch(/<figcaption[^>]*>每年的账。<\/figcaption>/);
    expect(html).not.toContain("@ink");
  });
});
