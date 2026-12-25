import type { Metadata } from "next";
import { spaceGrotesk, plexMono } from "./fonts";
import { DomainShell } from "@/components/chrome/DomainShell";
import "./globals.css";
import "@/components/article/forms/economics.css";
// KaTeX stylesheet: articles in this domain render math via MarkdownRenderer
// (server-side renderToString), which needs these styles + fonts to display properly.
import "katex/dist/katex.min.css";

export const metadata: Metadata = {
  title: "经济学、金融与博弈论 — Episteme · 格致",
  description: "探索市场机制与经济思想，从亚当·斯密到行为经济学——经济学、金融与博弈论知识平台",
  openGraph: {
    title: "经济学、金融与博弈论 — Episteme · 格致",
    description: "探索市场机制与经济思想，从亚当·斯密到行为经济学",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "经济学、金融与博弈论 — Episteme · 格致",
    description: "探索市场机制与经济思想，从亚当·斯密到行为经济学",
  },
};

export default function EconomicsLayout({ children }: { children: React.ReactNode }) {
  return (
    <DomainShell
      subject="economics"
      className={`economics-root ${spaceGrotesk.variable} ${plexMono.variable}`}
    >
      {children}
    </DomainShell>
  );
}
