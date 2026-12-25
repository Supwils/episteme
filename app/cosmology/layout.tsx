import type { Metadata, Viewport } from "next";
import { spaceGrotesk, plexMono } from "./fonts";
import { DomainShell } from "@/components/chrome/DomainShell";
import "katex/dist/katex.min.css";
import "./globals.css";
import "@/components/article/forms/cosmology.css";

export const metadata: Metadata = {
  title: "宇宙学 — Episteme · 格致",
  description: "从可见宇宙的整体结构出发，探索宇宙的起源、演化与最终命运",
  openGraph: {
    title: "宇宙学 — Episteme · 格致",
    description: "从可见宇宙的整体结构出发，探索宇宙的起源、演化与最终命运",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "宇宙学 — Episteme · 格致",
    description: "从可见宇宙的整体结构出发，探索宇宙的起源、演化与最终命运",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function CosmologyLayout({ children }: { children: React.ReactNode }) {
  return (
    <DomainShell
      subject="cosmology"
      className={`cosmology-root ${spaceGrotesk.variable} ${plexMono.variable}`}
    >
      {children}
    </DomainShell>
  );
}
