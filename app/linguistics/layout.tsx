import type { Metadata } from "next";
import { spaceGrotesk, plexMono } from "@/lib/fonts";
import { DomainShell } from "@/components/chrome/DomainShell";
import { getDomainConfig } from "@/lib/new-domains";
import "./globals.css";
import "@/components/article/forms/linguistics.css";

const DOMAIN = "linguistics";
const config = getDomainConfig(DOMAIN)!;

export const metadata: Metadata = {
  title: `${config.label} — Episteme · 格致`,
  description: config.tagline,
  openGraph: {
    title: `${config.label} — Episteme · 格致`,
    description: config.tagline,
    type: "website",
  },
};

export default function LinguisticsLayout({ children }: { children: React.ReactNode }) {
  return (
    <DomainShell
      subject={DOMAIN}
      className={`domain-root ${spaceGrotesk.variable} ${plexMono.variable}`}
    >
      {children}
    </DomainShell>
  );
}
