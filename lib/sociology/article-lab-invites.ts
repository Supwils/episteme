import type { LabInviteData } from "@/lib/lab-invite";

const MOBILITY: LabInviteData = {
  href: "/sociology/mobility-lab",
  label: "代际流动示意",
  tease: "移动开放度，看出身怎样影响孩子的将来。",
};

const BY_SLUG: Record<string, LabInviteData> = {
  "social-stratification": MOBILITY,
  "education-and-credentialism": MOBILITY,
};

export function sociologyLabInvite(_section: string, slug: string): LabInviteData | null {
  return BY_SLUG[slug] ?? null;
}
