import { describe, it, expect } from "vitest";
import { extractBibliography, bibliographyToJsonLd, formatCitation } from "../citations";

describe("extractBibliography", () => {
  it("pulls numbered entries from a 参考文献 section", () => {
    const md = [
      "# 标题",
      "正文段落。",
      "## 参考文献",
      "1. Born, M.; Wolf, E. *Principles of Optics*. CUP, 1999.",
      "2. Feynman, R. **QED**. Princeton, 1985.",
    ].join("\n");
    expect(extractBibliography(md)).toEqual([
      "Born, M.; Wolf, E. Principles of Optics. CUP, 1999.",
      "Feynman, R. QED. Princeton, 1985.",
    ]);
  });

  it("supports the 延伸阅读 / References variants and bullet lists", () => {
    const md = ["## 延伸阅读", "- A. 第一本", "## References", "- B. second"].join("\n");
    // both variant headings count
    expect(extractBibliography(md)).toEqual(["A. 第一本", "B. second"]);
  });

  it("collects bracket-numbered sources without collecting footnote definitions or body text", () => {
    const md = [
      "## 正文",
      "[1] 正文中的编号",
      "## 参考文献",
      "[1] *第一项*。[原文](https://example.org)。",
      "[^1]: 脚注内容",
      "[2] 第二项",
      "- 延伸资料",
    ].join("\n");
    expect(extractBibliography(md)).toEqual(["第一项。原文。", "第二项", "延伸资料"]);
  });

  it("ignores fenced bibliography headings and entries while retaining the active prose section", () => {
    const md = [
      "## 正文",
      "```markdown",
      "## References",
      "- Fenced bibliography entry",
      "```",
      "- Body list item",
      "## 参考文献",
      "- First source",
      "~~~markdown",
      "[1] Fenced number",
      "## 正文",
      "~~~",
      "- Last source",
    ].join("\n");
    expect(extractBibliography(md)).toEqual(["First source", "Last source"]);
  });

  it("keeps explicitly anchored bibliography entries in page order", () => {
    const md = [
      "## 学术文献 {#bibliography}",
      "- Hadot, Pierre. *Philosophy as a Way of Life*. Blackwell, 1995.",
      "## 正文 {#body}",
      "- 不属于文献",
      "## 参考文献",
      "- 斯多亚原典",
    ].join("\n");
    expect(extractBibliography(md)).toEqual([
      "Hadot, Pierre. Philosophy as a Way of Life. Blackwell, 1995.",
      "斯多亚原典",
    ]);
  });

  it("stops collecting once a new section heading appears", () => {
    const md = ["## 参考文献", "1. Kept entry", "## 相关条目", "1. Not a citation"].join("\n");
    expect(extractBibliography(md)).toEqual(["Kept entry"]);
  });

  it("returns nothing when there is no bibliography section", () => {
    expect(extractBibliography("## 正文\n这是一段没有来源的内容。")).toEqual([]);
    expect(bibliographyToJsonLd("没有任何标题或列表")).toEqual([]);
  });

  it("strips markdown links down to their label", () => {
    const md = "## 参考文献\n1. [NASA Exoplanet Archive](https://example.org)";
    expect(extractBibliography(md)).toEqual(["NASA Exoplanet Archive"]);
  });

  it("keeps citation prose after balanced DOI destinations and link titles", () => {
    const md = [
      "## 参考文献",
      "1. [DOI:10.1016/0005-1098(83)90046-8](https://doi.org/10.1016/0005-1098(83)90046-8)，用于技能保持与异常接管的原始论证。",
      '2. [DOI](<https://doi.org/10.1016/S0370-1573(02)00219-3> "出版社说明")；[作者全文](https://arxiv.org/abs/cond-mat/0012164)。',
    ].join("\n");
    expect(bibliographyToJsonLd(md)).toEqual([
      "DOI:10.1016/0005-1098(83)90046-8，用于技能保持与异常接管的原始论证。",
      "DOI；作者全文。",
    ]);
  });
});

describe("formatCitation", () => {
  it("composes author, year, title, publisher, doi", () => {
    expect(
      formatCitation({
        author: "Riess, A.",
        year: 2022,
        title: "A Comprehensive Measurement of H0",
        publisher: "ApJL",
        doi: "10.3847/2041-8213/ac5c5b",
      })
    ).toBe(
      "Riess, A.. (2022). A Comprehensive Measurement of H0. ApJL. DOI: 10.3847/2041-8213/ac5c5b"
    );
  });

  it("works with only a title", () => {
    expect(formatCitation({ title: "Just a book" })).toBe("Just a book");
  });
});
