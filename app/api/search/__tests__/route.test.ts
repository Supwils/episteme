import { describe, expect, it, vi } from "vitest";
import { GET, SEARCH_CACHE_CONTROL } from "@/app/api/search/route";
import { MIN_HAN_QUERY } from "@/lib/search/phrase";
import * as corpusStore from "@/lib/search/corpus-store";

interface Body {
  query: string;
  hits: {
    title: string;
    url: string;
    section: string;
    snippet: string;
    matchStart: number;
    exact: boolean;
    passageHash?: string;
  }[];
}

const call = async (query: string, extra = "") => {
  const response = await GET(
    new Request(`http://localhost/api/search?q=${encodeURIComponent(query)}${extra}`)
  );
  return { response, body: (await response.json()) as Body };
};

describe("GET /api/search", () => {
  it("finds articles by a phrase from the middle of their prose", async () => {
    const { response, body } = await call("热力学第二定律");
    expect(response.status).toBe(200);
    expect(body.hits.length).toBeGreaterThan(0);
    expect(body.hits.every((h) => h.url.startsWith("/"))).toBe(true);
    expect(body).not.toHaveProperty("bodyAvailable");
  });

  it("returns the phrase in context, positioned for highlighting", async () => {
    const { body } = await call("自然选择");
    const hit = body.hits[0]!;
    expect(hit.snippet).toContain("自然选择");
    expect(hit.snippet.slice(hit.matchStart, hit.matchStart + 4)).toBe("自然选择");
  });

  it.each([
    {
      q: "POINCARÉ",
      url: "/mathematics/concepts/topology",
      hash: "#:~:text=",
      ending: "&text=Poincaré",
    },
    {
      q: "央行政策利率 → 银行间拆借利率",
      url: "/economics/knowledge-base/central-banking-monetary-transmission",
      hash: "#货币政策的传统工具箱",
      ending: "#货币政策的传统工具箱",
    },
    {
      q: "器身布满饕餮纹与盘龙纹",
      url: "/arts/media/sculpture-materials",
      hash: "#青铜-空心的巨人:~:text=",
      ending: "中国国家博物馆藏",
    },
  ])(
    "returns the passage destination for $q with the original article URL",
    async ({ q, url, hash, ending }) => {
      const { body } = await call(q, "&limit=50");
      const hit = body.hits.find((entry) => entry.url === url);
      expect(hit?.exact).toBe(true);
      const hrefFragment = decodeURIComponent(hit?.passageHash ?? "");
      expect(hrefFragment.startsWith(hash)).toBe(true);
      expect(hrefFragment.endsWith(ending)).toBe(true);
      expect(hit).not.toHaveProperty("fragment");
      expect(hit).not.toHaveProperty("imageLocation");
    }
  );

  it("is cacheable — the corpus only changes when a deployment does", async () => {
    const { response } = await call("热力学");
    expect(response.headers.get("cache-control")).toBe(SEARCH_CACHE_CONTROL);
  });

  it("keeps the complete response shape and cache policy for a query with no hits", async () => {
    const query = "xqzvtrfakephrase";
    const { response, body } = await call(query);
    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toBe(SEARCH_CACHE_CONTROL);
    expect(body).toEqual({ query, hits: [] });
  });

  it.each(["熵".repeat(MIN_HAN_QUERY - 1), "AI"])(
    "skips loading the corpus for a query below the phrase minimum: %s",
    async (query) => {
      const spy = vi.spyOn(corpusStore, "getPhraseCorpus");
      try {
        const { response, body } = await call(query);
        expect(response.status).toBe(200);
        expect(response.headers.get("cache-control")).toBe(SEARCH_CACHE_CONTROL);
        expect(body).toEqual({ query, hits: [] });
        expect(spy).not.toHaveBeenCalled();
      } finally {
        spy.mockRestore();
      }
    }
  );

  it.each(["", "?q=%20%20"])(
    "returns a cacheable empty response without loading the corpus (%s)",
    async (suffix) => {
      const spy = vi.spyOn(corpusStore, "getPhraseCorpus");
      try {
        const response = await GET(new Request(`http://localhost/api/search${suffix}`));
        expect(response.status).toBe(200);
        expect(response.headers.get("cache-control")).toBe(SEARCH_CACHE_CONTROL);
        await expect(response.json()).resolves.toEqual({ query: "", hits: [] });
        expect(spy).not.toHaveBeenCalled();
      } finally {
        spy.mockRestore();
      }
    }
  );

  it("caps the number of hits a caller can request", async () => {
    const { body } = await call("知识", "&limit=9999");
    expect(body.hits.length).toBeLessThanOrEqual(50);
  });

  it.each(["", "&limit=", "&limit=%20%20"])(
    "uses the default result limit when missing or blank (%s)",
    async (extra) => {
      const { body } = await call("知识", extra);
      const { body: explicit } = await call("知识", "&limit=20");
      expect(explicit.hits).toHaveLength(20);
      expect(body.hits).toEqual(explicit.hits);
    }
  );

  it.each(["0", "-5"])("retains the lower bound for an explicit limit of %s", async (limit) => {
    const { body } = await call("知识", `&limit=${limit}`);
    expect(body.hits).toHaveLength(1);
  });

  it("ignores a malformed limit instead of returning nothing", async () => {
    const { body } = await call("热力学第二定律", "&limit=abc");
    expect(body.hits.length).toBeGreaterThan(0);
  });

  it("echoes the query so a client can discard stale responses", async () => {
    const { body } = await call("熵增");
    expect(body.query).toBe("熵增");
  });

  it.each([
    { input: "热".repeat(119) + "𠀀", expected: "热".repeat(119) + "𠀀" },
    { input: "𠀀".repeat(121), expected: "𠀀".repeat(120) },
    { input: "  自然选择  ", expected: "自然选择" },
  ])("echoes the complete query within the code-point budget", async ({ input, expected }) => {
    const { body } = await call(input);
    expect(body.query).toBe(expected);
    expect(body.query.isWellFormed()).toBe(true);
  });

  it.each(["q=熵&q=引力", "q=&q=", "q=熵&limit=5&limit=50"])(
    "rejects repeated query parameters instead of picking one silently (%s)",
    async (queryString) => {
      const response = await GET(new Request(`http://localhost/api/search?${queryString}`));
      expect(response.status).toBe(400);
      expect(response.headers.get("cache-control")).toBe("private, no-store");
      await expect(response.json()).resolves.toEqual({ error: "Duplicate query parameter" });
    }
  );

  it("marks an unavailable corpus without letting the CDN cache the response", async () => {
    const spy = vi.spyOn(corpusStore, "getPhraseCorpus").mockResolvedValue({
      corpus: { text: "", offsets: [] },
      docs: [],
    });
    try {
      const response = await GET(new Request("http://localhost/api/search?q=热力学"));
      expect(response.status).toBe(200);
      expect(response.headers.get("cache-control")).toBe("private, no-store");
      await expect(response.json()).resolves.toEqual({
        query: "热力学",
        hits: [],
        bodyAvailable: false,
      });
    } finally {
      spy.mockRestore();
    }
  });
});
