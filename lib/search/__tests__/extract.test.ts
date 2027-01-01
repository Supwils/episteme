import { describe, expect, it } from "vitest";
import { PASSAGE_SEPARATOR } from "../corpus";
import { extractArticleSearchBody, extractHeadings, toSearchableText } from "../extract";

describe("extractHeadings", () => {
  it("collects level 2 and 3 headings", () => {
    const md = ["# 标题", "正文", "## 热力学第二定律", "正文", "### 熵增原理"].join("\n");
    expect(extractHeadings(md)).toEqual(["热力学第二定律", "熵增原理"]);
  });

  it("ignores the level 1 title and deeper levels", () => {
    const md = ["# 一级", "#### 四级", "##### 五级"].join("\n");
    expect(extractHeadings(md)).toEqual([]);
  });

  it("ignores hashes inside fenced code blocks", () => {
    const md = ["## 真标题", "```py", "## 这是注释不是标题", "```"].join("\n");
    expect(extractHeadings(md)).toEqual(["真标题"]);
  });

  it("strips inline markdown from heading text", () => {
    expect(extractHeadings("## **玻尔兹曼**的 `S = k log W`")).toEqual(["玻尔兹曼的 S = k log W"]);
  });

  it("indexes visible heading labels without explicit fragment ids or fenced examples", () => {
    const body = [
      "# 破除误解 {#opening}",
      "~~~text",
      "## 围栏里的演示标题 {#example}",
      "~~~",
      "## 核心定义 {#core-definition}",
      "### 有限群 {#groups}",
    ].join("\n");
    expect(extractHeadings(body)).toEqual(["破除误解", "核心定义", "有限群"]);
  });
});

