// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import SearchPage, { metadata } from "../page";
import { searchEverything } from "@/lib/search/server";
import * as corpusStore from "@/lib/search/corpus-store";
import { DOMAINS } from "@/lib/data";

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

it("identifies passage links by article without changing their visible label or deep link", async () => {
  const realSearch =
    await vi.importActual<typeof import("@/lib/search/server")>("@/lib/search/server");
  vi.mocked(searchEverything).mockImplementationOnce(realSearch.searchEverything);
  const searchParams = Promise.resolve({ q: "黑洞", domain: "cosmology" });
  render(await SearchPage({ searchParams }));

  const body = within(screen.getByTestId("body-results"));
  const links = body.getAllByRole("link", { name: /^跳到匹配段落 · / });
  expect(links.length).toBeGreaterThan(1);
  expect(new Set(links.map((link) => link.getAttribute("aria-label"))).size).toBeGreaterThan(1);
  const passage = body.getByRole("link", { name: "跳到匹配段落 · 潮汐瓦解事件" });
  expect(passage.textContent).toBe("跳到匹配段落");
  expect(decodeURIComponent(passage.getAttribute("href") ?? "")).toBe(
    "/cosmology/knowledge-base/致密天体--tidal-disruption-events#:~:text=黑洞"
  );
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
  expect(passage.getAttribute("href")).toBe("/computer-science/systems/v8-jit#:~:text=JavaScript");
});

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
  const availableResults = await realSearch.searchEverything(params.q, params.domain, 2);
  expect(availableResults.pageCount).toBeGreaterThanOrEqual(2);
  const unavailableCorpus = { corpus: { text: "", offsets: [] }, docs: [] };
  const corpus = vi
    .spyOn(corpusStore, "getPhraseCorpus")
    .mockResolvedValueOnce(unavailableCorpus)
    .mockResolvedValueOnce(unavailableCorpus);
  const deeper = Promise.resolve({ ...params, page: "2" });
  try {
    const { rerender } = render(await SearchPage({ searchParams: deeper }));
    const summary = screen.getByTestId("search-summary");
    expect(summary.textContent).toContain("正文检索暂时不可用");
    expect(summary.textContent).not.toContain("第 2 / 1 页");
    expect(screen.queryByTestId("search-empty")).toBeNull();
    expect(screen.getByRole("link", { name: "查看可用标题结果" }).getAttribute("href")).toBe(
      `/search?q=${encodeURIComponent("黑洞")}&domain=cosmology`
    );
    expect(screen.getByRole("link", { name: "重试搜索" }).getAttribute("href")).toBe(
      `/search?q=${encodeURIComponent("黑洞")}&domain=cosmology&page=2`
    );

    rerender(await SearchPage({ searchParams: Promise.resolve(params) }));
    expect(screen.getByTestId("title-results")).toBeDefined();
    expect(screen.queryByTestId("body-results")).toBeNull();

    rerender(await SearchPage({ searchParams: deeper }));
    expect(screen.getByTestId("body-results")).toBeDefined();
    expect(summary.textContent).toContain(`第 2 / ${availableResults.pageCount} 页`);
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
