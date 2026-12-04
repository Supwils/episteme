import type { LabInviteData } from "@/lib/lab-invite";

const WATER_BALANCE: LabInviteData = {
  href: "/earth-science/water-balance-lab",
  label: "水量平衡示意",
  tease: "算一笔水量账，再看相同雨量均匀分布或集中在雨季时，土壤储水怎样变化。",
};

const BY_SLUG: Record<string, LabInviteData> = {
  "water-cycle": WATER_BALANCE,
};

export function earthScienceLabInvite(_section: string, slug: string): LabInviteData | null {
  return BY_SLUG[slug] ?? null;
}
