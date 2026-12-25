import type { Metadata, Viewport } from "next";
import { spaceGrotesk, plexMono } from "./fonts";
import { DomainShell } from "@/components/chrome/DomainShell";
import "katex/dist/katex.min.css";
import "./globals.css";
import "@/components/article/forms/universe-physics.css";

export const metadata: Metadata = {
  title: "物理学 — Episteme · 格致",
  description: "从经典力学到量子场论，探索支配宇宙的基本定律",
  openGraph: {
    title: "物理学 — Episteme · 格致",
    description: "从经典力学到量子场论，探索支配宇宙的基本定律",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "物理学 — Episteme · 格致",
    description: "从经典力学到量子场论，探索支配宇宙的基本定律",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function PhysicsLayout({ children }: { children: React.ReactNode }) {
  return (
    <DomainShell
      subject="universe-physics"
      data-reading-scroll-container
      className={`physics-root ${spaceGrotesk.variable} ${plexMono.variable}`}
    >
      {children}
    </DomainShell>
  );
}
