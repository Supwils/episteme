import { isSafeInternalPath } from "@/lib/urls";
import type { SearchEngine, SearchHit } from "./engine";
import type { WorkerRequest, WorkerResponse } from "./worker-runtime";
import { normalizeSearchQuery } from "./query";

export type { SearchHit } from "./engine";
export { loadArtifact } from "./artifact";

export const SEARCH_WORKER_URL = "/search.worker.js";
/** Hung workers (404 that never fires `error`, frozen isolate) must not leave
 *  overlay searches pending forever. After this, fall back to the main thread. */
export const SEARCH_WORKER_TIMEOUT_MS = 4000;
/** Before the worker reports `ready` the first answer includes fetching and
 *  parsing the ~3.9 MB index; falling back to the main thread at 4 s would
 *  redo exactly that work on the UI thread on slow connections. */
export const SEARCH_WORKER_COLD_TIMEOUT_MS = 20000;

export interface SearchOptions {
  signal?: AbortSignal;
  /** Distinguishes an unavailable title index from a completed empty search. */
  onUnavailable?: () => void;
}

export interface SearchClient {
  search(query: string, limit?: number, options?: SearchOptions): Promise<SearchHit[]>;
  /** Start loading + parsing the index before the first query (overlay open). */
  warmup(): void;
  dispose(): void;
}

/**
 * Title-tier search. Prefer a classic Worker served from `public/search.worker.js`
 * (esbuild IIFE, no Turbopack chunk wrapper). Turbopack's `new Worker(new URL())`
 * path still crashes in real browsers: the chunk runtime reads
 * `document.currentScript` inside the worker. If the worker 404s or errors, fall
 * back to a main-thread client that dynamic-imports MiniSearch so the layout
 * bundle does not pay for it on the happy path.
 *
 * `warmup()` starts fetch+parse after overlay-open, on idle (200ms timeout) for
 * the main-thread fallback so the open interaction is not itself a long task.
 */
function createMainThreadClient(): SearchClient {
  let enginePromise: Promise<SearchEngine | null> | null = null;
  let cancelLoad: (() => void) | null = null;
  let idleHandle: number | null = null;

  const engine = () => {
    if (enginePromise) return enginePromise;

    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout> | undefined;
    const deadline = new Promise<null>((resolve) => {
      cancelLoad = () => {
        clearTimeout(timer);
        controller.abort();
        resolve(null);
      };
      timer = setTimeout(cancelLoad, SEARCH_WORKER_COLD_TIMEOUT_MS);
    });
    const load = Promise.all([
      import("./artifact"),
      import("./engine"),
      import("./validate-artifact"),
    ]).then(async ([{ loadArtifact }, { loadEngine }, { validateSearchIndexArtifact }]) => {
      if (controller.signal.aborted) return null;
      const artifact = await loadArtifact(controller.signal);
      return controller.signal.aborted ? null : loadEngine(validateSearchIndexArtifact(artifact));
    });
    // Settle searches even if the response body does not react to abort.
    const attempt: Promise<SearchEngine | null> = Promise.race([load, deadline])
      .catch(() => null)
      .then((result) => {
        clearTimeout(timer);
        if (enginePromise === attempt) {
          cancelLoad = null;
          if (!result) enginePromise = null;
        }
        return result;
      });
    enginePromise = attempt;
    return enginePromise;
  };

  const startEngine = () => {
    idleHandle = null;
    void engine();
  };

  return {
    async search(query, limit = 20, { onUnavailable, signal } = {}) {
      if (signal?.aborted) return [];
      if (idleHandle !== null && typeof cancelIdleCallback === "function") {
        cancelIdleCallback(idleHandle);
        idleHandle = null;
      }
      const attempt = engine();
      const loaded = await attempt;
      if (signal?.aborted || (loaded && enginePromise !== attempt)) return [];
      if (loaded) return loaded.search(query, limit);
      onUnavailable?.();
      return [];
    },
    warmup() {
      if (enginePromise || idleHandle !== null) return;
      if (typeof requestIdleCallback === "function") {
        idleHandle = requestIdleCallback(startEngine, { timeout: 200 });
        return;
      }
      startEngine();
    },
    dispose() {
      if (idleHandle !== null && typeof cancelIdleCallback === "function") {
        cancelIdleCallback(idleHandle);
      }
      idleHandle = null;
      cancelLoad?.();
      cancelLoad = null;
      enginePromise = null;
    },
  };
}

type PendingSearch = {
  query: string;
  limit: number;
  options: SearchOptions;
  resolve: (hits: SearchHit[]) => void;
  cleanup: () => void;
};

/** Title-index hits must be same-origin article paths. A compromised or
 *  confused worker must not be able to hand the overlay `javascript:` or
 *  protocol-relative URLs. */
