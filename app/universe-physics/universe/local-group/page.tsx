import type { Metadata } from "next";
import LocalGroupPageClient from "./LocalGroupPageClient";

const description = "本星系群包含银河系、仙女座星系、它们的矮卫星星系及较孤立的近邻成员。";

export const metadata: Metadata = {
  title: "本星系群 — 宇宙物理 — Episteme · 格致",
  description,
  openGraph: {
    title: "本星系群 — 宇宙物理",
    description,
    type: "website",
  },
};

export default function LocalGroupPage() {
  return <LocalGroupPageClient />;
}
