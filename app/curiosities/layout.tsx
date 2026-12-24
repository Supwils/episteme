import type { Metadata } from "next";
import { CURIOSITY_DESCRIPTION } from "@/lib/site-copy";

export const metadata: Metadata = {
  title: "奇趣知识 — Episteme · 格致",
  description: `${CURIOSITY_DESCRIPTION}：那些少有人知、却真实而迷人的事实。`,
  openGraph: {
    title: "奇趣知识 — Episteme · 格致",
    description: `${CURIOSITY_DESCRIPTION}。`,
    type: "website",
  },
};

export default function CuriositiesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
