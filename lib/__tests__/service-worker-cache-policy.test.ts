import { readServiceWorkerSource } from "./service-worker-source";
import { describe, expect, it, vi } from "vitest";

const origin = "https://episteme.example";
const source = readServiceWorkerSource();

function harness(names: string[] = []) {
  const entries = new Map<string, Response>();
  const cache = {
    match: vi.fn(async (key: RequestInfo) => entries.get(typeof key === "string" ? key : key.url)),
    put: vi.fn(async (key: Request, response: Response) => {
      entries.set(key.url, response);
    }),
    delete: vi.fn(async (key: RequestInfo) =>
      entries.delete(typeof key === "string" ? key : key.url)
    ),
    keys: vi.fn(async () => [...entries.keys()]),
  };
  const storage = {
    match: vi.fn((key: RequestInfo) => cache.match(key)),
    open: vi.fn(async () => cache),
    keys: vi.fn(async () => names),
    delete: vi.fn<(name: string) => Promise<boolean>>().mockResolvedValue(true),
  };
  const listeners = new Map<string, (event: unknown) => void>();
  const self = {
    location: { origin },
    clients: { claim: vi.fn() },
    addEventListener: (type: string, handler: (event: unknown) => void) =>
      listeners.set(type, handler),
  };
  const fetch = vi.fn(async () => new Response("network"));
  const sw = new Function(
    "self",
    "caches",
    "fetch",
    `${source}\nreturn { storeResponse, readCached, networkFirst };`
  )(self, storage, fetch) as {
    storeResponse(
      request: Request,
      response: Response,
      name: string,
      limit?: number
    ): Promise<void>;
    readCached(request: Request, name: string): Promise<Response | undefined>;
    networkFirst(request: Request, name: string): Promise<Response>;
  };
  return { sw, cache, storage, entries, listeners, fetch, self };
}

describe("service worker persistence permissions", () => {
  it("keeps an overlapping public cache write from restoring a revoked page", async () => {
    const { sw, cache, entries } = harness();
    const request = new Request(origin + "/page");
    entries.set(request.url, new Response("previous public page"));
    let signalWrite!: () => void;
    let finishWrite!: () => void;
    const writeStarted = new Promise<void>((resolve) => {
      signalWrite = resolve;
    });
    const writeBlocked = new Promise<void>((resolve) => {
      finishWrite = resolve;
    });
    cache.put.mockImplementationOnce(async (key, response) => {
      signalWrite();
      await writeBlocked;
      entries.set(key.url, response);
    });

    const write = sw.storeResponse(request, new Response("public page"), "pages");
    await writeStarted;
    const revoke = sw.storeResponse(
      request,
      new Response("private page", { headers: { "Cache-Control": "no-store" } }),
      "pages"
    );
    const duringRevocation = await sw.readCached(request, "pages");
    finishWrite();
    await Promise.all([write, revoke]);

    expect(duringRevocation).toBeUndefined();
    expect(entries.has(request.url)).toBe(false);
  });

  it.each([
    [403, "no-store"],
    [401, "private"],
    [503, "public, no-cache"],
  ])("revokes an old public copy after HTTP %i with %s", async (status, control) => {
    const { sw, entries, fetch } = harness();
    const request = new Request(origin + "/page");
    entries.set(request.url, new Response("old public page"));
    fetch.mockResolvedValue(
      new Response("unavailable", {
        status,
        headers: { "Cache-Control": control },
      })
    );
    expect((await sw.networkFirst(request, "pages")).status).toBe(status);
    expect(entries.has(request.url)).toBe(false);
    fetch.mockRejectedValue(new Error("offline"));
    expect((await sw.networkFirst(request, "pages")).status).toBe(503);
  });

  it.each([404, 503])(
    "retains the public offline copy after an ordinary HTTP %i",
    async (status) => {
      const { sw, entries, fetch } = harness();
      const request = new Request(origin + "/page");
      entries.set(request.url, new Response("old public page"));
      fetch.mockResolvedValue(new Response("unavailable", { status }));
      expect((await sw.networkFirst(request, "pages")).status).toBe(status);
      fetch.mockRejectedValue(new Error("offline"));
      expect(await (await sw.networkFirst(request, "pages")).text()).toBe("old public page");
    }
  );

  it.each([
    "no-store",
    "PRIVATE, max-age=0",
    'public, no-cache="Set-Cookie"',
    "max-age=0, NO-STORE",
  ])(
    "does not retain a successful %s response, and removes a prior public copy",
    async (control) => {
      const { sw, cache, entries } = harness();
      const request = new Request(origin + "/page");
      entries.set(request.url, new Response("old public page"));
      await sw.storeResponse(
        request,
        new Response("private", { headers: { "Cache-Control": control } }),
        "pages",
        60
      );
      expect(cache.put).not.toHaveBeenCalled();
      expect(entries.has(request.url)).toBe(false);
    }
  );

  it.each<RequestInit>([
    { cache: "no-store" },
    { headers: { Authorization: "Bearer test" } },
    { headers: { "Cache-Control": "NO-STORE" } },
  ])("never reads or writes a cache for a non-persistent request: %j", async (options) => {
    const { sw, cache } = harness();
    const request = new Request(origin + "/page", options);
    await sw.storeResponse(request, new Response("fresh"), "pages");
    expect(await sw.readCached(request, "pages")).toBeUndefined();
    expect(cache.put).not.toHaveBeenCalled();
    expect(cache.match).not.toHaveBeenCalled();
  });
});

