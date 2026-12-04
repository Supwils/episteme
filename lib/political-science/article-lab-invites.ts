import type { LabInviteData } from "@/lib/lab-invite";

const SEAT_THRESHOLD: LabInviteData = {
  href: "/political-science/seat-threshold-lab",
  label: "席位与否决示意",
  tease: "用同一组票比较席位、出席和实投三种分母，再试验全体同意的否决规则。",
};

const BY_SLUG: Record<string, LabInviteData> = {
  "checks-and-balances": SEAT_THRESHOLD,
  accountability: SEAT_THRESHOLD,
};

export function politicalScienceLabInvite(section: string, slug: string): LabInviteData | null {
  void section;
  return BY_SLUG[slug] ?? null;
}
