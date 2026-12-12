"use client";

import dynamic from "next/dynamic";
import { DemoLoading, DemoTabs } from "@/components/landing/DemoTabs";

const DEMOS = [
  {
    id: "dna",
    label: "DNA 双螺旋",
    reading: {
      href: "/life-science/knowledge-base/人体--DNA与遗传",
      description: "两条方向相反的链绕成双螺旋，A 与 T 配对，G 与 C 配对。",
    },
    Component: dynamic(() => import("@/subjects/life-science/components/visualizations/DNAHelix"), {
      ssr: false,
      loading: DemoLoading,
    }),
  },
  {
    id: "protein",
    label: "蛋白质折叠",
    reading: {
      href: "/life-science/knowledge-base/分子生物学--蛋白质折叠",
      description: "氨基酸链局部可以形成螺旋或折叠片，侧链之间的相互作用影响整条链的空间形状。",
    },
    Component: dynamic(
      () =>
        import("@/subjects/life-science/components/visualizations/ProteinFolding").then(
          (m) => m.ProteinFolding
        ),
      { ssr: false, loading: DemoLoading }
    ),
  },
  {
    id: "gene",
    label: "基因表达",
    reading: {
      href: "/life-science/knowledge-base/分子生物学--中心法则与基因表达",
      description: "蛋白质编码基因先转录成 RNA，核糖体再按信使 RNA 的密码子顺序把氨基酸连起来。",
    },
    Component: dynamic(
      () =>
        import("@/subjects/life-science/components/visualizations/GeneExpression").then(
          (m) => m.GeneExpression
        ),
      { ssr: false, loading: DemoLoading }
    ),
  },
  {
    id: "energy",
    label: "生态系统能量流动",
    reading: {
      href: "/life-science/knowledge-base/生态学--食物网",
      description:
        "沿食物链向上，每一级只有一部分生产量能传给下一级。呼吸消耗的能量最终以热的形式散失。",
    },
    Component: dynamic(
      () =>
        import("@/subjects/life-science/components/visualizations/EcosystemEnergyFlow").then(
          (m) => m.EcosystemEnergyFlow
        ),
      { ssr: false, loading: DemoLoading }
    ),
  },
];

export function LifeDemosModule() {
  return (
    <DemoTabs
      id="landing-life-demos"
      title="互动演示"
      note="从分子到生态系统，四个可以动手的模型。"
      demos={DEMOS}
    />
  );
}