export function isSafeSearchHit(hit: unknown): hit is SearchHit {
  if (!hit || typeof hit !== "object") return false;
  const candidate = hit as Partial<SearchHit>;
  if (typeof candidate.title !== "string" || typeof candidate.url !== "string") return false;
  return isSafeInternalPath(candidate.url);
}

function safeHits(hits: unknown): SearchHit[] {
  return Array.isArray(hits) ? hits.filter(isSafeSearchHit) : [];
}

function createWorkerClient(): SearchClient | null {
  if (typeof Worker === "undefined") return null;

  let worker: Worker;
  try {
    worker = new Worker(SEARCH_WORKER_URL);
  } catch {
    return null;
  }

  const main = createMainThreadClient();
  let nextId = 1;
  let failed = false;
  let ready = false;
  let warming = false;
  let retryFromId: number | null = null;
  const pending = new Map<number, PendingSearch>();
  const waitingForIndex = new Map<number, WorkerRequest>();

  const takePending = (id: number): PendingSearch | undefined => {
    const item = pending.get(id);
    if (!item) return undefined;
    pending.delete(id);
    item.cleanup();
    return item;
  };

  const resolveOnMain = async (item: PendingSearch) => {
    try {
      item.resolve(safeHits(await main.search(item.query, item.limit, item.options)));
    } catch {
      if (!item.options.signal?.aborted) item.options.onUnavailable?.();
      item.resolve([]);
    }
  };

  const failToMain = async () => {
    if (failed) return;
    failed = true;
    const waiting = [...pending.values()];
    pending.clear();
    for (const item of waiting) item.cleanup();
    worker.terminate();
    // The entire failed batch shares one main-thread load and its deadline.
    await Promise.all(waiting.map(resolveOnMain));
  };

  const post = (message: WorkerRequest) => {
    try {
      worker.postMessage(message);
    } catch {
      void failToMain();
    }
  };

  const warmup = () => {
    if (failed) return main.warmup();
    if (ready || warming) return;
    warming = true;
    post({ type: "warmup" });
  };

  const handleRequestError = (id: number) => {
    const item = pending.get(id);
    if (!item) return;
    if (retryFromId !== null && id >= retryFromId) {
      void failToMain();
      return;
    }
    // All requests already waiting may share the same failed index load.
    retryFromId ??= nextId;
    ready = false;
    takePending(id);
    void resolveOnMain(item);
  };

  worker.onerror = () => {
    void failToMain();
  };

  worker.onmessage = (event: MessageEvent<WorkerResponse>) => {
    const data = event.data;
    if (failed || !data) return;
    if (data.type === "error") {
      if (data.id === undefined) {
        warming = false;
        for (const id of waitingForIndex.keys()) handleRequestError(id);
      } else {
        handleRequestError(data.id);
      }
      return;
    }
    if (data.type === "ready") {
      warming = false;
      ready = true;
      // A queued retry still has to complete the search itself.
      if (waitingForIndex.size === 0) retryFromId = null;
      for (const message of waitingForIndex.values()) post(message);
      waitingForIndex.clear();
      return;
    }
    if (data.type === "result") {
      const item = takePending(data.id);
      if (!item) return;
      if (retryFromId === null || data.id >= retryFromId) {
        ready = true;
        retryFromId = null;
      }
      item.resolve(safeHits(data.hits));
    }
  };

  return {
    async search(query, limit = 20, options = {}) {
      const { signal } = options;
      if (signal?.aborted) return [];
      if (failed) return safeHits(await main.search(query, limit, options));
      const id = nextId++;
      return new Promise<SearchHit[]>((resolve) => {
        const abort = () => takePending(id)?.resolve([]);
        const timer = setTimeout(
          () => {
            void failToMain();
          },
          ready ? SEARCH_WORKER_TIMEOUT_MS : SEARCH_WORKER_COLD_TIMEOUT_MS
        );
        pending.set(id, {
          query,
          limit,
          options,
          resolve,
          cleanup: () => {
            clearTimeout(timer);
            waitingForIndex.delete(id);
            signal?.removeEventListener("abort", abort);
          },
        });
        signal?.addEventListener("abort", abort, { once: true });
        const message: WorkerRequest = { type: "search", id, query, limit };
        // A worker parsing the index cannot process cancellation messages.
        if (signal && !ready) {
          waitingForIndex.set(id, message);
          warmup();
        } else {
          post(message);
        }
      });
    },
    warmup,
    dispose() {
      failed = true;
      for (const item of pending.values()) {
        item.cleanup();
        item.resolve([]);
      }
      pending.clear();
      worker.terminate();
      main.dispose();
    },
  };
}

export function createSearchClient(): SearchClient {
  const client = createWorkerClient() ?? createMainThreadClient();
  return {
    ...client,
    search: (query, limit, options) => client.search(normalizeSearchQuery(query), limit, options),
  };
}
