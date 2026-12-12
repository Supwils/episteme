"use client";

import dynamic from "next/dynamic";
import { DemoLoading, DemoTabs } from "@/components/landing/DemoTabs";

const DEMOS = [
  {
    id: "black-hole",
    label: "黑洞",
    reading: {
      href: "/cosmology/knowledge-base/black-holes",
      description: "事件视界以内的光无法逃到远方。在视界外，引力也能改变光线的路径。",
    },
    Component: dynamic(
      () =>
        import("@/subjects/cosmology/components/visualizations/BlackHoleVisualizer").then(
          (m) => m.BlackHoleVisualizer
        ),
      { ssr: false, loading: DemoLoading }
    ),
  },
  {
    id: "gravity",
    label: "引力模拟",
    reading: {
      href: "/universe-physics/knowledge-base/经典物理--万有引力与开普勒定律",
      description: "太阳、地球和火星彼此吸引。模型从近圆轨道出发，箭头标出各天体所受合力的方向。",
    },
    Component: dynamic(
      () =>
        import("@/subjects/cosmology/components/visualizations/GravitySimulation").then(
          (m) => m.GravitySimulation
        ),
      { ssr: false, loading: DemoLoading }
    ),
  },
  {
    id: "distance-ladder",
    label: "宇宙距离阶梯",
    reading: {
      href: "/cosmology/knowledge-base/宇宙学观测--宇宙距离阶梯",
      description:
        "近处恒星的视差提供距离标尺。用它校准造父变星的光度，就能把测量延伸到更远的星系。",
    },
    Component: dynamic(
      () =>
        import("@/subjects/cosmology/components/visualizations/CosmicDistanceLadder").then(
          ({ CosmicDistanceLadder }) =>
            function DistanceLadderDemo() {
              return (
                <CosmicDistanceLadder calculatorLink="/cosmology/distance-ladder#redshift-distances" />
              );
            }
        ),
      { ssr: false, loading: DemoLoading }
    ),
  },
];

export function CosmologyVisualizations() {
  return (
    <DemoTabs
      id="landing-cosmology-demos"
      title="互动演示"
      note="黑洞附近的光线弯曲、多体引力，以及天文学家怎样一级一级量出宇宙的距离。"
      demos={DEMOS}
    />
  );
}
