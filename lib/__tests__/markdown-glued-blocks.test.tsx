// @vitest-environment happy-dom
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { markdownQuoteParagraphs, splitMarkdownBlocks } from "../markdown-blocks";

afterEach(cleanup);

describe("blocks that follow a paragraph without a blank line", () => {
  it("starts a quote on the line that opens it", () => {
    expect(
      splitMarkdownBlocks("詹姆斯写道：\n> 真理是观念的一种财产。\n> 它是这样成为的。")
    ).toEqual(["詹姆斯写道：", "> 真理是观念的一种财产。\n> 它是这样成为的。"]);
  });

  it("starts a table on its header row", () => {
    expect(
      splitMarkdownBlocks("按工具：\n| 工具 | 例子 |\n| --- | --- |\n| 禁运 | 石油 |")
    ).toEqual(["按工具：", "| 工具 | 例子 |\n| --- | --- |\n| 禁运 | 石油 |"]);
  });

  it("keeps a table whole when its separator row has no spaces", () => {
    const table =
      "| 因素 | 利于 SN2 |\n|------|----------|\n| 底物 | 甲基 |\n|溶剂|非质子|\n| 亲核体 | 强 |";
    expect(splitMarkdownBlocks(table)).toEqual([table]);
    expect(splitMarkdownBlocks(`对比：\n${table}`)).toEqual(["对比：", table]);
  });

  it("leaves the blocks alone when a display-math delimiter has no partner", () => {
    expect(
      splitMarkdownBlocks("公式：\n\n$$\nE=mc^2\n\n后文第一段。\n\n后文第二段。")
    ).toHaveLength(4);
  });

  it("keeps a quote's own continuation lines together", () => {
    expect(splitMarkdownBlocks("> 第一行\n续行没有标记\n> 第三行")).toEqual([
      "> 第一行\n续行没有标记\n> 第三行",
    ]);
  });

  it("keeps a blank line inside display math in the formula", () => {
    const formula = "$$\nj^\\star=\\sigma T^4.\n\n$$";
    expect(splitMarkdownBlocks(`辐射功率：\n\n${formula}\n\n下一段。`)).toEqual([
      "辐射功率：",
      formula,
      "下一段。",
    ]);
  });

  it("separates quote paragraphs at an empty marker line", () => {
    expect(markdownQuoteParagraphs("> 第一段。\n>\n> 第二段。\n> 仍是第二段。")).toEqual([
      "第一段。",
      "第二段。\n仍是第二段。",
    ]);
  });
});

describe("rendered article shapes", () => {
  it("shows no literal quote marker or table pipes", () => {
    const { container } = render(
      <MarkdownRenderer
        content={[
          "## 正文",
          "他的残篇开篇就说：\n> 这个逻各斯永远存在。",
          ">今有上禾三秉，中禾二秉。",
          "按工具：\n| 工具 | 例子 |\n| --- | --- |\n| 禁运 | 石油 |",
        ].join("\n\n")}
      />
    );
    expect(container.querySelectorAll("blockquote")).toHaveLength(2);
    expect(container.querySelectorAll("table")).toHaveLength(1);
    for (const paragraph of container.querySelectorAll("p.md-p")) {
      expect(paragraph.textContent).not.toMatch(/^>|\|/);
    }
    expect(container.textContent).not.toContain(">今有");
  });
});
