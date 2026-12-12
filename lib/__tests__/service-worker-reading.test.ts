import { afterEach, describe, expect, it, vi } from "vitest";
import { readServiceWorkerSource } from "./service-worker-source";
import { HISTORY_EVENT_CATALOG } from "@/subjects/history/lib/history-catalog";
import { SCHOLARLY_SUMMARY } from "@/content/human-history/data/generated/scholarly-summary.js";
import { scholarlyReadingUrl } from "@/subjects/history/lib/scholarly-reading-url";

const origin = "https://episteme.example";
const path = "/philosophy/thinkers/socrates";
const html =
  '<html><link rel="stylesheet" href="/_next/static/a.css"><script src="/_next/static/a.js"></script><h1>苏格拉底</h1></html>';
const documentResponse = (body = html, headers = {}) =>
  new Response(body, {
    headers: { "Content-Type": "text/html", ...headers },
  });

function harness() {
  const entries = new Map<string, Map<string, Response>>();
  const storage = {
    open: vi.fn(async (name: string) => {
      if (!entries.has(name)) entries.set(name, new Map());
      const cache = entries.get(name)!;
      return {
        match: async (request: Request) => cache.get(request.url)?.clone(),
        put: vi.fn(async (request: Request, response: Response) => {
          cache.set(request.url, response);
        }),
        keys: async () => [...cache.keys()],
        delete: async (request: Request) => cache.delete(request.url),
      };
    }),
  };
  const fetch = vi.fn(async (request: Request) =>
    new URL(request.url).pathname.endsWith(".css")
      ? new Response("body{}", { headers: { "Content-Type": "text/css" } })
      : new URL(request.url).pathname.endsWith(".js")
        ? new Response("void 0", { headers: { "Content-Type": "text/javascript" } })
        : documentResponse()
  );
  const listeners = new Map<string, (event: unknown) => void>();
  const self = {
    location: { origin },
    addEventListener: (type: string, fn: (event: unknown) => void) => listeners.set(type, fn),
  };
  const sw = new Function(
    "self",
    "caches",
    "fetch",
    readServiceWorkerSource() +
      "\nreturn { retainReadingPage, retainReading, boundedBody, readingAssets, readingPath, PAGES_CACHE, STATIC_CACHE, readingJobs, networkFirst };"
  )(self, storage, fetch) as {
    retainReadingPage(path: string, signal: AbortSignal): Promise<void>;
    retainReading(event: ReturnType<typeof message>): Promise<void> | undefined;
    networkFirst(request: Request, name: string): Promise<Response>;
    boundedBody(response: Response, budget: { remaining: number }): Promise<Blob>;
    readingAssets(html: string): string[];
    readingPath(value: unknown): string | undefined;
    PAGES_CACHE: string;
    STATIC_CACHE: string;
    readingJobs: Map<string, { controller: AbortController }>;
  };
  const retained = () => entries.get(sw.PAGES_CACHE)?.get(origin + path);
  return { sw, entries, storage, fetch, retained, listeners };
}

function message(articlePath = path, id = "reader") {
  return {
    source: { type: "window", url: origin + "/philosophy/thinkers", id, postMessage: vi.fn() },
    data: { type: "episteme:retain-article", path: articlePath },
    waitUntil: vi.fn(),
  };
}

afterEach(() => vi.useRealTimers());

