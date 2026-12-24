import type { LabInviteData } from "@/lib/lab-invite";

const SIGNAL: LabInviteData = {
  href: "/psychology/signal-detection-lab",
  label: "信号检测示意",
  tease: "在嘈杂声里判断有没有信号：标准放宽，听到的变多，误报也变多。",
};

const BY_SLUG: Record<string, LabInviteData> = {
  "psychophysics-and-signal-detection": SIGNAL,
  "perception-physiology": SIGNAL,
};

export function psychologyLabInvite(_section: string, slug: string): LabInviteData | null {
  return BY_SLUG[slug] ?? null;
}
