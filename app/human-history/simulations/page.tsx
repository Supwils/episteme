import "../styles/pages/simulations.css";
import type { Metadata } from "next";
import { PageHeader } from "@/components/chrome/PageHeader";
import { PAGE_FRAME_CLASS } from "@/components/chrome/page-frame";
import SimulationsClient from "./SimulationsClient";

export const metadata: Metadata = {
  title: "历史模拟 — 人类历史 — Episteme · 格致",
  description: "对照五个历史转折点的史料，改变一个条件，逐步检视历史反事实推演。",
  openGraph: {
    title: "历史模拟 — 人类历史",
    description: "对照五个历史转折点的史料，改变一个条件，逐步检视历史反事实推演。",
    type: "website",
  },
};

// Render the requested scenario and branch together with the initial document.
export const dynamic = "force-dynamic";

export default function SimulationsPage() {
  return (
    <div className={PAGE_FRAME_CLASS}>
      <SimulationsClient
        catalogHeader={
          <PageHeader
            domain="human-history"
            title="历史模拟"
            description="先看史实，再改变一个条件。沿假设推演追问，哪些后果有据可依，哪些取决于后续选择？"
          />
        }
      />
    </div>
  );
}
