import type { Metadata } from "next";
import { spaceGrotesk, plexMono } from "./fonts";
import { DomainShell } from "@/components/chrome/DomainShell";
import "./globals.css";
import "@/components/article/forms/life-science.css";

export const metadata: Metadata = {
  title: "生命科学与进化 — Episteme · 格致",
  description: "从第一个有机分子到人类意识，探索40亿年生命演化的壮阔历程",
  openGraph: {
    title: "生命科学与进化 — Episteme · 格致",
    description: "从第一个有机分子到人类意识，探索40亿年生命演化的壮阔历程",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "生命科学与进化 — Episteme · 格致",
    description: "从第一个有机分子到人类意识，探索40亿年生命演化的壮阔历程",
  },
};

export default function LifeScienceLayout({ children }: { children: React.ReactNode }) {
  return (
    <DomainShell
      subject="life-science"
      className={`life-science-root ${spaceGrotesk.variable} ${plexMono.variable}`}
    >
      {children}
    </DomainShell>
  );
}
