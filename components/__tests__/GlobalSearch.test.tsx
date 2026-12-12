// @vitest-environment happy-dom
import React from "react";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { GlobalSearch } from "../GlobalSearch";
import type { SearchHit, SearchOptions } from "@/lib/search/client";

const socrates: SearchHit = {
  title: "苏格拉底",
  subtitle: "Socrates",
  url: "/philosophy/thinkers/socrates",
  section: "philosophy",
  kind: "thinker",
  score: 10,
};

/** Held open so a test can decide when the index becomes available. */
let releaseTitleSearch: ((hits: SearchHit[], available?: boolean) => void) | undefined;

vi.mock("@/lib/search/client", () => ({
  createSearchClient: () => ({
    search: (_query: string, _limit: number, options?: SearchOptions) =>
      new Promise<SearchHit[]>((resolve) => {
        releaseTitleSearch = (hits, available = true) => {
          if (!available) options?.onUnavailable?.();
          resolve(hits);
        };
      }),
    dispose: () => {},
  }),
}));

vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

const routerPush = vi.fn();
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: routerPush }),
  usePathname: () => "/",
  useSearchParams: () => new URLSearchParams(),
}));

function open() {
  render(<GlobalSearch />);
  act(() => document.dispatchEvent(new Event("open-global-search")));
}

function type(value: string) {
  fireEvent.change(screen.getByRole("textbox", { name: "搜索" }), { target: { value } });
}

