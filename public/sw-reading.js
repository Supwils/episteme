// Loaded by sw.js; only committed article views request an HTML companion.
const readingJobs = new Map();
const READING_HTML_LIMIT = 1024 * 1024;
const READING_ASSET_LIMIT = 8 * 1024 * 1024;
const READING_TIMEOUT = 20_000;

function cancelReadingCompanions(url) {
  for (const { path, controller } of readingJobs.values()) {
    if (url === self.location.origin + path) controller.abort();
  }
}

function readingPath(value) {
  if (typeof value !== "string" || value.startsWith("/api/")) return;
  const historyTitle = /^\/human-history\/(?:events|reading\/scholarly)\/([^/]+)$/.exec(value)?.[1];
  const slug = historyTitle ?? /^\/[a-z0-9-]+\/[a-z0-9-]+\/([^/]+)$/.exec(value)?.[1];
  if (!slug) return;
  try {
    const decoded = decodeURIComponent(slug);
    // Keep one cache key for the article. Separators and encoded aliases are invalid here.
    const allowed = historyTitle ? /^[A-Za-z0-9\p{Script=Han}·—《》（）-]+$/u : /^[A-Za-z0-9\p{Script=Han}·—-]+$/u;
    if (allowed.test(decoded) && encodeURIComponent(decoded) === slug) {
      return value;
    }
  } catch {
    // Malformed UTF-8 is not a canonical slug.
  }
}

async function boundedBody(response, budget) {
  if (!response.body || Number(response.headers.get("content-length")) > budget.remaining) {
    await response.body?.cancel();
    throw new Error("Offline copy exceeds budget");
  }
  const reader = response.body.getReader();
  const parts = [];
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      budget.remaining -= value.byteLength;
      if (budget.remaining < 0) throw new Error("Offline copy exceeds budget");
      parts.push(value);
    }
  } catch (error) {
    await reader.cancel().catch(() => {});
    throw error;
  } finally {
    reader.releaseLock();
  }
  return new Blob(parts);
}

function copyHeaders(response) {
  const headers = new Headers(response.headers);
  // Fetch exposes decoded bytes; these transport headers describe the old body.
  headers.delete("content-encoding");
  headers.delete("content-length");
  return headers;
}

function readingAssets(html) {
  const assets = new Set();
  for (const [tag] of html.matchAll(/<(?:script|link)\b[^>]*>/gi)) {
    if (!/^<script\b/i.test(tag) && !/\brel=["']stylesheet["']/i.test(tag)) continue;
    const path = tag.match(
      /\b(?:src|href)=["'](\/_next\/static\/[^"'?#]+\.(?:js|css)(?:\?dpl=[A-Za-z0-9_-]+)?)["']/i
    )?.[1];
    if (!path) continue;
    const url = new URL(path, self.location.origin);
    if (url.origin === self.location.origin && url.pathname + url.search === path) assets.add(path);
  }
  if (assets.size > 48) throw new Error("Offline bootstrap exceeds budget");
  return [...assets];
}

function readingRequest(path, signal, html = false) {
  return new Request(new URL(path, self.location.origin), {
    credentials: "omit",
    redirect: "error",
    cache: html ? "no-cache" : "force-cache",
    priority: "low",
    signal,
    headers: html ? { Accept: "text/html" } : {},
  });
}

function checkTemporaryFailure(response) {
  if (response.status >= 500 || response.status === 408 || response.status === 429) {
    throw new DOMException("Offline copy temporarily unavailable", "NetworkError");
  }
}

async function retainReadingAsset(path, signal, budget) {
  const request = readingRequest(path, signal);
  if (await readCached(request, STATIC_CACHE)) return;
  const response = await fetch(request);
  if (!permitsResponse(request, response) || response.redirected) {
    await response.body?.cancel();
    checkTemporaryFailure(response);
    throw new Error("Offline asset is not public");
  }
  const body = await boundedBody(response, budget);
  await storeResponse(
    request,
    new Response(body, { headers: copyHeaders(response) }),
    STATIC_CACHE,
    STATIC_LIMIT
  );
  if (!(await readCached(request, STATIC_CACHE))) throw new Error("Offline storage unavailable");
}

async function retainReadingPage(path, signal) {
  const request = readingRequest(path, signal, true);
  const response = await fetch(request);
  if (!permitsResponse(request, response)) {
    await storeResponse(request, response, PAGES_CACHE, PAGES_LIMIT);
    // Revoking a cached page aborts this request's body as well.
    await response.body?.cancel().catch(() => {});
    checkTemporaryFailure(response);
    return;
  }
  if (
    response.redirected ||
    !/^text\/html(?:;|$)/i.test(response.headers.get("content-type") || "")
  ) {
    await response.body?.cancel();
    return;
  }
  const body = await boundedBody(response, { remaining: READING_HTML_LIMIT });
  const assets = readingAssets(await body.text());
  const budget = { remaining: READING_ASSET_LIMIT };
  // Commit HTML last, so a first soft navigation also has its document bootstrap.
  for (const asset of assets) await retainReadingAsset(asset, signal, budget);
  if (signal.aborted) return;
  await storeResponse(
    request,
    new Response(body, { headers: copyHeaders(response) }),
    PAGES_CACHE,
    PAGES_LIMIT
  );
}

function retainReading(event) {
  const client = event.source;
  if (!client || client.type !== "window" || new URL(client.url).origin !== self.location.origin)
    return;
  const path = readingPath(event.data?.path);
  if (event.data?.type !== "episteme:retain-article" || !path) return;
  const previous = readingJobs.get(client.id);
  if (previous?.path === path && !previous.controller.signal.aborted) return previous.work;
  previous?.controller.abort();
  if (!previous && readingJobs.size >= 2) {
    client.postMessage({ type: "episteme:retain-article-busy", path });
    return;
  }
  const controller = new AbortController();
  const timer = setTimeout(
    () => controller.abort(new DOMException("Offline copy timed out", "TimeoutError")),
    READING_TIMEOUT
  );
  const job = { path, controller };
  job.work = retainReadingPage(path, controller.signal)
    .catch((error) => {
      const timedOut = controller.signal.reason?.name === "TimeoutError";
      // A private/no-store error response also revokes an older cached copy.
      // Retrying its HTTP failure still performs a fresh network request.
      const tryAgain = timedOut || error?.name === "NetworkError" ||
        (!controller.signal.aborted && error instanceof TypeError);
      if (readingJobs.get(client.id) === job && tryAgain) {
        // Already-open articles use this message to schedule a bounded retry.
        client.postMessage({ type: "episteme:retain-article-busy", path });
      }
    })
    .finally(() => {
      clearTimeout(timer);
      if (readingJobs.get(client.id) === job) readingJobs.delete(client.id);
    });
  readingJobs.set(client.id, job);
  return job.work;
}

self.addEventListener("message", (event) => {
  const work = retainReading(event);
  if (work) event.waitUntil(work);
});
