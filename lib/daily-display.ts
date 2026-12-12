import { DOMAIN_LABELS } from "@/lib/cross-domain-refs/types";
import { DOMAIN_IDENTITIES, getDomainIdentity, type DomainId } from "@/lib/domain-identity";
import type { DomainClusterId } from "@/lib/domain-clusters";
import type { DailySelected, DailySelectedEvent, DailySelectedFact } from "@/lib/daily-selector";
import { isDailyArticle, isDailyRecord } from "@/lib/daily-payload";
import { normalizeArticleHref } from "@/lib/article-path";
import { isSafeHref, isSafeInternalPath } from "@/lib/urls";

// The daily pools are grouped by the list an event was filed under, not by the
// article it links to: a "history" entry for Neptune links into physics. Labels
// therefore follow the link target.
/** Card links follow http(s) and same-origin paths only. */
export function dailyCardHref(url: string | undefined, fallback: string): string {
  return url && isSafeHref(url) ? url : fallback;
}

export function domainFromUrl(url: string | undefined): string | null {
  const segment = url?.split("/")[1] ?? "";
  return Object.hasOwn(DOMAIN_LABELS, segment) ? segment : null;
}

export function dailyLabelFor(url: string | undefined, fallback: string): string {
  const domain = domainFromUrl(url);
  return domain ? DOMAIN_LABELS[domain as keyof typeof DOMAIN_LABELS] : fallback;
}

export function dailyEventKey(event: { title: string; year?: number }): string {
  return `${event.year ?? ""}|${event.title.replace(/\s+/g, "")}`;
}

/** The same dated event filed in two pools (Neptune, 1846) is shown once. */
export function dedupeDailyEvents<T extends { title: string; year?: number }>(
  events: readonly T[],
  alreadyShown: readonly { title: string; year?: number }[] = []
): T[] {
  const seen = new Set(alreadyShown.map(dailyEventKey));
  return events.filter((event) => {
    const key = dailyEventKey(event);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

type SelectionKey = {
  [K in keyof DailySelected]: DailySelected[K] extends DailySelectedEvent | DailySelectedFact
    ? K
    : never;
}[keyof DailySelected];

const PICK_KEYS: Record<DomainId, SelectionKey> = {
  "universe-physics": "physics",
  "human-history": "history",
  "life-science": "lifeScience",
  "computer-science": "computerScience",
  "political-science": "politicalScience",
  "earth-science": "earthScience",
  mathematics: "mathematics",
  cosmology: "cosmology",
  philosophy: "philosophy",
  psychology: "psychology",
  economics: "economics",
  medicine: "medicine",
  chemistry: "chemistry",
  arts: "arts",
  literature: "literature",
  law: "law",
  sociology: "sociology",
  linguistics: "linguistics",
  education: "education",
  anthropology: "anthropology",
  engineering: "engineering",
  religion: "religion",
};

export function acceptsDailyEditionPayload(value: unknown): boolean {
  if (!isDailyRecord(value) || !isDailyRecord(value.curiosity)) return false;
  const { curiosity, onThisDay } = value;
  return (
    Number.isInteger(value.seed) &&
    typeof value.question === "string" &&
    typeof value.fact === "string" &&
    Object.values(PICK_KEYS).every((key) => isDailyArticle(value[key])) &&
    Array.isArray(onThisDay) &&
    onThisDay.every(
      (item) =>
        isDailyArticle(item) && Number.isInteger(item.year) && typeof item.domain === "string"
    ) &&
    typeof curiosity.title === "string" &&
    typeof curiosity.detail === "string" &&
    (curiosity.url === undefined || typeof curiosity.url === "string")
  );
}

export interface DailyPick extends DailySelectedEvent {
  domain: DomainId;
  label: string;
  cluster: DomainClusterId;
}

export function dailyReadingLabel(url: string): string {
  const parts = normalizeArticleHref(url).split("/").filter(Boolean);
  if (parts.length > 2) return "阅读相关文章";
  return parts.length === 2 ? "浏览相关栏目" : "进入学科";
}

export function dailyPicks(snapshot: DailySelected): DailyPick[] {
  return dedupeDailyEvents(
    DOMAIN_IDENTITIES.map((origin) => {
      const item = snapshot[PICK_KEYS[origin.id]];
      const url = dailyCardHref(item.url, `/${origin.id}`);
      const domain = getDomainIdentity(domainFromUrl(url) ?? "") ?? origin;
      return {
        ...item,
        url,
        domain: domain.id,
        label: dailyLabelFor(url, domain.title),
        cluster: domain.cluster,
      };
    })
  );
}

export function articleYearKey(event: DailySelectedEvent): string | null {
  if (event.year === undefined || !isSafeInternalPath(event.url)) return null;
  const path = normalizeArticleHref(event.url);
  return path.split("/").filter(Boolean).length === 3 ? `${event.year}|${path}` : null;
}

export function dailyEdition(snapshot: DailySelected) {
  const picks = dailyPicks(snapshot);
  const history = dedupeDailyEvents(snapshot.onThisDay);
  // Separate subject calendars sometimes describe the same reading with
  // different titles. Keep each dated article destination once per edition.
  const articleYears = new Set<string>();
  const pool = dedupeDailyEvents(picks, history).filter((pick) => {
    const key = articleYearKey(pick);
    if (key === null) return true;
    if (articleYears.has(key)) return false;
    articleYears.add(key);
    return true;
  });
  const candidates = pool.length ? pool : picks;
  const lead = candidates[Math.abs(snapshot.seed) % candidates.length]!;
  // Keep the seeded headline. Prefer the timeline's anniversary among the remaining cards.
  const leadKey = articleYearKey(lead);
  const timeline =
    leadKey === null ? history : history.filter((item) => articleYearKey(item) !== leadKey);
  const timelineKeys = new Set(timeline.map(articleYearKey));
  const entries = pool.filter((item) => {
    if (item === lead) return false;
    const key = articleYearKey(item);
    return key === null || !timelineKeys.has(key);
  });
  return { lead, entries, history: timeline };
}
