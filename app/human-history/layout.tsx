import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DomainShell } from "@/components/chrome/DomainShell";
import HistoryFonts from "./components/HistoryFonts";
import PageTransition from "./components/PageTransition";
import "./globals.css";
import "@/components/article/forms/human-history.css";

export const metadata: Metadata = {
  title: "人类历史 — Episteme · 格致",
  description: "交互式人类历史知识图谱，从公元前10000年到公元2025年",
  openGraph: {
    title: "人类历史 — Episteme · 格致",
    description: "交互式人类历史知识图谱，从公元前10000年到公元2025年",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "人类历史 — Episteme · 格致",
    description: "交互式人类历史知识图谱，从公元前10000年到公元2025年",
  },
};

export default function HumanHistoryLayout({ children }: { children: ReactNode }) {
  return (
    <DomainShell subject="human-history" className="human-history-root">
      {/* Theme is driven by next-themes globally (html.light); human-history's
          .light .human-history-root rules respond to it. Search is the shared
          ⌘K global search (root ClientShell), which indexes history content. */}
      <HistoryFonts />
      <PageTransition>{children}</PageTransition>
    </DomainShell>
  );
}
