import type { LabInviteData } from "@/lib/lab-invite";

const EQUILIBRIUM: LabInviteData = {
  href: "/chemistry/equilibrium-lab",
  label: "化学平衡与速率",
  tease: "比较净反应方向，再看正逆反应共同加快时，组成怎样趋近同一个平衡。",
};

const BY_SLUG: Record<string, LabInviteData> = {
  "chemical-equilibrium": EQUILIBRIUM,
  "chemical-thermodynamics": EQUILIBRIUM,
};

export function chemistryLabInvite(_section: string, slug: string): LabInviteData | null {
  return BY_SLUG[slug] ?? null;
}
