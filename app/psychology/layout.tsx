import type { Metadata } from "next";
import { spaceGrotesk, plexMono } from "./fonts";
import { DomainShell } from "@/components/chrome/DomainShell";
import "./globals.css";
import "@/components/article/forms/psychology.css";

export const metadata: Metadata = {
  title: "心理学与认知科学 — Episteme · 格致",
  description: "从弗洛伊德到卡尼曼，探索心理学的理论、实验与思想流派",
  openGraph: {
    title: "心理学与认知科学 — Episteme · 格致",
    description: "从弗洛伊德到卡尼曼，探索心理学的理论、实验与思想流派",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "心理学与认知科学 — Episteme · 格致",
    description: "从弗洛伊德到卡尼曼，探索心理学的理论、实验与思想流派",
  },
};

export default function PsychologyLayout({ children }: { children: React.ReactNode }) {
  return (
    <DomainShell
      subject="psychology"
      className={`psychology-root ${spaceGrotesk.variable} ${plexMono.variable}`}
    >
      {children}
    </DomainShell>
  );
}