describe("soft-navigation offline companions", () => {
  it.each(["document", "script", "service"])(
    "recovers a temporarily unavailable %s before reopening offline",
    async (failure) => {
      const { sw, fetch, retained } = harness();
      const normal = fetch.getMockImplementation()!;
      let first = true;
      fetch.mockImplementation(async (request) => {
        const shouldFail =
          failure === "script" ? request.url.endsWith(".js") : request.headers.has("accept");
        if (first && shouldFail) {
          first = false;
          if (failure === "document") throw new TypeError("Failed to fetch");
          return new Response(null, { status: 503, headers: { "Cache-Control": "no-store" } });
        }
        return normal(request);
      });
      const event = message();
      await sw.retainReading(event);
      expect(retained()).toBeUndefined();
      expect(event.source.postMessage).toHaveBeenCalledWith({
        type: "episteme:retain-article-busy",
        path,
      });

      await sw.retainReading(event);
      fetch.mockRejectedValue(new TypeError("Offline"));
      const reopened = await sw.networkFirst(new Request(origin + path), sw.PAGES_CACHE);
      expect(reopened.status).toBe(200);
      expect(await reopened.text()).toContain("苏格拉底");
    }
  );

  it("keeps HTML only after missing bootstrap resources, without cookies or RSC headers", async () => {
    const { sw, fetch, retained, entries } = harness();
    await sw.retainReadingPage(path, new AbortController().signal);
    expect(await retained()?.text()).toContain("苏格拉底");
    expect(entries.get(sw.STATIC_CACHE)?.size).toBe(2);
    for (const [request] of fetch.mock.calls) {
      expect(request.credentials).toBe("omit");
      expect(request.redirect).toBe("error");
      expect(request.cache).toBe(request.headers.has("accept") ? "no-cache" : "force-cache");
      expect(request.headers.has("rsc")).toBe(false);
    }
    fetch.mockClear();
    await sw.retainReadingPage(path, new AbortController().signal);
    expect(fetch).toHaveBeenCalledOnce();
  });

  it.each(["private", "no-store", "NO-CACHE"])(
    "removes an old public copy when HTML becomes %s",
    async (control) => {
      const { sw, fetch, retained } = harness();
      await sw.retainReadingPage(path, new AbortController().signal);
      fetch.mockResolvedValue(documentResponse("private", { "Cache-Control": control }));
      await sw.retainReadingPage(path, new AbortController().signal);
      expect(retained()).toBeUndefined();
    }
  );

  it("discards a companion already preparing assets when navigation revokes the page", async () => {
    const { sw, fetch, retained } = harness();
    const normalResponse = fetch.getMockImplementation()!;
    let signalAssetStarted!: () => void;
    let finishAsset!: () => void;
    const assetStarted = new Promise<void>((resolve) => {
      signalAssetStarted = resolve;
    });
    const assetBlocked = new Promise<void>((resolve) => {
      finishAsset = resolve;
    });
    fetch.mockImplementation(async (request) => {
      if (request.url.endsWith(".css")) {
        signalAssetStarted();
        await assetBlocked;
      }
      if (request.url.endsWith(path) && !request.headers.has("accept")) {
        return documentResponse("private", { "Cache-Control": "no-store" });
      }
      return normalResponse(request);
    });

    const companion = sw.retainReading(message());
    await assetStarted;
    const previous = sw.readingJobs.get("reader")!;
    await sw.networkFirst(new Request(origin + path), sw.PAGES_CACHE);
    finishAsset();
    await companion;

    expect(retained()).toBeUndefined();
    expect(previous.controller.signal.aborted).toBe(true);
  });

  it.each(["text/x-component", "application/json"])(
    "never stores %s as a document",
    async (type) => {
      const { sw, fetch, retained } = harness();
      fetch.mockResolvedValue(new Response("not HTML", { headers: { "Content-Type": type } }));
      await sw.retainReadingPage(path, new AbortController().signal);
      expect(retained()).toBeUndefined();
    }
  );

  it("does not commit HTML when a bootstrap fetch fails", async () => {
    const { sw, fetch, retained } = harness();
    const original = fetch.getMockImplementation()!;
    fetch.mockImplementation(async (request) => {
      if (request.url.endsWith(".js")) throw new Error("connection lost");
      return original(request);
    });
    await expect(sw.retainReadingPage(path, new AbortController().signal)).rejects.toThrow();
    expect(retained()).toBeUndefined();
  });

  it("does not accept an HTML error page as a bootstrap script", async () => {
    const { sw, fetch, retained } = harness();
    fetch.mockResolvedValue(documentResponse());
    await expect(sw.retainReadingPage(path, new AbortController().signal)).rejects.toThrow("asset");
    expect(retained()).toBeUndefined();
  });

  it.each([
    ["/_next/static/a.js", "text/javascript"],
    ["/_next/static/a.css", "text/css"],
  ])("replaces a cached HTML fallback before keeping offline bootstrap %s", async (asset, type) => {
    const { sw, entries, fetch, retained } = harness();
    const url = origin + asset;
    entries.set(sw.STATIC_CACHE, new Map([[url, documentResponse("Fallback page")]]));

    await sw.retainReadingPage(path, new AbortController().signal);

    expect(fetch.mock.calls.map(([request]) => request.url)).toContain(url);
    expect(entries.get(sw.STATIC_CACHE)?.get(url)?.headers.get("content-type")).toBe(type);
    expect(await retained()?.text()).toContain("苏格拉底");
  });

  it("stores deployment-tagged styles and scripts with their complete request URLs", async () => {
    const { sw, entries, fetch, retained } = harness();
    const deploymentQuery = "?dpl=dpl_83-f";
    const tagged = html.replace(/\.(css|js)"/g, `.$1${deploymentQuery}"`);
    fetch.mockResolvedValueOnce(documentResponse(tagged));
    await sw.retainReadingPage(path, new AbortController().signal);
    expect(await retained()?.text()).toContain("苏格拉底");
    expect([...(entries.get(sw.STATIC_CACHE)?.keys() ?? [])]).toEqual([
      origin + "/_next/static/a.css" + deploymentQuery,
      origin + "/_next/static/a.js" + deploymentQuery,
    ]);
    expect(sw.readingAssets('<script src="/_next/static/chunk.js?token=other"></script>')).toEqual(
      []
    );
  });

  it.each(["天体物理--致密星——白矮星与中子星", "宇宙学基础--暗物质候选粒子WIMP与轴子"])(
    "retains a canonical Chinese article (%s) and its bootstrap",
    async (slug) => {
      const { entries, fetch, sw } = harness();
      const article = encodeURI(`/cosmology/knowledge-base/${slug}`);
      await sw.retainReading(message(article));

      expect(fetch.mock.calls[0]?.[0].url).toBe(origin + article);
      expect(
        await entries
          .get(sw.PAGES_CACHE)
          ?.get(origin + article)
          ?.text()
      ).toContain("<h1>");
      expect(entries.get(sw.STATIC_CACHE)?.size).toBe(2);
    }
  );

  it("accepts the canonical paths published by the history lecture and event catalogs", () => {
    const { sw } = harness();
    const lectures = Object.keys(SCHOLARLY_SUMMARY).map(scholarlyReadingUrl);
    const events = HISTORY_EVENT_CATALOG.map(
      ({ title }) => `/human-history/events/${encodeURIComponent(title)}`
    );
    expect(lectures.length).toBeGreaterThan(0);
    expect(events.length).toBeGreaterThan(0);
    expect(lectures.filter((url) => sw.readingPath(url) !== url)).toEqual([]);
    expect(events.filter((url) => sw.readingPath(url) !== url)).toEqual([]);
  });

  it.each([
    "/api/search/private",
    "/_next/static/a.js",
    path + "?draft=1",
    path + "#notes",
    "/cosmology/knowledge-base/%2e%2e",
    "/cosmology/knowledge-base/%2Fx",
    "/cosmology/knowledge-base/%5Cx",
    "/cosmology/knowledge-base/%00x",
    "/cosmology/knowledge-base/x%3Fq",
    "/cosmology/knowledge-base/x%23hash",
    "/cosmology/knowledge-base/%73lug",
    "/cosmology/knowledge-base/%E9",
    "/cosmology/knowledge-base/中子星与脉冲星",
    "https://other.example/a/b/c",
    "/daily",
  ])("rejects non-canonical target %s", (value) => {
    expect(harness().sw.readingPath(value)).toBeUndefined();
  });

  it("collects only document bootstrap assets, not preloads, images or external scripts", () => {
    const { sw } = harness();
    expect(
      sw.readingAssets(
        html +
          '<script src="/_next/static/../../api/private.js"></script>' +
          '<link rel="preload" href="/_next/static/not-used.js"><script src="https://other.example/x.js"></script><img src="/huge.png"><script src="/_next/static/a.js"></script>'
      )
    ).toEqual(["/_next/static/a.css", "/_next/static/a.js"]);
    expect(() =>
      sw.readingAssets(
        Array.from({ length: 49 }, (_, i) => `<script src="/_next/static/${i}.js"></script>`).join(
          ""
        )
      )
    ).toThrow("budget");
  });
});

describe("bounded reading work", () => {
  it("does not commit documents larger than the HTML budget", async () => {
    const { sw, fetch, retained } = harness();
    fetch.mockResolvedValue(documentResponse("x".repeat(1024 * 1024 + 1)));
    await expect(sw.retainReadingPage(path, new AbortController().signal)).rejects.toThrow(
      "budget"
    );
    expect(retained()).toBeUndefined();
  });

  it("bounds the total new bootstrap bytes rather than only each asset", async () => {
    const { sw, fetch, retained } = harness();
    const original = fetch.getMockImplementation()!;
    fetch.mockImplementation(async (request) =>
      request.url.endsWith(".css") || request.url.endsWith(".js")
        ? new Response(new Uint8Array(5 * 1024 * 1024), {
            headers: {
              "Content-Type": request.url.endsWith(".css") ? "text/css" : "text/javascript",
            },
          })
        : original(request)
    );
    await expect(sw.retainReadingPage(path, new AbortController().signal)).rejects.toThrow(
      "budget"
    );
    expect(retained()).toBeUndefined();
  });

  it("counts streamed bytes even without Content-Length and cancels oversized bodies", async () => {
    const cancel = vi.fn();
    const response = new Response(
      new ReadableStream({
        start(controller) {
          controller.enqueue(new Uint8Array(5));
          controller.enqueue(new Uint8Array(5));
        },
        cancel,
      })
    );
    await expect(harness().sw.boundedBody(response, { remaining: 8 })).rejects.toThrow("budget");
    expect(cancel).toHaveBeenCalledOnce();
  });

  it("checks declared size before reading the body", async () => {
    const cancel = vi.fn();
    const response = new Response(new ReadableStream({ cancel }), {
      headers: { "Content-Length": "100" },
    });
    await expect(harness().sw.boundedBody(response, { remaining: 8 })).rejects.toThrow("budget");
    expect(cancel).toHaveBeenCalledOnce();
  });

  it("accepts a real window client after History navigation, registers lifetime synchronously and deduplicates", async () => {
    const { sw, listeners, fetch } = harness();
    const event = message();
    listeners.get("message")!(event);
    expect(event.waitUntil).toHaveBeenCalledOnce();
    const work = event.waitUntil.mock.calls[0]![0];
    expect(sw.retainReading(event)).toBe(work);
    await work;
    expect(fetch).toHaveBeenCalled();
    expect(sw.readingJobs.size).toBe(0);
    expect(
      sw.retainReading({
        ...message(),
        source: { ...event.source, url: "https://foreign.example/" },
      })
    ).toBeUndefined();
  });

  it("allows two tabs and aborts obsolete work from the same reader", async () => {
    const { sw, fetch } = harness();
    fetch.mockImplementation(
      (request) =>
        new Promise((_resolve, reject) => {
          request.signal.addEventListener("abort", () => reject(new Error("aborted")), {
            once: true,
          });
        })
    );
    const first = sw.retainReading(message());
    const previous = sw.readingJobs.get("reader")!;
    const second = sw.retainReading(message(path, "second"));
    const third = message(path, "third");
    expect(sw.retainReading(third)).toBeUndefined();
    expect(third.source.postMessage).toHaveBeenCalledWith({
      type: "episteme:retain-article-busy",
      path,
    });
    const replacement = sw.retainReading(message("/philosophy/thinkers/plato"));
    expect(previous.controller.signal.aborted).toBe(true);
    for (const job of sw.readingJobs.values()) job.controller.abort();
    await Promise.all([first, second, replacement]);
    expect(sw.readingJobs.size).toBe(0);
  });

  it("aborts the complete request when its deadline expires", async () => {
    vi.useFakeTimers();
    const { sw, fetch } = harness();
    fetch.mockImplementation(
      (request) =>
        new Promise((_resolve, reject) => {
          request.signal.addEventListener("abort", () => reject(new Error("aborted")), {
            once: true,
          });
        })
    );
    const event = message();
    const work = sw.retainReading(event);
    await vi.advanceTimersByTimeAsync(20_000);
    await work;
    expect(sw.readingJobs.size).toBe(0);
    expect(event.source.postMessage).toHaveBeenCalledWith({
      type: "episteme:retain-article-busy",
      path,
    });
  });

  it("keeps the deadline after headers while the document body is still streaming", async () => {
    vi.useFakeTimers();
    const { sw, fetch, retained } = harness();
    fetch.mockImplementation(
      async (request) =>
        new Response(
          new ReadableStream({
            start(controller) {
              controller.enqueue(new TextEncoder().encode("<html>"));
              request.signal.addEventListener(
                "abort",
                () => controller.error(new Error("aborted")),
                { once: true }
              );
            },
          }),
          { headers: { "Content-Type": "text/html" } }
        )
    );
    const work = sw.retainReading(message());
    await vi.advanceTimersByTimeAsync(20_000);
    await work;
    expect(retained()).toBeUndefined();
    expect(sw.readingJobs.size).toBe(0);
  });
});
