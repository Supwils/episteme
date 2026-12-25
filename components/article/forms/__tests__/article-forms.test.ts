import { existsSync, readFileSync } from "node:fs";
import { createElement, Fragment } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { DOMAIN_IDENTITIES } from "@/lib/domain-identity";
import { sectionNumbers, splitSections } from "@/lib/markdown-sections";
import { getSubjectNav } from "@/lib/subject-nav";
import { subjectMark } from "../marks";

/** These open their articles with type and rules; the rest carry the section's drawing. */
const WITHOUT_DRAWINGS = new Set([
  "arts",
  "human-history",
  "law",
  "literature",
  "medicine",
  "political-science",
  "religion",
]);

const articleSections = (subject: string) => {
  const nav = getSubjectNav(subject);
  return [...(nav?.items ?? []), ...(nav?.more ?? [])]
    .map(({ href }) => href)
    .filter((href) => existsSync(`app${href}/[slug]/page.tsx`) && !href.endsWith("/frontier"));
};

const numbers = (content: string) =>
  sectionNumbers(splitSections(content)).map((number) => number?.n);

describe("article forms", () => {
  it.each(DOMAIN_IDENTITIES)("$id loads its own sheet, scoped to its articles", ({ id }) => {
    expect(readFileSync(`app/${id}/layout.tsx`, "utf8")).toContain(
      `import "@/components/article/forms/${id}.css";`
    );
    const css = readFileSync(`components/article/forms/${id}.css`, "utf8");
    // Sheets of visited subjects stay on the page after a soft navigation.
    const topLevel = css.replace(/\/\*[\s\S]*?\*\//g, "").match(/^(?! |\}|@|$).+/gm) ?? [];
    expect(topLevel.length).toBeGreaterThan(0);
    for (const selector of topLevel) expect(selector).toContain(`[data-subject="${id}"]`);
  });

  it.each(DOMAIN_IDENTITIES.filter(({ id }) => !WITHOUT_DRAWINGS.has(id)))(
    "$id draws every section that holds articles",
    ({ id }) => {
      const sections = articleSections(id);
      expect(sections.length).toBeGreaterThan(0);
      for (const href of sections) {
        const html = renderToStaticMarkup(
          createElement(Fragment, null, subjectMark(`${href}/example`))
        );
        expect(html, href).not.toBe("");
        // A drawing may only refer to definitions that come with it.
        for (const [, name] of html.matchAll(/url\(#([^)]+)\)/g)) {
          expect(html, `${href} #${name}`).toContain(`id="${name}"`);
        }
      }
    }
  );
});

describe("catalogue forms", () => {
  const css = readFileSync("components/chrome/catalog-forms.css", "utf8");

  it.each(DOMAIN_IDENTITIES)("$id draws its entries in its own way", ({ id }) => {
    expect(css.split(`[data-subject="${id}"] & {`)).toHaveLength(2);
  });
});

describe("section numbers", () => {
  it("counts the argument and skips the apparatus", () => {
    const content =
      "导语\n\n## 破除误解\n\n文\n\n## 事实卡\n\n文\n\n## 机制\n\n文\n\n## 争议\n\n文\n\n## 参考文献\n\n- 书";
    expect(numbers(content)).toEqual([undefined, 1, undefined, 2, 3, undefined]);
  });

  it("leaves an article alone when its author already numbers the sections", () => {
    expect(numbers("## 第一幕：起\n\n文\n\n## 第二幕：承\n\n文\n\n## 尾声\n\n文")).toEqual([]);
    expect(numbers("## 一、起\n\n文\n\n## 二、承\n\n文\n\n## 三、转\n\n文")).toEqual([]);
  });

  it("does not take a heading that merely opens with a number for a numbered one", () => {
    expect(numbers("## 1897 年的贝宁\n\n文\n\n## 18 电子规则\n\n文\n\n## 归还\n\n文")).toEqual([
      1, 2, 3,
    ]);
  });
});