afterEach(() => {
  cleanup();
  releaseTitleSearch = undefined;
  routerPush.mockClear();
  window.localStorage.clear();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("GlobalSearch", () => {
  it("recomputes results when the index finishes loading after the user types", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
    open();
    type("苏格拉底");

    await waitFor(() => expect(releaseTitleSearch).toBeDefined());
    expect(screen.queryByRole("option")).toBeNull();

    await act(async () => releaseTitleSearch?.([socrates]));

    const result = await screen.findByRole("option");
    expect(result.getAttribute("href")).toBe("/philosophy/thinkers/socrates");
  });

  it("shows body-phrase matches under their own heading", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          query: "认识你自己",
          hits: [
            {
              title: "德尔斐神谕",
              subtitle: "",
              url: "/philosophy/concepts/delphi",
              section: "philosophy",
              kind: "concept",
              snippet: "神庙上刻着认识你自己这句箴言",
              matchStart: 4,
            },
          ],
        }),
      })
    );
    open();
    type("认识你自己");

    await waitFor(() => expect(releaseTitleSearch).toBeDefined());
    await act(async () => releaseTitleSearch?.([]));

    expect(await screen.findByTestId("gs-body-group")).toBeTruthy();
    expect(await screen.findByText(/正文中提到/)).toBeTruthy();
    const hit = await screen.findByRole("option");
    expect(hit.getAttribute("href")).toBe("/philosophy/concepts/delphi");
    expect(hit.textContent).toContain("哲学思想");
  });

  it.each([
    { entry: "result link", sameArticle: false },
    { entry: "preview", sameArticle: false },
    { entry: "Enter", sameArticle: false },
    { entry: "Enter", sameArticle: true },
  ])(
    "opens a body text fragment through $entry using browser navigation (same article: $sameArticle)",
    async ({ entry, sameArticle }) => {
      const url = "/philosophy/concepts/delphi";
      const passageHash = "#:~:text=oracle";
      const previousUrl = window.location.href;
      const previousState = window.history.state;
      const articleState = { __NA: true, __PRIVATE_NEXTJS_INTERNALS_TREE: ["article"] };
      if (sameArticle) window.history.replaceState(articleState, "", url);
      let dialogWasOpen: boolean | undefined;
      const assign = vi.spyOn(window.location, "assign").mockImplementation((href) => {
        dialogWasOpen = Boolean(document.querySelector("dialog[open]"));
        // Model the null state and the browser hiding text directives from Location.
        if (sameArticle) window.history.pushState(null, "", url);
      });
      const replace = vi.spyOn(window.history, "replaceState");
      vi.useFakeTimers();
      vi.stubGlobal(
        "fetch",
        vi.fn().mockResolvedValue({
          ok: true,
          json: async () => ({
            query: "oracle",
            hits: [
              {
                title: "德尔斐神谕",
                url,
                section: "philosophy",
                kind: "concept",
                snippet: "the oracle at Delphi",
                matchStart: 4,
                matchLength: 6,
                passageHash,
              },
            ],
          }),
        })
      );
      try {
        open();
        type("oracle");
        await act(async () => vi.advanceTimersByTimeAsync(100));
        await act(async () => releaseTitleSearch?.([]));
        await act(async () => vi.advanceTimersByTimeAsync(180));

        const href = url + passageHash;
        const option = screen.getByRole("option");
        const preview = screen.getByRole("link", { name: "打开 ↵" });
        expect(option.getAttribute("href")).toBe(href);
        expect(preview.getAttribute("href")).toBe(href);
        expect(option.querySelector("mark")?.textContent).toBe("oracle");
        if (entry === "Enter") {
          fireEvent.keyDown(screen.getByRole("textbox", { name: "搜索" }), { key: "Enter" });
        } else {
          fireEvent.click(entry === "preview" ? preview : option);
        }
        expect(assign).toHaveBeenCalledTimes(1);
        expect(assign).toHaveBeenCalledWith(href);
        expect(dialogWasOpen).toBe(false);
        expect(routerPush).not.toHaveBeenCalled();
        expect(screen.queryByRole("dialog")).toBeNull();
        if (sameArticle) {
          expect(replace).toHaveBeenCalledWith(articleState, "", new URL(href, previousUrl).href);
          expect(window.history.state).toEqual(articleState);
          expect(window.location.hash).toBe(passageHash);
        } else {
          expect(replace).not.toHaveBeenCalled();
        }
      } finally {
        assign.mockRestore();
        replace.mockRestore();
        window.history.replaceState(previousState, "", previousUrl);
      }
    }
  );

  it.each([false, true])(
    "reports body unavailability for the current query (title hit: %s)",
    async (hasTitle) => {
      vi.useFakeTimers();
      const query = "苏格拉底";
      const replacement = "柏拉图";
      let available = false;
      vi.stubGlobal(
        "fetch",
        vi.fn(async (url: string) => {
          if (!url.startsWith("/api/search?")) return { ok: false };
          const requested = new URL(url, "http://localhost").searchParams.get("q");
          return {
            ok: true,
            json: async () => ({
              query: requested,
              hits: [],
              ...(requested === query && !available ? { bodyAvailable: false } : {}),
            }),
          };
        })
      );
      const settle = async (titles: SearchHit[]) => {
        await act(async () => vi.advanceTimersByTimeAsync(100));
        await act(async () => vi.advanceTimersByTimeAsync(180));
        await act(async () => releaseTitleSearch?.(titles));
      };

      open();
      type(query);
      await settle(hasTitle ? [socrates] : []);

      const status = screen.getByRole("status");
      expect(status.textContent).toBe("正文搜索暂不可用");
      expect(screen.getByRole("listbox").contains(status)).toBe(false);
      expect(screen.queryByText(/未找到/)).toBeNull();
      const fullResults = screen.getByRole("link", { name: "查看全部结果" });
      expect(fullResults.getAttribute("href")).toBe(`/search?q=${encodeURIComponent(query)}`);
      if (hasTitle) {
        const selected = screen.getByRole("option", { selected: true });
        expect(selected.getAttribute("href")).toBe(socrates.url);
        expect(
          screen.getByRole("textbox", { name: "搜索" }).getAttribute("aria-activedescendant")
        ).toBe(selected.id);
      } else {
        expect(screen.getByRole("link", { name: "阅读路线" }).getAttribute("href")).toBe("/read");
      }

      type(replacement);
      expect(status.textContent).toBe("");
      expect(screen.queryByText(/未找到/)).toBeNull();
      expect(fullResults.getAttribute("href")).toBe(`/search?q=${encodeURIComponent(replacement)}`);
      await settle([]);
      expect(screen.getByText(`未找到「${replacement}」相关结果`)).toBeTruthy();

      available = true;
      type(query);
      await settle([]);
      expect(status.textContent).toBe("");
      expect(screen.getByText(`未找到「${query}」相关结果`)).toBeTruthy();
    }
  );

  it("offers curated exits on the idle empty panel", () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
    open();
    expect(screen.getByRole("link", { name: "阅读路线" }).getAttribute("href")).toBe("/read");
    expect(screen.getByRole("link", { name: "每日知识" }).getAttribute("href")).toBe("/daily");
    expect(screen.getByRole("link", { name: "奇趣知识" }).getAttribute("href")).toBe(
      "/curiosities"
    );
    expect(screen.getByRole("link", { name: "跨学科巧合" }).getAttribute("href")).toBe(
      "/curiosities?filter=cross-domain"
    );
  });

  it("offers curated exits and Enter-to-search when a query returns nothing", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ query: "zzzznotanarticlezzzz", hits: [] }),
      })
    );
    open();
    type("zzzznotanarticlezzzz");

    await waitFor(() => expect(releaseTitleSearch).toBeDefined());
    await act(async () => releaseTitleSearch?.([]));

    expect(await screen.findByText(/未找到/)).toBeTruthy();
    expect(screen.getByRole("link", { name: "阅读路线" }).getAttribute("href")).toBe("/read");
    expect(screen.getByRole("link", { name: "奇趣知识" }).getAttribute("href")).toBe(
      "/curiosities"
    );
    expect(screen.getByRole("link", { name: "跨学科巧合" }).getAttribute("href")).toBe(
      "/curiosities?filter=cross-domain"
    );

    fireEvent.keyDown(screen.getByRole("textbox", { name: "搜索" }), { key: "Enter" });
    expect(routerPush).toHaveBeenCalledWith(
      `/search?q=${encodeURIComponent("zzzznotanarticlezzzz")}`
    );
  });

  it("offers a link to the full results page while a query is active", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
    open();
    type("熵");

    await waitFor(() => expect(releaseTitleSearch).toBeDefined());
    await act(async () => releaseTitleSearch?.([]));

    const link = screen.getByText("查看全部结果");
    expect(link.getAttribute("href")).toBe(`/search?q=${encodeURIComponent("熵")}`);
  });

  it("shows only the current draft before debounce and restores the empty state when cleared", async () => {
    vi.useFakeTimers();
    const fetchMock = vi.fn().mockResolvedValue({ ok: false });
    vi.stubGlobal("fetch", fetchMock);
    open();
    const allResults = () => screen.queryByRole("link", { name: "查看全部结果" });
    expect(allResults()).toBeNull();
    type("苏格拉底");
    await act(async () => vi.advanceTimersByTimeAsync(100));
    await act(async () => releaseTitleSearch?.([socrates]));
    const previousSearch = releaseTitleSearch;
    const input = screen.getByRole("textbox", { name: "搜索" });
    const option = screen.getByRole("option", { selected: true });
    expect(screen.getByRole("complementary", { name: "结果预览" })).toBeTruthy();
    expect(input.getAttribute("aria-activedescendant")).toBe(option.id);
    await act(async () => vi.advanceTimersByTimeAsync(179));

    type("  科学  ");
    expect(allResults()?.getAttribute("href")).toBe(`/search?q=${encodeURIComponent("科学")}`);
    expect(releaseTitleSearch).toBe(previousSearch);
    expect(screen.queryByRole("option")).toBeNull();
    expect(screen.queryByRole("complementary", { name: "结果预览" })).toBeNull();
    expect(input.hasAttribute("aria-activedescendant")).toBe(false);
    expect(input.hasAttribute("aria-controls")).toBe(false);
    expect(screen.getByText("正在检索「科学」…")).toBeTruthy();

    type("  ");
    expect(allResults()).toBeNull();
    expect(releaseTitleSearch).toBe(previousSearch);
    expect(screen.getByText("输入关键词开始搜索")).toBeTruthy();
    await act(async () => vi.advanceTimersByTimeAsync(100));
    expect(releaseTitleSearch).toBe(previousSearch);
    expect(fetchMock).not.toHaveBeenCalledWith(
      expect.stringMatching(/^\/api\/search\?/),
      expect.anything()
    );
  });

  it("updates the full-results link after IME commit within the query limit", async () => {
    vi.useFakeTimers();
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
    open();
    type("旧查询");
    await act(async () => vi.advanceTimersByTimeAsync(100));
    const previousSearch = releaseTitleSearch;
    const input = screen.getByRole<HTMLInputElement>("textbox", { name: "搜索" });
    const allResultsHref = () =>
      screen.getByRole("link", { name: "查看全部结果" }).getAttribute("href");
    const prefix = "知".repeat(119);
    fireEvent.compositionStart(input);
    type(prefix + "ziran");
    expect(allResultsHref()).toBe(`/search?q=${encodeURIComponent("旧查询")}`);

    fireEvent.compositionEnd(input, { target: { value: prefix + "𠀀更多" } });
    expect(allResultsHref()).toBe(`/search?q=${encodeURIComponent(prefix + "𠀀")}`);
    expect(releaseTitleSearch).toBe(previousSearch);
  });

  it("closes the overlay when a curated exit is chosen", () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
    open();
    expect(screen.getByRole("dialog")).toBeTruthy();
    fireEvent.click(screen.getByRole("link", { name: "每日知识" }));
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("closes the overlay when opening the full results page", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
    open();
    type("熵");
    await waitFor(() => expect(releaseTitleSearch).toBeDefined());
    await act(async () => releaseTitleSearch?.([]));
    fireEvent.click(screen.getByText("查看全部结果"));
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it.each([
    { name: "查看全部结果", query: "科学" },
    { name: "每日知识", query: "" },
  ])("keeps the dialog open for modified or canceled clicks on $name", ({ name, query }) => {
    open();
    if (query) type(query);
    const link = screen.getByRole("link", { name });
    const modifiers = [{ ctrlKey: true }, { metaKey: true }, { shiftKey: true }, { altKey: true }];
    for (const modifier of modifiers) {
      let canceledBySearch: boolean | undefined;
      window.addEventListener(
        "click",
        (event) => {
          canceledBySearch = event.defaultPrevented;
          event.preventDefault();
        },
        { once: true }
      );
      fireEvent.click(link, modifier);
      expect(canceledBySearch).toBe(false);
      expect(screen.getByRole("dialog")).toBeDefined();
    }

    const canceled = new MouseEvent("click", { bubbles: true, cancelable: true });
    canceled.preventDefault();
    fireEvent(link, canceled);
    expect(screen.getByRole("dialog")).toBeDefined();
  });
});

