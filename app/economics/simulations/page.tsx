import type { Metadata } from "next";
import { PageHeader } from "@/components/chrome/PageHeader";
import { PAGE_FRAME_CLASS } from "@/components/chrome/page-frame";
import { ECONOMICS_SIMULATIONS } from "@/subjects/economics/lib/simulations";
import SimulationsClient from "./SimulationsClient";

const DESCRIPTION =
  "十个可以动手的经济学模拟：供需、经济循环、通胀、博弈矩阵、囚徒困境、纳什均衡、洛伦兹曲线、拍卖、收益率曲线与菲利普斯曲线。";

export const metadata: Metadata = {
  title: "互动模拟 — 经济学 — Episteme · 格致",
  description: DESCRIPTION,
  openGraph: {
    title: "互动模拟 — 经济学",
    description: DESCRIPTION,
    type: "website",
  },
};

// Shared URLs need their selected simulation and reading link before hydration.
export const dynamic = "force-dynamic";

export default function SimulationsPage() {
  return (
    <div className={PAGE_FRAME_CLASS}>
      <PageHeader
        domain="economics"
        title="模拟器"
        description={`${ECONOMICS_SIMULATIONS.length} 个可以动手的经济学模型。改变参数或策略，观察结果怎样变化，再读对应的文章。`}
      />
      <SimulationsClient />
    </div>
  );
}
