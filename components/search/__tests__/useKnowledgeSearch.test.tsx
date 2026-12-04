// @vitest-environment happy-dom
import { act, cleanup, renderHook, waitFor } from "@testing-library/react";
import { useLayoutEffect } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { BODY_SEARCH_TIMEOUT_MS, useKnowledgeSearch } from "../useKnowledgeSearch";
import type { SearchHit, SearchOptions } from "@/lib/search/client";

const titleHit = (url: string, title = url): SearchHit => ({
  title,
  subtitle: "",
  url,
  section: "physics",
  kind: "article",
  score: 1,
});

const searchMock =
  vi.fn<(q: string, limit?: number, options?: SearchOptions) => Promise<SearchHit[]>>();

vi.mock("@/lib/search/client", () => ({
  createSearchClient: () => ({ search: searchMock, dispose: () => {} }),
}));

function mockPhraseApi(hits: unknown[], echo?: string) {
  const fetchMock = vi.fn().mockImplementation((url: string) => {
    const params = new URL(url, "http://localhost").searchParams;
    const query = params.get("q") ?? "";
    const limit = Number(params.get("limit") ?? 20);
    return Promise.resolve({
      ok: true,
      json: async () => ({ query: echo ?? query, hits: hits.slice(0, limit) }),
    });
  });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.clearAllMocks();
  vi.useRealTimers();
});