describe("GlobalSearch keyboard and session behaviour", () => {
  it("keeps native focus on the same body link when a late title result precedes it", async () => {
    const first = { ...socrates, url: "/philosophy/body-one" };
    const second = { ...socrates, url: "/philosophy/body-two" };
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ query: socrates.title, hits: [first, second] }),
      })
    );
    open();
    type(socrates.title);
    await screen.findByTestId("gs-body-group");
    const link = screen.getAllByRole("option")[1]!;
    link.focus();

    await act(async () => releaseTitleSearch?.([socrates]));
    const focused = document.activeElement;
    expect(focused?.getAttribute("href")).toBe(second.url);
    expect(focused).toBe(link);
    fireEvent.click(link);
    expect(routerPush).toHaveBeenCalledWith(second.url);
  });

  it.each(["body link", "input", "close button", "cleared input"])(
    "preserves the focus owner when a title hit replaces the body link (%s)",
    async (owner) => {
      const body = { ...socrates, snippet: "苏格拉底的提问", passageHash: "#questions" };
      vi.stubGlobal(
        "fetch",
        vi.fn().mockResolvedValue({
          ok: true,
          json: async () => ({ query: socrates.title, hits: [body] }),
        })
      );
      open();
      type(socrates.title);
      await screen.findByTestId("gs-body-group");
      const oldLink = screen.getByRole("option");
      oldLink.focus();
      const control =
        owner === "close button"
          ? screen.getByRole("button", { name: "关闭搜索" })
          : screen.getByRole("textbox", { name: "搜索" });
      if (owner !== "body link") control.focus();
      if (owner === "cleared input") type("");

      const curiosity = { ...socrates, kind: "curiosity", title: "一则奇趣知识" };
      await act(async () => releaseTitleSearch?.([curiosity, socrates]));
      expect(screen.queryByTestId("gs-body-group")).toBeNull();
      if (owner === "cleared input") expect(screen.queryByRole("option")).toBeNull();
      else expect(screen.getAllByRole("option")).toHaveLength(2);
      const expected =
        owner === "body link" ? screen.getByRole("option", { name: /苏格拉底/ }) : control;
      expect(document.activeElement).toBe(expected);
    }
  );

  it.each([false, true])(
    "keeps an explicit body choice when late title hits arrive (%s)",
    async (move) => {
      const exact = {
        ...socrates,
        title: "博弈论",
        section: "mathematics",
        url: "/mathematics/concepts/game-theory",
      };
      const other = {
        ...exact,
        title: "博弈论基础",
        section: "economics",
        url: "/economics/theories/game-theory-basics",
      };
      const body = [
        { ...socrates, url: "/philosophy/body-one" },
        { ...socrates, url: "/philosophy/body-two" },
      ];
      vi.stubGlobal(
        "fetch",
        vi.fn().mockResolvedValue({
          ok: true,
          json: async () => ({ query: exact.title, hits: body }),
        })
      );
      open();
      type(exact.title);
      await screen.findByTestId("gs-body-group");
      const input = screen.getByRole("textbox", { name: "搜索" });
      if (move) fireEvent.keyDown(input, { key: "ArrowDown" });
      await act(async () => releaseTitleSearch?.([exact, other]));
      const options = screen.getAllByRole("option");
      expect(options.map((option) => option.getAttribute("href"))).toEqual([
        exact.url,
        other.url,
        body[0]!.url,
        body[1]!.url,
      ]);
      expect(options[move ? 3 : 0]?.getAttribute("aria-selected")).toBe("true");
      fireEvent.keyDown(input, { key: "Enter" });
      expect(routerPush).toHaveBeenCalledWith(move ? body[1]!.url : exact.url);
    }
  );

  it("keeps the selected article when a late title hit replaces its body hit", async () => {
    const exact = {
      ...socrates,
      title: "博弈论",
      section: "mathematics",
      url: "/mathematics/concepts/game-theory",
    };
    const nash = {
      ...socrates,
      title: "约翰·纳什",
      section: "economics",
      kind: "economist",
      url: "/economics/economists/john-nash",
    };
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          query: exact.title,
          hits: [
            { ...exact, snippet: "博弈论研究相互依赖的决策。" },
            { ...nash, snippet: "他的工作为博弈论提供了新的均衡概念。" },
          ],
        }),
      })
    );
    open();
    type(exact.title);
    await screen.findByTestId("gs-body-group");
    const input = screen.getByRole("textbox", { name: "搜索" });
    fireEvent.keyDown(input, { key: "ArrowDown" });
    expect(
      screen.getByRole("option", { name: /约翰·纳什/, selected: true }).getAttribute("href")
    ).toBe(nash.url);

    await act(async () => releaseTitleSearch?.([exact, nash]));
    expect(screen.queryByTestId("gs-body-group")).toBeNull();
    const selected = screen.getByRole("option", { selected: true });
    expect(selected.getAttribute("href")).toBe(nash.url);
    expect(input.getAttribute("aria-activedescendant")).toBe(selected.id);
    fireEvent.keyDown(input, { key: "Enter" });
    expect(routerPush).toHaveBeenCalledWith(nash.url);
  });

  it("sends Enter before the input debounce to the full results for the typed text, not an old result", async () => {
    vi.useFakeTimers();
    const analytics = vi.fn();
    vi.stubGlobal("va", analytics);
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: true, json: async () => ({ query: "苏格拉底", hits: [] }) })
    );
    open();
    type("苏格拉底");
    await act(async () => vi.advanceTimersByTimeAsync(100));
    await act(async () => vi.advanceTimersByTimeAsync(180));
    await act(async () => releaseTitleSearch?.([socrates]));
    expect(screen.getByRole("option")).toBeTruthy();
    type("柏拉图");
    fireEvent.keyDown(screen.getByRole("textbox", { name: "搜索" }), { key: "Enter" });
    expect(routerPush).toHaveBeenCalledTimes(1);
    expect(routerPush).toHaveBeenCalledWith(`/search?q=${encodeURIComponent("柏拉图")}`);
    expect(analytics).toHaveBeenCalledWith("event", { type: "search", query: "柏拉图" });
  });

  it("sends Enter to the full results while the first results are still loading", async () => {
    const analytics = vi.fn();
    vi.stubGlobal("va", analytics);
    vi.stubGlobal("fetch", vi.fn().mockReturnValue(new Promise(() => {})));
    open();
    type("苏格拉底");
    await waitFor(() =>
      expect(screen.getByRole("textbox", { name: "搜索" })).toHaveProperty("value", "苏格拉底")
    );
    await waitFor(() => expect(releaseTitleSearch).toBeDefined());
    fireEvent.keyDown(screen.getByRole("textbox", { name: "搜索" }), { key: "Enter" });
    expect(routerPush).toHaveBeenCalledWith(`/search?q=${encodeURIComponent("苏格拉底")}`);
    expect(analytics).toHaveBeenCalledWith("event", { type: "search", query: "苏格拉底" });
  });

  it.each([
    { titleAvailable: true, bodyAvailable: true, titles: [], count: 0 },
    { titleAvailable: true, bodyAvailable: true, titles: [socrates], count: 1 },
    { titleAvailable: true, bodyAvailable: false, titles: [socrates] },
    { titleAvailable: false, bodyAvailable: true, titles: [] },
  ])("reports a count only for an available settled search (%j)", async (fixture) => {
    vi.useFakeTimers();
    const analytics = vi.fn();
    const query = "苏格拉底";
    vi.stubGlobal("va", analytics);
    const readBody = vi.fn().mockResolvedValue({
      query,
      hits: [],
      ...(fixture.bodyAvailable ? {} : { bodyAvailable: false }),
    });
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url: string) =>
        url.startsWith("/api/search?") ? { ok: true, json: readBody } : { ok: false }
      )
    );
    open();
    type(query);
    await act(async () => vi.advanceTimersByTimeAsync(100));
    await act(async () => vi.advanceTimersByTimeAsync(180));
    await act(async () => releaseTitleSearch?.(fixture.titles, fixture.titleAvailable));
    expect(readBody).toHaveBeenCalledTimes(1);
    if (!fixture.titleAvailable || !fixture.bodyAvailable) {
      expect(screen.queryByText(/未找到/)).toBeNull();
      const unavailable = fixture.titleAvailable ? "正文" : "标题与主题";
      expect(screen.getByRole("status").textContent).toBe(`${unavailable}搜索暂不可用`);
    }
    const option = screen.queryByRole("option");
    if (option) fireEvent.click(option);
    else fireEvent.keyDown(screen.getByRole("textbox", { name: "搜索" }), { key: "Enter" });

    expect(analytics).toHaveBeenCalledTimes(1);
    expect(analytics).toHaveBeenCalledWith("event", {
      type: "search",
      query,
      ...(fixture.count === undefined ? {} : { resultCount: fixture.count }),
    });
  });

  it("aborts body work when the search overlay closes", async () => {
    const fetchMock = vi.fn().mockReturnValue(new Promise(() => {}));
    vi.stubGlobal("fetch", fetchMock);
    open();
    type("苏格拉底");
    await waitFor(() => expect(fetchMock).toHaveBeenCalled());
    const signal = (fetchMock.mock.calls[0]?.[1] as RequestInit | undefined)?.signal;
    fireEvent(screen.getByRole("dialog"), new Event("cancel", { cancelable: true }));
    expect(signal?.aborted).toBe(true);
  });

  it("preserves Enter on the full-results link", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
    open();
    type("苏格拉底");
    await waitFor(() => expect(releaseTitleSearch).toBeDefined());
    await act(async () => releaseTitleSearch?.([socrates]));
    const link = screen.getByText("查看全部结果");
    expect(fireEvent.keyDown(link, { key: "Enter" })).toBe(true);
    expect(routerPush).not.toHaveBeenCalled();
    expect(screen.getByRole("dialog")).toBeTruthy();
  });

  it.each(["清除", "删除搜索记录「苏格拉底」"])(
    "does not select history when Enter is pressed on %s",
    (name) => {
      vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
      window.localStorage.setItem("uk-search-history", JSON.stringify(["苏格拉底"]));
      open();
      const button = screen.getByRole("button", { name });
      expect(button.getAttribute("type")).toBe("button");
      expect(fireEvent.keyDown(button, { key: "Enter" })).toBe(true);
      expect((screen.getByRole("textbox", { name: "搜索" }) as HTMLInputElement).value).toBe("");
      expect(screen.queryByText("查看全部结果")).toBeNull();
    }
  );

  it("restores history focus and selection after deleting entries", () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
    window.localStorage.setItem(
      "uk-search-history",
      JSON.stringify(["热力学", "苏格拉底", "柏拉图"])
    );
    open();
    const input = screen.getByRole<HTMLInputElement>("textbox", { name: "搜索" });
    const selected = () =>
      document.getElementById(input.getAttribute("aria-activedescendant") ?? "");
    fireEvent.keyDown(input, { key: "ArrowDown" });
    fireEvent.keyDown(input, { key: "ArrowDown" });
    expect(selected()?.textContent).toBe("柏拉图");

    const earlier = screen.getByRole("button", { name: "删除搜索记录「苏格拉底」" });
    earlier.focus();
    fireEvent.click(earlier);
    expect(document.activeElement).toBe(input);
    expect(selected()?.textContent).toBe("柏拉图");

    const current = screen.getByRole("button", { name: "删除搜索记录「柏拉图」" });
    current.focus();
    fireEvent.click(current);
    expect(document.activeElement).toBe(input);
    expect(selected()?.textContent).toBe("热力学");
    fireEvent.keyDown(input, { key: "Enter" });
    expect(input.value).toBe("热力学");
  });

  it("restores history focus after clearing history", () => {
    window.localStorage.setItem("uk-search-history", JSON.stringify(["热力学"]));
    open();
    const input = screen.getByRole("textbox", { name: "搜索" });
    const clear = screen.getByRole("button", { name: "清除" });
    clear.focus();
    fireEvent.click(clear);

    expect(document.activeElement).toBe(input);
    expect(input.hasAttribute("aria-activedescendant")).toBe(false);
    expect(screen.queryByRole("listbox")).toBeNull();
  });

  it("does not toggle the mounted dialog on search shortcut repeat", () => {
    open();
    const shortcut = (repeat: boolean) =>
      fireEvent.keyDown(document, { key: "k", ctrlKey: true, repeat });

    expect(shortcut(true)).toBe(false);
    expect(screen.getByRole("dialog")).toBeDefined();
    expect(shortcut(false)).toBe(false);
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(shortcut(true)).toBe(false);
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(shortcut(false)).toBe(false);
    expect(screen.getByRole("dialog")).toBeDefined();
  });

  it.each(["cancel", "shortcut", "backdrop"])(
    "cancels queued input when closed by %s",
    async (method) => {
      vi.useFakeTimers();
      vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
      open();
      type("旧查询");
      if (method === "backdrop") fireEvent.click(screen.getByRole("dialog"));
      else if (method === "cancel")
        fireEvent(screen.getByRole("dialog"), new Event("cancel", { cancelable: true }));
      else fireEvent.keyDown(document, { key: "k", ctrlKey: true });
      expect(screen.queryByRole("dialog")).toBeNull();
      act(() => document.dispatchEvent(new Event("open-global-search")));
      await act(async () => vi.advanceTimersByTimeAsync(300));
      expect(releaseTitleSearch).toBeUndefined();
      expect(screen.queryByText("查看全部结果")).toBeNull();
      expect((screen.getByRole("textbox", { name: "搜索" }) as HTMLInputElement).value).toBe("");
    }
  );

  it("does not let queued input overwrite a chosen history entry", async () => {
    vi.useFakeTimers();
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
    window.localStorage.setItem("uk-search-history", JSON.stringify(["苏格拉底"]));
    open();
    type("旧查询");
    fireEvent.click(screen.getByRole("option"));
    expect(screen.getByText("查看全部结果").getAttribute("href")).toBe(
      `/search?q=${encodeURIComponent("苏格拉底")}`
    );
    await act(async () => vi.advanceTimersByTimeAsync(300));
    expect(screen.getByText("查看全部结果").getAttribute("href")).toBe(
      `/search?q=${encodeURIComponent("苏格拉底")}`
    );
  });

  it.each([{ isComposing: true }, { keyCode: 229 }])(
    "leaves IME keys to composition: %j",
    async (composition) => {
      vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
      open();
      type("苏格拉底");
      await waitFor(() => expect(releaseTitleSearch).toBeDefined());
      await act(async () =>
        releaseTitleSearch?.([
          socrates,
          { ...socrates, title: "柏拉图", url: "/philosophy/thinkers/plato" },
        ])
      );
      const input = screen.getByRole("textbox", { name: "搜索" });
      fireEvent.keyDown(input, { key: "ArrowDown", ...composition });
      expect(screen.getAllByRole("option")[0]!.getAttribute("aria-selected")).toBe("true");
      fireEvent.keyDown(input, { key: "ArrowDown" });
      fireEvent.keyDown(input, { key: "ArrowUp", ...composition });
      expect(screen.getAllByRole("option")[1]!.getAttribute("aria-selected")).toBe("true");
      fireEvent.keyDown(input, { key: "Escape", ...composition });
      fireEvent.keyDown(input, { key: "k", ctrlKey: true, ...composition });
      fireEvent.keyDown(input, { key: "Enter", ...composition });
      expect(screen.getByRole("dialog")).toBeTruthy();
      expect(routerPush).not.toHaveBeenCalled();
      fireEvent.keyDown(input, { key: "Enter" });
      expect(routerPush).toHaveBeenCalledWith("/philosophy/thinkers/plato");
    }
  );

  it("resets stale query and results when reopened", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
    open();
    type("苏格拉底");
    await waitFor(() => expect(releaseTitleSearch).toBeDefined());
    await act(async () => releaseTitleSearch?.([socrates]));
    expect(await screen.findByRole("option")).toBeTruthy();

    // Native cancellation is delivered as cancel; real Escape is covered in browser tests.
    fireEvent(screen.getByRole("dialog"), new Event("cancel", { cancelable: true }));
    expect(screen.queryByRole("dialog")).toBeNull();
    act(() => document.dispatchEvent(new Event("open-global-search")));
    expect(screen.queryByRole("option")).toBeNull();
    expect(screen.queryByRole("link", { name: "查看全部结果" })).toBeNull();
    expect((screen.getByRole("textbox", { name: "搜索" }) as HTMLInputElement).value).toBe("");
  });

  it("navigates with arrow keys and opens the active result with Enter", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
    open();
    type("苏格拉底");
    await waitFor(() => expect(releaseTitleSearch).toBeDefined());
    await act(async () => releaseTitleSearch?.([socrates]));
    await screen.findByRole("option");

    fireEvent.keyDown(screen.getByRole("textbox", { name: "搜索" }), { key: "ArrowDown" });
    fireEvent.keyDown(screen.getByRole("textbox", { name: "搜索" }), { key: "Enter" });
    expect(routerPush).toHaveBeenCalledWith("/philosophy/thinkers/socrates");
  });

  it("walks search history with arrow keys and re-runs it with Enter", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
    window.localStorage.setItem(
      "uk-search-history",
      JSON.stringify(["热力学第二定律", "苏格拉底"])
    );
    open();
    expect(await screen.findByText("搜索历史")).toBeTruthy();

    const input = screen.getByRole("textbox", { name: "搜索" });
    fireEvent.keyDown(input, { key: "ArrowDown" });
    fireEvent.keyDown(input, { key: "ArrowDown" });
    fireEvent.keyDown(input, { key: "Enter" });
    // Entering a history term fills the box and triggers a title search.
    expect((screen.getByRole("textbox", { name: "搜索" }) as HTMLInputElement).value).toBe(
      "苏格拉底"
    );
    await waitFor(() => expect(releaseTitleSearch).toBeDefined());
  });
});
