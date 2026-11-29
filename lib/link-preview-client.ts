"use client";

import { shardDomainForHref, type LinkPreview } from "./link-preview-shards";

// Search and inline links share each successful shard; failed requests remain
// retryable when the reader selects or hovers the article again.
const previewShardPromises = new Map<string, Promise<Record<string, LinkPreview>>>();
const PREVIEW_TIMEOUT_MS = 8000;

function isPreviewShard(value: unknown): value is Record<string, LinkPreview> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  return Object.values(value).every(
    (preview: Partial<LinkPreview> | null) =>
      preview !== null &&
      typeof preview === "object" &&
      typeof preview.t === "string" &&
      typeof preview.e === "string" &&
      typeof preview.d === "string"
  );
}

export function loadLinkPreviews(href: string): Promise<Record<string, LinkPreview>> {
  const domain = shardDomainForHref(href);
  if (!domain) return Promise.resolve({});
  let promise = previewShardPromises.get(domain);
  if (!promise) {
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout> | undefined;
    const deadline = new Promise<never>((_, reject) => {
      timer = setTimeout(() => {
        controller.abort();
        reject(new Error("Preview shard timed out"));
      }, PREVIEW_TIMEOUT_MS);
    });
    // Revalidate the shard before keeping it for the rest of this page session.
    const load = fetch(`/link-previews/${domain}.json`, {
      cache: "no-cache",
      signal: controller.signal,
    }).then(async (response) => {
      if (!response.ok) throw new Error("Preview shard unavailable");
      const shard: unknown = await response.json();
      if (!isPreviewShard(shard)) throw new Error("Invalid preview shard");
      return shard;
    });
    promise = Promise.race([load, deadline])
      .catch(() => {
        previewShardPromises.delete(domain);
        return {};
      })
      .finally(() => clearTimeout(timer));
    previewShardPromises.set(domain, promise);
  }
  return promise;
}
