import type { LabInviteData } from "@/lib/lab-invite";

const CACHE_LOCALITY: LabInviteData = {
  href: "/computer-science/cache-locality-lab",
  label: "缓存命中与替换",
  tease: "逐次检查访问记录，比较步长、组相联方式与缓存容量如何影响命中。",
};

const BY_SLUG: Record<string, LabInviteData> = {
  "memory-hierarchy-caching": CACHE_LOCALITY,
};

export function computerScienceLabInvite(_section: string, slug: string): LabInviteData | null {
  return BY_SLUG[slug] ?? null;
}