describe("cached entry validation", () => {
  it.each([
    ["/_next/static/a.js?dpl=dpl_fixture", "application/javascript"],
    ["/_next/static/a.css", "text/css"],
  ])(
    "retains a valid Next asset when a fresh request returns an HTML fallback (%s)",
    async (path, type) => {
      const { sw, cache } = harness();
      const request = new Request(origin + path);
      await sw.storeResponse(
        request,
        new Response("valid asset", { headers: { "Content-Type": type } }),
        "static"
      );
      await sw.storeResponse(
        request,
        new Response("Fallback page", { headers: { "Content-Type": "text/html" } }),
        "static"
      );

      expect(cache.put).toHaveBeenCalledOnce();
      expect(cache.delete).not.toHaveBeenCalled();
      expect(await (await sw.readCached(request, "static"))?.text()).toBe("valid asset");
    }
  );

  it("does not remove a public replacement while clearing an invalid cached snapshot", async () => {
    const { sw, cache, entries } = harness();
    const request = new Request(origin + "/universe-physics/physics/classical-mechanics");
    const stale = new Response("old private page", { headers: { "Cache-Control": "private" } });
    entries.set(request.url, stale);
    let lookupStarted!: () => void;
    let releaseLookup!: (response: Response) => void;
    const started = new Promise<void>((resolve) => {
      lookupStarted = resolve;
    });
    const lookup = new Promise<Response>((resolve) => {
      releaseLookup = resolve;
    });
    cache.match.mockImplementationOnce(() => {
      lookupStarted();
      return lookup;
    });

    const fallback = sw.readCached(request, "pages");
    await started;
    await sw.storeResponse(request, new Response("new public page"), "pages");
    releaseLookup(stale);
    expect(await fallback).toBeUndefined();
    const fresh = await sw.readCached(request, "pages");
    expect(await fresh?.text()).toBe("new public page");
  });

  it.each(["no-store", "private", "no-cache"])(
    "does not replay a cached %s response",
    async (control) => {
      const { sw, entries } = harness();
      const request = new Request(origin + "/daily");
      entries.set(request.url, new Response("old day", { headers: { "Cache-Control": control } }));
      expect(await sw.readCached(request, "pages")).toBeUndefined();
      expect(entries.has(request.url)).toBe(false);
    }
  );

  it("does not serve homepage HTML under an uncached article URL", async () => {
    const { sw, entries, fetch } = harness();
    entries.set("/", new Response("homepage"));
    fetch.mockRejectedValue(new Error("offline"));
    expect((await sw.networkFirst(new Request(origin + "/unseen-article"), "pages")).status).toBe(
      503
    );
  });

  it("does not search unrelated cache buckets for an offline fallback", async () => {
    const { sw, storage, fetch } = harness();
    storage.match.mockResolvedValue(new Response("foreign cached content"));
    fetch.mockRejectedValue(new Error("offline"));
    expect((await sw.networkFirst(new Request(origin + "/page"), "pages")).status).toBe(503);
    expect(storage.match).not.toHaveBeenCalled();
  });
});

describe("service worker cache ownership", () => {
  it.each(["keys", "delete"] as const)(
    "still claims clients when cache %s maintenance fails",
    async (method) => {
      const { listeners, storage, self } = harness(["pages-v3"]);
      storage[method].mockRejectedValue(new Error("storage unavailable"));
      let work!: Promise<void>;
      listeners.get("activate")!({
        waitUntil: (promise: Promise<void>) => {
          work = promise;
        },
      });
      await work;
      expect(self.clients.claim).toHaveBeenCalledOnce();
    }
  );
  it("retires legacy and old Episteme buckets while preserving unrelated caches", async () => {
    const { listeners, storage, self } = harness([
      "pages-v3",
      "assets-v2",
      "episteme-pages-v1",
      "unrelated-cache",
    ]);
    let work!: Promise<void>;
    listeners.get("activate")!({
      waitUntil: (promise: Promise<void>) => {
        work = promise;
      },
    });
    await work;
    expect(storage.delete.mock.calls.map(([name]) => name)).toEqual([
      "pages-v3",
      "assets-v2",
      "episteme-pages-v1",
    ]);
    expect(self.clients.claim).toHaveBeenCalledOnce();
  });
});
