import type { Metadata } from "next";
import { spaceGrotesk, plexMono } from "./fonts";
import { DomainShell } from "@/components/chrome/DomainShell";
import "./globals.css";
import "@/components/article/forms/philosophy.css";
// KaTeX stylesheet: articles in this domain render math via MarkdownRenderer
// (server-side renderToString), which needs these styles + fonts to display properly.
import "katex/dist/katex.min.css";

export const metadata: Metadata = {
  title: "哲学思想 — Episteme · 格致",
  description: "从古希腊到当代的哲学知识图谱，探索东西方思想的脉络与传承",
  openGraph: {
    title: "哲学思想 — Episteme · 格致",
    description: "从古希腊到当代的哲学知识图谱，探索东西方思想的脉络与传承",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "哲学思想 — Episteme · 格致",
    description: "从古希腊到当代的哲学知识图谱，探索东西方思想的脉络与传承",
  },
};

export default function PhilosophyLayout({ children }: { children: React.ReactNode }) {
  return (
    <DomainShell
      subject="philosophy"
      className={`philosophy-root ${spaceGrotesk.variable} ${plexMono.variable}`}
    >
      {children}
    </DomainShell>
  );
}