describe("useKnowledgeSearch", () => {
  it.each([
    { input: "  " + "𠀀".repeat(121), expected: "𠀀".repeat(120) },
    { input: "热\ud800力学", expected: "热�力学" },
  ])("sends the same well-formed query to both tiers", async ({ input, expected }) => {
    searchMock.mockResolvedValue([]);
    const fetchMock = mockPhraseApi([
      { title: "正文", url: "/body", section: "physics", kind: "article" },
    ]);
    const { result } = renderHook(() => useKnowledgeSearch());
    act(() => result.current.setQuery(input));
    await waitFor(() => expect(result.current.searching).toBe(false));
    expect(searchMock).toHaveBeenCalledWith(expected, 30, {
      signal: expect.any(AbortSignal),
      onUnavailable: expect.any(Function),
    });
    expect(
      new URL(fetchMock.mock.calls[0]![0] as string, "http://localhost").searchParams.get("q")
    ).toBe(expected);
    expect(result.current.bodyResults).toHaveLength(1);
  });

  it("clears old title and body matches while a replacement query is pending", async () => {
    searchMock.mockResolvedValue([titleHit("/old-title")]);
    const fetchMock = mockPhraseApi([
      { title: "旧正文", url: "/old-body", section: "physics", kind: "article" },
    ]);
    const replacementCommits: { searching: boolean; titles: number; bodies: number }[] = [];
    const { result } = renderHook(() => {
      const search = useKnowledgeSearch();
      useLayoutEffect(() => {
        if (search.query === "新查询") {
          replacementCommits.push({
            searching: search.searching,
            titles: search.titleResults.length,
            bodies: search.bodyResults.length,
          });
        }
      }, [search]);
      return search;
    });
    act(() => result.current.setQuery("旧查询"));
    await waitFor(() => expect(result.current.searching).toBe(false));
    expect(result.current.titleResults).toHaveLength(1);
    expect(result.current.bodyResults).toHaveLength(1);
    searchMock.mockReturnValue(new Promise(() => {}));
    fetchMock.mockReturnValue(new Promise(() => {}));
    act(() => result.current.setQuery("新查询"));
    expect(replacementCommits[0]).toEqual({ searching: true, titles: 0, bodies: 0 });
    expect(result.current.searching).toBe(true);
    expect(result.current.titleResults).toEqual([]);
    expect(result.current.bodyResults).toEqual([]);
  });

  it.each(["replace", "clear", "unmount"])(
    "aborts in-flight title and body requests on %s",
    async (action) => {
      searchMock.mockReturnValue(new Promise(() => {}));
      let signal: AbortSignal | undefined;
      const fetchMock = vi.fn().mockImplementation((_url: string, init?: RequestInit) => {
        signal = init?.signal ?? undefined;
        return new Promise((_resolve, reject) => {
          signal?.addEventListener("abort", () =>
            reject(new DOMException("Aborted", "AbortError"))
          );
        });
      });
      vi.stubGlobal("fetch", fetchMock);
      const { result, unmount } = renderHook(() => useKnowledgeSearch());
      act(() => result.current.setQuery("旧查询"));
      await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
      const oldSignal = signal;
      const titleSignal = searchMock.mock.calls[0]?.[2]?.signal;
      await act(async () => {
        if (action === "unmount") unmount();
        else result.current.setQuery(action === "replace" ? "新查询" : "");
      });
      expect(oldSignal?.aborted).toBe(true);
      expect(titleSignal?.aborted).toBe(true);
      if (action !== "unmount") expect(result.current.searching).toBe(action === "replace");
    }
  );

  it("does not send a request cancelled before the debounce expires", async () => {
    vi.useFakeTimers();
    searchMock.mockResolvedValue([]);
    const fetchMock = mockPhraseApi([]);
    const { result } = renderHook(() => useKnowledgeSearch());
    act(() => result.current.setQuery("旧查询"));
    await act(async () => vi.advanceTimersByTimeAsync(179));
    act(() => result.current.setQuery(""));
    await act(async () => vi.advanceTimersByTimeAsync(500));
    expect(fetchMock).not.toHaveBeenCalled();
    expect(result.current.searching).toBe(false);
  });

  it("keeps loading until a slow title search finishes after the body tier", async () => {
    let release!: (hits: SearchHit[]) => void;
    searchMock.mockReturnValue(
      new Promise<SearchHit[]>((resolve) => {
        release = resolve;
      })
    );
    mockPhraseApi([{ title: "正文命中", url: "/body", section: "physics", kind: "article" }]);
    const { result } = renderHook(() => useKnowledgeSearch());
    act(() => result.current.setQuery("热力学"));
    await waitFor(() => expect(result.current.bodyResults).toHaveLength(1));
    expect(result.current.searching).toBe(true);
    await act(async () => release([titleHit("/title")]));
    expect(result.current.searching).toBe(false);
    expect(result.current.titleResults).toHaveLength(1);
  });

  it("keeps loading while only the body tier is pending", async () => {
    searchMock.mockResolvedValue([titleHit("/title")]);
    let release!: (value: { ok: false }) => void;
    vi.stubGlobal(
      "fetch",
      vi.fn().mockReturnValue(
        new Promise((resolve) => {
          release = resolve;
        })
      )
    );
    const { result } = renderHook(() => useKnowledgeSearch());
    act(() => result.current.setQuery("热力学"));
    await waitFor(() => expect(result.current.titleResults).toHaveLength(1));
    expect(result.current.searching).toBe(true);
    await waitFor(() => expect(fetch).toHaveBeenCalled());
    await act(async () => release({ ok: false }));
    expect(result.current.searching).toBe(false);
  });

  it("clears loading and ignores title completion after the query is emptied", async () => {
    let release!: (hits: SearchHit[]) => void;
    searchMock.mockReturnValue(
      new Promise<SearchHit[]>((resolve) => {
        release = resolve;
      })
    );
    mockPhraseApi([]);
    const { result } = renderHook(() => useKnowledgeSearch());
    act(() => result.current.setQuery("热力学"));
    expect(result.current.searching).toBe(true);
    act(() => result.current.setQuery(""));
    expect(result.current.searching).toBe(false);
    await act(async () => release([titleHit("/stale")]));
    expect(result.current.titleResults).toEqual([]);
    expect(result.current.searching).toBe(false);
  });

  it("settles a failed title search without losing body matches", async () => {
    searchMock.mockRejectedValue(new Error("index search failed"));
    mockPhraseApi([{ title: "正文命中", url: "/body", section: "physics", kind: "article" }]);
    const { result } = renderHook(() => useKnowledgeSearch());
    act(() => result.current.setQuery("热力学"));
    await waitFor(() => expect(result.current.bodyResults).toHaveLength(1));
    expect(result.current.searching).toBe(false);
    expect(result.current.titleResults).toEqual([]);
    expect(result.current.titleUnavailable).toBe(true);
    expect(result.current.bodyUnavailable).toBe(false);
  });

  it("shows title matches without waiting for the body search", async () => {
    searchMock.mockResolvedValue([titleHit("/a/1", "热力学第二定律")]);
    mockPhraseApi([]);

    const { result } = renderHook(() => useKnowledgeSearch());
    act(() => result.current.setQuery("热力学"));

    await waitFor(() => expect(result.current.titleResults.length).toBe(1));
    expect(result.current.titleResults[0]!.title).toBe("热力学第二定律");
  });

  it("adds body matches once the request returns", async () => {
    searchMock.mockResolvedValue([]);
    mockPhraseApi([
      {
        title: "熵",
        url: "/a/2",
        section: "physics",
        kind: "article",
        snippet: "…熵增…",
        matchStart: 1,
      },
    ]);

    const { result } = renderHook(() => useKnowledgeSearch());
    act(() => result.current.setQuery("熵增"));

    await waitFor(() => expect(result.current.bodyResults.length).toBe(1));
    expect(result.current.bodyResults[0]!.snippet).toBe("…熵增…");
  });

  it("does not repeat an article that already matched by title", async () => {
    searchMock.mockResolvedValue([titleHit("/a/1")]);
    mockPhraseApi([{ title: "x", url: "/a/1", section: "physics", kind: "article", snippet: "s" }]);

    const { result } = renderHook(() => useKnowledgeSearch());
    act(() => result.current.setQuery("热力学"));

    await waitFor(() => expect(result.current.searching).toBe(false));
    expect(result.current.titleResults.map((h) => h.url)).toEqual(["/a/1"]);
    expect(result.current.bodyResults).toEqual([]);
  });

  it("keeps a passage when a later curiosity hit points to the same article", async () => {
    const query = "五个最重要的数学常数";
    const url = "/mathematics/theorems/euler-identity";
    const passage = {
      ...titleHit(url, "欧拉恒等式"),
      section: "mathematics",
      snippet: `这个等式将${query}联系在一起：`,
      passageHash: `#:~:text=${query}`,
    };
    const curiosity = {
      ...titleHit(url, `等式里藏着${query}`),
      section: "mathematics",
      kind: "curiosity",
    };
    let deliverTitles!: (results: SearchHit[]) => void;
    searchMock.mockReturnValue(new Promise((resolve) => (deliverTitles = resolve)));
    mockPhraseApi([passage]);

    const { result } = renderHook(() => useKnowledgeSearch());
    act(() => result.current.setQuery(query));
    await waitFor(() => expect(result.current.bodyResults).toEqual([passage]));
    await act(async () => deliverTitles([curiosity]));

    expect(result.current.titleResults).toEqual([curiosity]);
    expect(result.current.bodyResults).toEqual([passage]);
  });

  it("fills the body result quota even when the first 20 passages repeat title hits", async () => {
    const shared = Array.from({ length: 20 }, (_, index) => titleHit(`/shared/${index}`));
    const bodyOnly = Array.from({ length: 30 }, (_, index) => titleHit(`/body/${index}`));
    searchMock.mockResolvedValue(shared);
    const fetchMock = mockPhraseApi([...shared, ...bodyOnly]);

    const { result } = renderHook(() => useKnowledgeSearch());
    act(() => result.current.setQuery("黑洞"));
    await waitFor(() => expect(result.current.searching).toBe(false));

    expect(result.current.bodyResults.map((hit) => hit.url)).toEqual(
      bodyOnly.slice(0, 20).map((hit) => hit.url)
    );
    expect(fetchMock).toHaveBeenCalledWith("/api/search?q=%E9%BB%91%E6%B4%9E&limit=50", {
      signal: expect.any(AbortSignal),
    });
  });

  it("discards a body response that answers an older query", async () => {
    searchMock.mockResolvedValue([]);
    // The API always echoes "旧查询", i.e. never the current one.
    mockPhraseApi([{ title: "stale", url: "/a/9", section: "physics", kind: "article" }], "旧查询");

    const { result } = renderHook(() => useKnowledgeSearch());
    act(() => result.current.setQuery("新查询"));

    await waitFor(() => expect(result.current.searching).toBe(false));
    expect(result.current.bodyResults).toEqual([]);
  });

  it("clears results when the query is emptied", async () => {
    searchMock.mockResolvedValue([titleHit("/a/1")]);
    mockPhraseApi([]);

    const { result } = renderHook(() => useKnowledgeSearch());
    act(() => result.current.setQuery("热力学"));
    await waitFor(() => expect(result.current.titleResults.length).toBe(1));

    act(() => result.current.setQuery(""));
    await waitFor(() => expect(result.current.titleResults).toEqual([]));
  });

  it("survives a failed body search and keeps title results", async () => {
    searchMock.mockResolvedValue([titleHit("/a/1")]);
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));

    const { result } = renderHook(() => useKnowledgeSearch());
    act(() => result.current.setQuery("热力学"));

    await waitFor(() => expect(result.current.searching).toBe(false));
    expect(result.current.titleResults).toHaveLength(1);
    expect(result.current.bodyResults).toEqual([]);
    expect(result.current.titleUnavailable).toBe(false);
    expect(result.current.bodyUnavailable).toBe(true);
  });

  it.each(["headers", "json"])("times out a hung %s read and ignores late hits", async (stage) => {
    vi.useFakeTimers();
    const title = titleHit("/title");
    searchMock.mockResolvedValue([title]);
    let release!: () => void;
    const gate = new Promise<void>((resolve) => {
      release = resolve;
    });
    const fetchBody = vi.fn(async (_url: string, _init: RequestInit) => {
      if (stage === "headers") await gate;
      return {
        ok: true,
        json: async () => {
          if (stage === "json") await gate;
          return { query: "热力学", hits: [titleHit("/late-body")] };
        },
      };
    });
    vi.stubGlobal("fetch", fetchBody);
    const { result } = renderHook(() => useKnowledgeSearch());
    act(() => result.current.setQuery("热力学"));
    await act(async () => vi.advanceTimersByTimeAsync(180));
    expect(result.current.searching).toBe(true);
    await act(async () => vi.advanceTimersByTimeAsync(BODY_SEARCH_TIMEOUT_MS));
    expect(fetchBody.mock.calls[0]?.[1].signal?.aborted).toBe(true);
    expect(result.current.searching).toBe(false);
    expect(result.current.bodyUnavailable).toBe(true);
    expect(result.current.titleResults).toEqual([title]);
    await act(async () => release());
    expect(result.current.bodyResults).toEqual([]);
    expect(result.current.bodyUnavailable).toBe(true);
  });

  it.each([
    null,
    { ...titleHit("/unsafe"), url: "//invalid.test" },
    { ...titleHit("/bad"), snippet: {} },
  ])("keeps malformed body hits out of the result list (%j)", async (hit) => {
    searchMock.mockResolvedValue([]);
    mockPhraseApi([hit]);
    const { result } = renderHook(() => useKnowledgeSearch());
    act(() => result.current.setQuery("热力学"));
    await waitFor(() => expect(result.current.bodyUnavailable).toBe(true));
    expect(result.current.bodyResults).toEqual([]);
  });
});
