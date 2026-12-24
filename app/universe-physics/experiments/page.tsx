import type { Metadata } from "next";
import { PageHeader } from "@/components/chrome/PageHeader";
import { PAGE_FRAME_CLASS } from "@/components/chrome/page-frame";
import { PHYSICS_EXPERIMENTS } from "@/subjects/physics/lib/experiments";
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
  return (
    <div className={PAGE_FRAME_CLASS}>
      <PageHeader
        domain="universe-physics"
        title="实验"
        description={`${PHYSICS_EXPERIMENTS.length} 个可以动手的实验和物理模型。改一改参数，看结果怎样变化。`}
      />
      <ExperimentsClient />
    </div>
  );
}
