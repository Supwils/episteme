import type { Metadata } from "next";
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
  return <SimulationsClient />;
}
