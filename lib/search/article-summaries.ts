import { readFileSync } from "node:fs";
import { join } from "node:path";
import { shardDomainForHref, type LinkPreview } from "@/lib/link-preview-shards";

const shards = new Map<string, Record<string, LinkPreview>>();

function readShard(domain: string): Record<string, LinkPreview> {
  const cached = shards.get(domain);
  if (cached) return cached;
  let shard: Record<string, LinkPreview> = {};
  try {
    const file = join(process.cwd(), "public", "link-previews", `${domain}.json`);
    shard = JSON.parse(readFileSync(file, "utf-8"));
  } catch {
    // Only subjects have a shard; pages such as /daily simply have no summary.
  }
  shards.set(domain, shard);
  return shard;
}

/** The article's own summary for a search result, from the same files as link hover cards. */
export function articleSummary(url: string): string | undefined {
  const path = url.split(/[?#]/)[0]!;
  const domain = shardDomainForHref(path);
  return domain ? readShard(domain)[path]?.e : undefined;
}
