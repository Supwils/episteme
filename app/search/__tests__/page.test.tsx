// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import SearchPage, { metadata } from "../page";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { searchEverything } from "@/lib/search/server";
import * as corpusStore from "@/lib/search/corpus-store";
import { DOMAINS } from "@/lib/data";
import { getKnowledgeBaseBySlug } from "@/subjects/economics/lib/mdx";

vi.mock("@/lib/search/server", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/search/server")>()),
  searchEverything: vi.fn(),
}));

beforeEach(() => {
  vi.mocked(searchEverything).mockReset().mockResolvedValue({
    titleAvailable: true,
    bodyAvailable: true,
    titleResults: [],
    bodyResults: [],
    facets: [],
    total: 0,
    pageCount: 1,
    titleTotal: 0,
  });
});

afterEach(cleanup);

function passageTarget(link: Element | undefined) {
  const [path, directives] = (link?.getAttribute("href") ?? "").split(":~:");
  return [
    decodeURIComponent(path!.replace(/#$/, "")),
    new URLSearchParams(directives).getAll("text").at(-1),
  ];
}

describe("server search parameter boundary", () => {
  it.each([
    { params: {}, query: "", domain: undefined },
    { params: { q: "熵", domain: "physics" }, query: "熵", domain: "physics" },
    { params: { q: "熵", domain: "universe-physics" }, query: "熵", domain: "physics" },
    { params: { q: "科学", domain: "history" }, query: "科学", domain: "history" },
    { params: { q: "科学", domain: "human-history" }, query: "科学", domain: "history" },
    { params: { q: "科学", domain: "unlisted" }, query: "科学", domain: undefined },
    { params: { q: "科学", domain: "__proto__" }, query: "科学", domain: undefined },
    {
      params: { q: ["苏格拉底", "柏拉图"], domain: ["philosophy", "economics"] },
      query: "苏格拉底",
      domain: "philosophy",
    },
    { params: { q: [], domain: [] }, query: "", domain: undefined },
    { params: { q: ["", "忽略"] }, query: "", domain: undefined },
    { params: { q: ["知".repeat(121), "忽略"] }, query: "知".repeat(120), domain: undefined },
    {
      params: { q: "𠀀".repeat(121) },
      query: "𠀀".repeat(120),
      domain: undefined,
    },
    { params: { q: "热\ud800力学" }, query: "热�力学", domain: undefined },
  ])("normalizes $params before searching", async ({ params, query, domain }) => {
    await SearchPage({ searchParams: Promise.resolve(params) });
    expect(searchEverything).toHaveBeenCalledTimes(1);
    expect(searchEverything).toHaveBeenCalledWith(query, domain, 1);
  });
});

describe("search metadata", () => {
  it("names the live domain count instead of a frozen launch number", () => {
    expect(metadata.description).toBe(
      `在 ${DOMAINS.length} 个学科的全部文章中检索标题、小标题与正文。`
    );
    expect(DOMAINS.length).toBeGreaterThanOrEqual(22);
  });
});

it("resets a search draft only when the effective query changes", async () => {
  const { rerender } = render(await SearchPage({ searchParams: Promise.resolve({ q: "黑洞" }) }));
  const input = screen.getByRole<HTMLInputElement>("searchbox", { name: "搜索关键词" });
  fireEvent.change(input, { target: { value: "未提交的输入" } });

  vi.mocked(searchEverything).mockResolvedValueOnce({
    titleAvailable: true,
    bodyAvailable: true,
    titleResults: [],
    bodyResults: [],
    facets: [],
    total: 30,
    pageCount: 2,
    titleTotal: 0,
  });
  const filteredPage = Promise.resolve({ q: " 黑洞 ", domain: "cosmology", page: "2" });
  rerender(await SearchPage({ searchParams: filteredPage }));
  expect(screen.getByRole("searchbox", { name: "搜索关键词" })).toBe(input);
  expect(input.value).toBe("未提交的输入");

  rerender(await SearchPage({ searchParams: Promise.resolve({ q: "市场经济" }) }));
  expect(screen.getByRole<HTMLInputElement>("searchbox", { name: "搜索关键词" }).value).toBe(
    "市场经济"
  );
});

it("uses the matching body paragraph when the article lede repeats the same word", async () => {
  const realSearch =
    await vi.importActual<typeof import("@/lib/search/server")>("@/lib/search/server");
  vi.mocked(searchEverything).mockImplementationOnce(realSearch.searchEverything);
  // This article mentions the word 44 times, so it stays on the first page.
  const slug = "活动星系核与类星体";
  const searchParams = Promise.resolve({ q: "黑洞", domain: "cosmology" });
  render(await SearchPage({ searchParams }));

  const body = within(screen.getByTestId("body-results"));
  const links = body.getAllByRole("link", { name: /^跳到匹配段落 · / });
  expect(links.length).toBeGreaterThan(1);
  expect(new Set(links.map((link) => link.getAttribute("aria-label"))).size).toBeGreaterThan(1);
  const passage = body.getByRole("link", { name: `跳到匹配段落 · ${slug}` });
  expect(passage.textContent).toBe("跳到匹配段落");
  const [path, directives] = (passage.getAttribute("href") ?? "").split("#:~:");
  expect(path).toBe(`/cosmology/knowledge-base/${slug}`);
  const [preferred, fallback] = directives?.split("&") ?? [];
  expect(preferred).toMatch(/^text=.+-,.+,-.+$/);
  expect(decodeURIComponent(fallback ?? "")).toBe("text=黑洞");
  expect(passage.closest("p")?.textContent).toContain("有一个质量巨大的黑洞");
  expect(passage.closest("p")?.querySelector("mark")?.textContent).toBe("黑洞");

  const [prefix, matchAndSuffix] = preferred!.slice(5).split("-,");
  const [match, suffix] = matchAndSuffix!.split(",-");
  expect(decodeURIComponent(match!)).toBe("黑洞");
  const quote = [prefix, match, suffix].map((part) => decodeURIComponent(part!)).join("");
  const { default: Article } = await import("@/app/cosmology/knowledge-base/[slug]/page");
  const { container } = render(await Article({ params: Promise.resolve({ slug }) }));
  const lede = container.querySelector(".article-header__lede");
  expect(lede?.textContent).toContain("黑洞");
  expect(lede?.textContent).not.toContain(quote);
  const matchingParagraphs = [...container.querySelectorAll(".md-prose p")].filter((p) =>
    p.textContent?.includes(quote)
  );
  expect(matchingParagraphs).toHaveLength(1);
});

it("links to the complete word while highlighting its matched substring", async () => {
  const realSearch =
    await vi.importActual<typeof import("@/lib/search/server")>("@/lib/search/server");
  vi.mocked(searchEverything).mockImplementationOnce(realSearch.searchEverything);
  const searchParams = Promise.resolve({ q: "avaScr", domain: "computer-science" });
  render(await SearchPage({ searchParams }));

  const body = within(screen.getByTestId("body-results"));
  const passage = body.getByRole("link", { name: /跳到匹配段落 · V8 的分层 JIT/ });
  expect(passage.closest("p")?.querySelector("mark")?.textContent).toBe("avaScr");
  expect(passageTarget(passage)).toEqual(["/computer-science/systems/v8-jit", "JavaScript"]);
});

it.each([
  {
    q: "ncaré",
    domain: "mathematics",
    path: "/mathematics/concepts/topology",
    highlight: "ncaré",
    fragment: "Poincaré",
  },
  {
    q: "yp3",
    domain: "medicine",
    path: "/medicine/concepts/pharmacology",
    highlight: "YP3",
    fragment: "CYP3A4",
  },
  {
    q: "POINCARÉ",
    domain: "mathematics",
    path: "/mathematics/concepts/topology",
    highlight: "Poincaré",
    fragment: "Poincaré",
  },
  {
    q: "SCHRÖDINGER",
    domain: "mathematics",
    path: "/mathematics/knowledge-base/应用--复杂系统入门",
    highlight: "Schrödinger",
    fragment: "Schrödinger",
  },
])("links $q to its complete published word", async ({ q, domain, path, highlight, fragment }) => {
  const realSearch =
    await vi.importActual<typeof import("@/lib/search/server")>("@/lib/search/server");
  vi.mocked(searchEverything).mockImplementationOnce(realSearch.searchEverything);
  render(await SearchPage({ searchParams: Promise.resolve({ q, domain }) }));

  const body = within(screen.getByTestId("body-results"));
  const links = body.getAllByRole("link", { name: /^跳到匹配段落 · / });
  const passage = links.find((link) => link.getAttribute("href")?.startsWith(`${path}#`));
  expect(passage?.closest("p")?.querySelector("mark")?.textContent).toBe(highlight);
  expect(passageTarget(passage)).toEqual([path, fragment]);
});

it("links a normalized formula to its real section and preserves the excerpt highlight", async () => {
  const realSearch =
    await vi.importActual<typeof import("@/lib/search/server")>("@/lib/search/server");
  vi.mocked(searchEverything).mockImplementationOnce(realSearch.searchEverything);
  const q = "央行政策利率 → 银行间拆借利率";
  render(await SearchPage({ searchParams: Promise.resolve({ q, domain: "economics" }) }));

  const body = within(screen.getByTestId("body-results"));
  const passage = body.getByRole("link", { name: /跳到公式所在章节 · 央行与货币政策传导/ });
  expect(passage.closest("p")?.querySelector("mark")?.textContent).toBe(q);
  const [path, targetId] = decodeURIComponent(passage.getAttribute("href") ?? "").split("#");
  expect(path).toBe("/economics/knowledge-base/central-banking-monetary-transmission");
  expect(targetId).toBe("货币政策的传统工具箱");

  const article = getKnowledgeBaseBySlug("central-banking-monetary-transmission")!;
  const { container } = render(<MarkdownRenderer content={article.content} domain="economics" />);
  const heading = container.querySelector(`[id="${targetId}"]`);
  expect(heading?.tagName).toBe("H2");
  const section = heading?.closest("section");
  expect(section?.querySelector('[role="math"][aria-label*="央行政策利率"]')).not.toBeNull();
  expect(section?.textContent).not.toContain("央行政策利率 → 银行间拆借利率");
});

it("preserves a published image description and links it to the visible figure caption", async () => {
  const realSearch =
    await vi.importActual<typeof import("@/lib/search/server")>("@/lib/search/server");
  vi.mocked(searchEverything).mockImplementationOnce(realSearch.searchEverything);
  const q = "器身布满饕餮纹与盘龙纹";
  const slug = "sculpture-materials";
  render(await SearchPage({ searchParams: Promise.resolve({ q, domain: "arts" }) }));

  const results = within(screen.getByTestId("body-results"));
  const link = results.getByRole("link", {
    name: "跳到图注 · 石雕、青铜与木雕：雕塑材料的逻辑",
  });
  const excerpt = link.closest("p");
  expect(excerpt?.querySelector("mark")?.textContent).toBe(q);
  expect(excerpt?.textContent).not.toContain("大都会艺术博物馆");
  const [path, caption] = passageTarget(link);
  expect(path).toBe(`/arts/media/${slug}#青铜-空心的巨人`);
  expect(caption).toBe("商代后母戊青铜方鼎（旧称司母戊鼎），中国国家博物馆藏");

  const { default: Article } = await import("@/app/arts/media/[slug]/page");
  const { container } = render(await Article({ params: Promise.resolve({ slug }) }));
  const figure = container.querySelector(`img[alt*="${q}"]`)?.closest("figure");
  expect(figure?.querySelector("figcaption")?.textContent).toContain(caption);
  expect(figure?.textContent).not.toContain(q);
  expect(container.querySelector('[id="青铜-空心的巨人"]')?.tagName).toBe("H2");
});

it("finds the visible text of the published Platonic levels diagram", async () => {
  const realSearch =
    await vi.importActual<typeof import("@/lib/search/server")>("@/lib/search/server");
  vi.mocked(searchEverything).mockImplementationOnce(realSearch.searchEverything);
  const q = "对影子与倒影的把握";
  render(await SearchPage({ searchParams: Promise.resolve({ q, domain: "philosophy" }) }));

  const results = within(screen.getByTestId("body-results"));
  const link = results.getByRole("link", { name: "跳到匹配段落 · 柏拉图" });
  const excerpt = link.closest("p");
  expect(excerpt?.querySelector("mark")?.textContent).toBe(q);
  expect(excerpt?.textContent).toBe(`…${q}（eikasia）…跳到匹配段落`);
  expect(passageTarget(link)).toEqual(["/philosophy/thinkers/plato", q]);

  const { default: Plato } = await import("@/app/philosophy/thinkers/[slug]/page");
  const { container } = render(await Plato({ params: Promise.resolve({ slug: "plato" }) }));
  expect(container.querySelector(".kit-levels__body")?.textContent).toBe(`${q}（eikasia）`);
});

it("takes a partial match to the published explanation that brings the query terms together", async () => {
  const realSearch =
    await vi.importActual<typeof import("@/lib/search/server")>("@/lib/search/server");
  vi.mocked(searchEverything).mockImplementationOnce(realSearch.searchEverything);
  const q = "马尔可夫 链 稳态 分布";
  render(await SearchPage({ searchParams: Promise.resolve({ q, domain: "computer-science" }) }));

  const results = within(screen.getByTestId("body-results"));
  const link = results.getByRole("link", { name: "跳到匹配段落 · 蒙特卡洛方法" });
  const excerpt = link.closest("p");
  expect(excerpt?.textContent).toContain("马尔可夫链");
  expect(excerpt?.textContent).toContain("稳态分布");
  expect(excerpt?.querySelector("mark")?.textContent).toBe("分布");
  expect(passageTarget(link)).toEqual(["/computer-science/algorithms/monte-carlo-methods", "分布"]);

  const [contextual] = new URLSearchParams(link.getAttribute("href")?.split(":~:")[1]).getAll(
    "text"
  );
  const prefix = "马尔可夫链蒙特卡洛（MCMC）：当目标";
  expect(contextual).toBe(`${prefix}-,分布`);
  const { default: Article } = await import("@/app/computer-science/algorithms/[slug]/page");
  const { container } = render(
    await Article({ params: Promise.resolve({ slug: "monte-carlo-methods" }) })
  );
  const paragraph = Array.from(container.querySelectorAll("p")).find((p) =>
    p.textContent?.includes(`${prefix}分布`)
  );
  expect(paragraph?.textContent).toContain("稳态分布");
});

it("finds a published citation label that carries a subscript symbol", async () => {
  const realSearch =
    await vi.importActual<typeof import("@/lib/search/server")>("@/lib/search/server");
  vi.mocked(searchEverything).mockImplementationOnce(realSearch.searchEverything);
  const q = "库克原文，磁头位置约束 Bₜ";
  render(await SearchPage({ searchParams: Promise.resolve({ q, domain: "computer-science" }) }));

  const body = within(screen.getByTestId("body-results"));
  const links = body.getAllByRole("link", { name: /^跳到匹配段落 · / });
  const passage = links.find((link) =>
    link.getAttribute("href")?.includes("/cook-1971-np-completeness#")
  );
  expect(passage?.closest("p")?.querySelector("mark")?.textContent).toBe(q);
  expect(passageTarget(passage)).toEqual(["/computer-science/theory/cook-1971-np-completeness", q]);
});

it.each([
  {
    q: "A* 搜索：按估计总代价",
    domain: "computer-science",
    path: "/computer-science/algorithms/heaps-and-priority-queues",
  },
  {
    q: "10.1162/isec_a_00383",
    domain: "political-science",
    path: "/political-science/frontier/multipolar-world",
  },
  {
    q: "1. 封装（Encapsulation）",
    domain: "computer-science",
    path: "/computer-science/concepts/object-oriented-programming",
  },
])(
  "preserves visible punctuation in published passage links for $q",
  async ({ q, domain, path }) => {
    const realSearch =
      await vi.importActual<typeof import("@/lib/search/server")>("@/lib/search/server");
    vi.mocked(searchEverything).mockImplementationOnce(realSearch.searchEverything);
    render(await SearchPage({ searchParams: Promise.resolve({ q, domain }) }));

    const body = within(screen.getByTestId("body-results"));
    const links = body.getAllByRole("link", { name: /^跳到匹配段落 · / });
    const result = links.find((link) => link.getAttribute("href")?.startsWith(`${path}#`));
    expect(result?.closest("p")?.querySelector("mark")?.textContent).toBe(q);
    expect(passageTarget(result)).toEqual([path, q]);
  }
);

it("links directly to the first, last and nearby results pages under an active filter", async () => {
  vi.mocked(searchEverything).mockResolvedValueOnce({
    titleAvailable: true,
    bodyAvailable: true,
    titleResults: [],
    bodyResults: [],
    facets: [{ section: "history", count: 1500 }],
    total: 1500,
    pageCount: 75,
    titleTotal: 0,
  });
  const searchParams = Promise.resolve({ q: "graph", domain: "human-history", page: "40" });
  render(await SearchPage({ searchParams }));
  expect(searchEverything).toHaveBeenCalledWith("graph", "history", 40);

  const pagination = screen.getByRole("navigation", { name: "搜索结果分页" });
  const baseHref = "/search?q=graph&domain=history";
  for (const page of [1, 39, 41, 75]) {
    const link = within(pagination).getByRole("link", { name: `第 ${page} 页` });
    expect(link.getAttribute("href")).toBe(page === 1 ? baseHref : `${baseHref}&page=${page}`);
  }
  expect(pagination.querySelector('[aria-current="page"]')?.textContent).toBe("第 40 页");
});

it("links to the equation shown on the history knowledge-base page", async () => {
  const realSearch =
    await vi.importActual<typeof import("@/lib/search/server")>("@/lib/search/server");
  const { default: HistoryArticle } = await import("@/app/human-history/knowledge/[slug]/page");
  const slug = "文化交流--伊斯兰科学传播";
  const q = "x²+10x=39";
  vi.mocked(searchEverything).mockImplementationOnce(realSearch.searchEverything);
  render(await SearchPage({ searchParams: Promise.resolve({ q, domain: "human-history" }) }));

  const results = within(screen.getByTestId("body-results"));
  const passage = results.getByRole("link", { name: /跳到公式所在章节 · 伊斯兰科学传播/ });
  expect(passage.closest("p")?.querySelector("mark")?.textContent).toBe(q);
  const [path, targetId] = decodeURIComponent(passage.getAttribute("href") ?? "").split("#");
  expect(path).toBe(`/human-history/knowledge/${slug}`);

  const page = render(await HistoryArticle({ params: Promise.resolve({ slug }) }));
  const heading = page.container.querySelector(`.md-prose [id="${targetId}"]`);
  expect(heading?.tagName).toBe("H2");
  // KaTeX keeps the TeX in its annotation.
  expect(heading?.closest("section")?.textContent).toContain("x^2+10x=39");
});

it("restores lost pagination focus to the summary and preserves existing focus", async () => {
  const realSearch =
    await vi.importActual<typeof import("@/lib/search/server")>("@/lib/search/server");
  vi.mocked(searchEverything).mockImplementation(realSearch.searchEverything);
  const params = { q: "黑洞", domain: "cosmology" };
  const results = await realSearch.searchEverything(params.q, params.domain, 2);
  expect(results.pageCount).toBeGreaterThanOrEqual(3);
  const { rerender } = render(await SearchPage({ searchParams: Promise.resolve(params) }));
  const summary = screen.getByTestId("search-summary");
  expect(document.activeElement).toBe(document.body);

  const pageLink = screen.getByRole("link", { name: "第 2 页" });
  pageLink.focus();
  expect(document.activeElement).toBe(pageLink);
  rerender(await SearchPage({ searchParams: Promise.resolve({ ...params, page: "2" }) }));
  expect(pageLink.isConnected).toBe(false);
  expect(document.activeElement).toBe(summary);
  expect(summary.textContent).toContain(`第 2 / ${results.pageCount} 页`);

  const input = screen.getByRole("searchbox", { name: "搜索关键词" });
  input.focus();
  rerender(await SearchPage({ searchParams: Promise.resolve({ ...params, page: "3" }) }));
  expect(document.activeElement).toBe(input);

  input.blur();
  const newDomain = Promise.resolve({ ...params, domain: "economics" });
  rerender(await SearchPage({ searchParams: newDomain }));
  expect(document.activeElement).toBe(document.body);
});

it("preserves a real deeper search page during a corpus outage and offers available title results", async () => {
  const realSearch =
    await vi.importActual<typeof import("@/lib/search/server")>("@/lib/search/server");
  vi.mocked(searchEverything).mockImplementation(realSearch.searchEverything);
  const params = { q: "黑洞", domain: "cosmology" };
  const availableResults = await realSearch.searchEverything(params.q, params.domain);
  // Title hits alone must not reach the last page, or it would still have results.
  const lastPage = availableResults.pageCount;
  expect(lastPage).toBeGreaterThan(Math.ceil(availableResults.titleTotal / 12));
  const unavailableCorpus = { corpus: { text: "", offsets: [] }, docs: [] };
  const corpus = vi
    .spyOn(corpusStore, "getPhraseCorpus")
    .mockResolvedValueOnce(unavailableCorpus)
    .mockResolvedValueOnce(unavailableCorpus);
  const deeper = Promise.resolve({ ...params, page: String(lastPage) });
  try {
    const { rerender } = render(await SearchPage({ searchParams: deeper }));
    const summary = screen.getByTestId("search-summary");
    expect(summary.textContent).toContain("正文检索暂时不可用");
    expect(summary.textContent).not.toContain(`第 ${lastPage} / 1 页`);
    expect(screen.queryByTestId("search-empty")).toBeNull();
    expect(screen.getByRole("link", { name: "查看可用标题结果" }).getAttribute("href")).toBe(
      `/search?q=${encodeURIComponent("黑洞")}&domain=cosmology`
    );
    expect(screen.getByRole("link", { name: "重试搜索" }).getAttribute("href")).toBe(
      `/search?q=${encodeURIComponent("黑洞")}&domain=cosmology&page=${lastPage}`
    );

    rerender(await SearchPage({ searchParams: Promise.resolve(params) }));
    expect(screen.getByTestId("title-results")).toBeDefined();
    expect(screen.queryByTestId("body-results")).toBeNull();

    rerender(await SearchPage({ searchParams: deeper }));
    expect(screen.getByTestId("body-results")).toBeDefined();
    expect(summary.textContent).toContain(`第 ${lastPage} / ${lastPage} 页`);
    expect(summary.textContent).not.toContain("暂时不可用");
  } finally {
    corpus.mockRestore();
  }
});

it("keeps body results when the title index is unavailable", async () => {
  vi.mocked(searchEverything).mockResolvedValueOnce({
    titleAvailable: false,
    bodyAvailable: true,
    titleResults: [],
    bodyResults: [
      {
        title: "日元套利交易",
        subtitle: "",
        url: "/economics/case-studies/yen-carry-trade",
        section: "economics",
        kind: "article",
      },
    ],
    facets: [{ section: "economics", count: 1 }],
    total: 1,
    pageCount: 1,
    titleTotal: 0,
  });
  const searchParams = Promise.resolve({ q: "流动性黑洞", domain: "economics" });
  render(await SearchPage({ searchParams }));
  expect(screen.getByTestId("search-summary").textContent).toContain("标题与主题检索暂时不可用");
  expect(screen.getByTestId("body-results").textContent).toContain("日元套利交易");
  expect(screen.queryByTestId("title-results")).toBeNull();
});

it("keeps the ordinary empty state when a complete search finds no matches", async () => {
  const searchParams = Promise.resolve({ q: "xqzvtrfakephrase" });
  render(await SearchPage({ searchParams }));
  expect(screen.getByTestId("search-empty").textContent).toContain("没有找到结果");
  expect(screen.queryByRole("link", { name: "重试搜索" })).toBeNull();
});

it("still redirects an out-of-range page when both search tiers are available", async () => {
  vi.mocked(searchEverything).mockResolvedValueOnce({
    titleAvailable: true,
    bodyAvailable: true,
    titleResults: [],
    bodyResults: [],
    facets: [],
    total: 45,
    pageCount: 3,
    titleTotal: 0,
  });
  const searchParams = Promise.resolve({ q: "黑洞", domain: "cosmology", page: "99" });
  await expect(SearchPage({ searchParams })).rejects.toMatchObject({
    digest: expect.stringContaining(
      `/search?q=${encodeURIComponent("黑洞")}&domain=cosmology&page=3`
    ),
  });
});
