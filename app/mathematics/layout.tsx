import type { Metadata } from "next";
import { spaceGrotesk, plexMono } from "./fonts";
import { DomainShell } from "@/components/chrome/DomainShell";
import "./globals.css";
import "@/components/article/forms/mathematics.css";
// KaTeX stylesheet: math articles render formulas server-side via MarkdownRenderer.
import "katex/dist/katex.min.css";

export const metadata: Metadata = {
  title: "数学与逻辑 — Episteme · 格致",
  description: "从计数到范畴论，探索人类思维的最纯粹形式",
  openGraph: {
    title: "数学与逻辑 — Episteme · 格致",
    description: "从计数到范畴论，探索人类思维的最纯粹形式",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "数学与逻辑 — Episteme · 格致",
    description: "从计数到范畴论，探索人类思维的最纯粹形式",
  },
};

export default function MathematicsLayout({ children }: { children: React.ReactNode }) {
  return (
    <DomainShell
      subject="mathematics"
      className={`math-root ${spaceGrotesk.variable} ${plexMono.variable}`}
    >
      {children}
    </DomainShell>
  );
}