describe("toSearchableText", () => {
  it("drops the opening heading that the article shell replaces, but keeps later headings", () => {
    const body = "# 作者草稿标题\n\n可见正文。\n\n# 下一个章节\n\n更多正文。";
    expect(toSearchableText(body).split(PASSAGE_SEPARATOR)).toEqual([
      "可见正文。",
      "下一个章节",
      "更多正文。",
    ]);
  });

  it("keeps prose matches separate from keyword metadata", () => {
    const body =
      "## 关键词\n\n量子化; 能级; 角动量\n\n---\n\n## 为什么能级离散\n\n量子化条件约束了允许的轨道。";
    expect(toSearchableText(body).split(PASSAGE_SEPARATOR)).toEqual([
      "为什么能级离散",
      "量子化条件约束了允许的轨道。",
    ]);
    expect(toSearchableText("正文。\n\n## 关键词\n\n元数据; 附录")).toBe("正文。");
  });

  it("drops fenced code blocks", () => {
    const body = "正文\n~~~~ js\nconst x = 1;\n~~~\n仍在围栏内\n~~~~\n结尾";
    expect(toSearchableText(body).split(PASSAGE_SEPARATOR)).toEqual(["正文", "结尾"]);
  });

  it("indexes list continuation prose and nested author blocks with separate passage boundaries", () => {
    const body = [
      "10. 原始条目",
      "",
      "    解释第一行",
      "    同段软换行。",
      "",
      "    - 子条目",
      "      ```text",
      "      [^literal]: 代码不能命中。",
      "      ```",
      "",
      "      ```aside",
      "      作者组件里的独立段落。",
      "      ```",
      "11. 后续条目",
      "",
      "回到正文。",
    ].join("\n");
    expect(toSearchableText(body).split(PASSAGE_SEPARATOR)).toEqual([
      "原始条目",
      "解释第一行 同段软换行。",
      "子条目",
      "作者组件里的独立段落。",
      "后续条目",
      "回到正文。",
    ]);
  });

  it("ends an unclosed nested fence at the list boundary after an over-indented closer", () => {
    const body = [
      "1. 条目",
      "   - 子条目",
      "     ```text",
      "     代码行",
      "         ```",
      "     另一行代码",
      "列表之外的正文。",
    ].join("\n");
    expect(toSearchableText(body).split(PASSAGE_SEPARATOR)).toEqual([
      "条目",
      "子条目",
      "列表之外的正文。",
    ]);
  });

  it.each([
    ["   \t```text", "    ```"],
    ["    ```text", "   \t```"],
  ])("uses source columns for mixed-indentation list fence %j and %j", (open, close) => {
    const body = ["1. 条目", open, "    字面内容", close, "", "   应为正文。", "2. 下一项"].join(
      "\n"
    );
    expect(toSearchableText(body).split(PASSAGE_SEPARATOR)).toEqual([
      "条目",
      "应为正文。",
      "下一项",
    ]);
  });

  it("excludes code after a literal tab-indented delimiter in a two-level list", () => {
    const body = [
      "- 条目",
      "  - 子项",
      "    ```text",
      "    字面",
      "    \t```",
      "    另行代码",
      "    ```",
      "独立正文。",
    ].join("\n");
    expect(toSearchableText(body).split(PASSAGE_SEPARATOR)).toEqual(["条目", "子项", "独立正文。"]);
  });

  it("indexes the visible fields of author fences as separate passages", () => {
    const body = [
      "```levels\n想象 | 影像 | 对影子的把握 | 未展示字段\n```",
      "~~~compare\n左栏 | 右栏 | 第三栏\n一项 | 两项 | 三项\n~~~",
      "```steps\n观察 | 记录结果 | 未展示字段\n```",
      "```timeline\n1543 | 首次出版 | 未展示字段\n```",
      "```aside\n第一段\n软换行\n\n第二段\n```",
      "```js\nconst ignored = '技术样例';\n```",
    ].join("\n\n");
    expect(toSearchableText(body).split(PASSAGE_SEPARATOR)).toEqual([
      "想象",
      "影像",
      "对影子的把握",
      "左栏",
      "右栏",
      "第三栏",
      "一项",
      "两项",
      "三项",
      "观察",
      "记录结果",
      "1543",
      "首次出版",
      "第一段 软换行",
      "第二段",
    ]);
  });

  it("keeps link text and drops the target", () => {
    expect(toSearchableText("参见[热力学](/physics/thermo)一文")).toBe("参见热力学一文");
  });

  it("separates inline alt text and keeps remote block captions searchable as visible text", () => {
    const body = [
      "## 插图",
      "前文![行内图像的描述](https://example.test/inline.png)后文",
      "![图下可见的文字](https://example.test/figure.png)",
      "![未登记的图片](/images/not-in-the-manifest)",
      "![不可渲染的图片](data:text/plain,hello)",
    ].join("\n\n");
    const { text, images } = extractArticleSearchBody({ body, url: "/arts/demo" });
    expect(text.split(PASSAGE_SEPARATOR)).toEqual([
      "插图",
      "前文",
      "行内图像的描述",
      "后文",
      "图下可见的文字",
    ]);
    expect(images).toEqual([[6, 13, null, "插图"]]);
  });

  it("keeps dollar signs in link labels literal and drops balanced destinations", () => {
    const body = String.raw`[库克原文，磁头位置约束 $B_t$](https://example.test/a(b).pdf)与[[cook|字面 $D_t$]]，正文含 $x=2$。`;
    const { text, formulas } = extractArticleSearchBody({ body, url: "/computer-science/demo" });
    expect(text).toBe("库克原文，磁头位置约束 $B_t$与字面 $D_t$，正文含 x=2 。");
    expect(formulas.map(([start, end]) => text.slice(start, end))).toEqual(["x=2"]);
  });

  it("keeps prose between inequalities and drops only HTML markup", () => {
    const body = [
      "当 $0<g<1$ 时。",
      "误差不会衰减。",
      '仍有 $K>0$。<!-- note --> <span title="a > b">补充</span>',
    ].join("\n\n");
    expect(toSearchableText(body).split(PASSAGE_SEPARATOR)).toEqual([
      "当 0<g<1 时。",
      "误差不会衰减。",
      "仍有 K>0 。 补充",
    ]);
    expect(toSearchableText("两端都较小：$a<b>c$。原始文本中 1 < 2 与 3 > 2。")).toBe(
      "两端都较小： a<b>c 。原始文本中 1 < 2 与 3 > 2。"
    );
  });

  it("keeps wiki-link text and drops the brackets", () => {
    expect(toSearchableText("参见[[熵增原理]]")).toBe("参见熵增原理");
    expect(toSearchableText("参见[[entropy|熵增原理]]")).toBe("参见熵增原理");
  });

  it("collapses whitespace so phrases survive line wrapping", () => {
    expect(toSearchableText("热力学\n第二定律")).toBe("热力学 第二定律");
  });

  it("separates a heading with an explicit anchor from prose, including without a blank line", () => {
    expect(toSearchableText("## 2. 熵增原理 {#entropy}\n正文").split(PASSAGE_SEPARATOR)).toEqual([
      "2. 熵增原理",
      "正文",
    ]);
  });

  it("keeps literal references and shares the rendered order of footnote bodies", () => {
    const body = [
      "开头[^note]2. 后半；例子 `[^note]` 与未定义的 [^missing]。",
      "[^note]: 资料甲 [^other]: 资料乙",
      "普通正文。",
    ].join("\n\n");
    expect(toSearchableText(body).split(PASSAGE_SEPARATOR)).toEqual([
      "开头",
      "2. 后半；例子 [^note] 与未定义的 [^missing]。",
      "普通正文。",
      "资料甲",
      "资料乙",
    ]);
  });

  it("keeps claims, explanations, and epigraph attributions in their rendered blocks", () => {
    const body = [
      "## 破除误解",
      "第一个误解：压力总会升高。实际结果取决于边界。",
      "## 引用",
      "> 边界决定结果。\n> ——原始记录\n>\n> 另一段引文。",
    ].join("\n\n");

    expect(toSearchableText(body).split(PASSAGE_SEPARATOR)).toEqual([
      "破除误解",
      "第一个误解：压力总会升高。",
      "实际结果取决于边界。",
      "引用",
      "边界决定结果。",
      "原始记录",
      "另一段引文。",
    ]);
  });

  it("indexes historical knowledge-base pages with the same markdown rules as other articles", () => {
    const body = "## 引用\n\n> 原始引文 —— 作者\n> 相邻另一行\n\n- 列表原文\n续行另有元素";
    const url = "/human-history/knowledge/example";
    expect(extractArticleSearchBody({ body, url }).text.split(PASSAGE_SEPARATOR)).toEqual(
      extractArticleSearchBody({ body, url: "/mathematics/example" }).text.split(PASSAGE_SEPARATOR)
    );
  });

  it("strips historical knowledge-base emphasis and indexes rendered formulas", () => {
    const url = "/human-history/knowledge/文化交流--伊斯兰科学传播";
    const body =
      "## 古籍 **写法**\n\n古籍 *Landeshoheit* 和 $x^2+10x=39$。**强调**参见[[term|词条]]。";
    const { text, formulas } = extractArticleSearchBody({ body, url });
    expect(text.split(PASSAGE_SEPARATOR)).toEqual([
      "古籍 写法",
      "古籍 Landeshoheit 和 x²+10x=39 。强调参见词条。",
    ]);
    expect(formulas.map(([start, end]) => text.slice(start, end))).toEqual(["x²+10x=39"]);
  });

  it("indexes historical timeline fence text that the article page now renders", () => {
    const body = ["## 年表", "", "```timeline", "1718 年 | 黑胡子战死", "```"].join("\n");
    const { text } = extractArticleSearchBody({
      body,
      url: "/human-history/knowledge/近代--海盗",
    });
    expect(text).toContain("黑胡子战死");
  });

  it("maps normalized formulas to actual section IDs after stripping markup", () => {
    const body = [
      "# 重名 {#same}",
      "😀 开头 $a=2$",
      "## 重名 {#same}",
      "甲[^note]**乙** $b=3$ `示例内 $c=4$` 后面 $$d=5$$",
      "[^note]: 脚注中的 $e=6$",
    ].join("\n\n");
    const { text, formulas } = extractArticleSearchBody({ body, url: "/mathematics/example" });
    expect(formulas.map(([start, end, sectionId]) => [text.slice(start, end), sectionId])).toEqual([
      ["a=2", undefined],
      ["b=3", "same"],
      ["d=5", "same"],
      ["e=6", undefined],
    ]);
    expect(text).toContain("示例内 $c=4$");
  });

  it("keeps the content of each table cell and does not index layout pipes", () => {
    const body = "| 第一项 | 第二项 |\n| --- | --- |\n| $|x|$ | [[sample|链接标注]] |";
    expect(toSearchableText(body).split(PASSAGE_SEPARATOR)).toEqual([
      "第一项",
      "第二项",
      "|x|",
      "链接标注",
    ]);
  });

  it("removes emphasis markers without eating the words", () => {
    expect(toSearchableText("**玻尔兹曼**与*吉布斯*")).toBe("玻尔兹曼与吉布斯");
  });

  it("strips actual emphasis but retains A* and identifier punctuation", () => {
    const body = "**A* 搜索**和_启发函数_，并引用 DOI: 10.1162/isec_a_00383、X~Y 与单个 `。";
    expect(toSearchableText(body)).toBe(
      "A* 搜索和启发函数，并引用 DOI: 10.1162/isec_a_00383、X~Y 与单个 `。"
    );
  });

  it("keeps visible numbering in bold prose while stripping source list markers", () => {
    const body = "**1. 封装（Encapsulation）**：归类。\n\n2. **条目**";
    expect(toSearchableText(body).split(PASSAGE_SEPARATOR)).toEqual([
      "1. 封装（Encapsulation）：归类。",
      "条目",
    ]);
  });

  it("preserves an author name shaped like an ordered marker inside a bibliography item", () => {
    const body = "## 参考文献\n\n- 84000. [典籍研究](https://example.org/book)";
    expect(toSearchableText(body).split(PASSAGE_SEPARATOR)).toEqual([
      "参考文献",
      "84000. 典籍研究",
    ]);
  });

  it("returns an empty string for content that is only markup", () => {
    expect(toSearchableText("---\n\n> \n")).toBe("");
  });
});

it("indexes a glossary term as displayed prose and preserves literal code examples", () => {
  const text = "这种配色称为{{term: 反荫蔽 | 背腹反射率抵消阴影 }}。示例：`{{term:词|释义}}`。";
  expect(toSearchableText(text).split(PASSAGE_SEPARATOR)).toEqual([
    "这种配色称为反荫蔽",
    "背腹反射率抵消阴影",
    "。示例：{{term:词|释义}}。",
  ]);
});

it("keeps an empty quote line between separate speakers out of exact matches", () => {
  expect(
    toSearchableText("> 第一位说\n> 反而去得少。\n>\n> 周先生回应。").split(PASSAGE_SEPARATOR)
  ).toEqual(["第一位说 反而去得少。", "周先生回应。"]);
});
