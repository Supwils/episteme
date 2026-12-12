import type { Metadata } from "next";
import ExperimentsClient from "./ExperimentsClient";

export const metadata: Metadata = {
  title: "经典科学实验 — 宇宙物理 — Episteme · 格致",
  description: "交互式动画重现改变世界的经典科学实验，涵盖力学、量子、电磁、天体等领域",
  openGraph: {
    title: "经典科学实验 — 宇宙物理",
    description: "交互式动画重现改变世界的经典科学实验，涵盖力学、量子、电磁、天体等领域",
    type: "website",
  },
};

// A shared experiment URL must select its experiment in the initial document.
export const dynamic = "force-dynamic";

export default function ExperimentsPage() {
  return <ExperimentsClient />;
}
