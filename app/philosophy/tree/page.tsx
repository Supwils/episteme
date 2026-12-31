import type { Metadata } from "next";
import { PageHeader } from "@/components/chrome/PageHeader";
import { PAGE_FRAME_CLASS } from "@/components/chrome/page-frame";
import {
  PhilosophyTree,
  PhilosophyTreeReading,
} from "@/subjects/philosophy/components/visualizations/PhilosophyTree";

export const metadata: Metadata = {
  title: "哲学传承树 — 哲学思想 — Episteme · 格致",
  description: "交互式哲学家影响传承时间线——从苏格拉底到维特根斯坦的思想脉络可视化",
  openGraph: {
    title: "哲学传承树 — 哲学思想",
    description: "交互式哲学家影响传承时间线——从苏格拉底到维特根斯坦的思想脉络可视化",
    type: "website",
  },
};

export default function PhilosophyTreePage() {
  return (
    <div className={PAGE_FRAME_CLASS}>
      <PageHeader
        domain="philosophy"
        title="传承树"
        description="从孔子到王阳明，从苏格拉底到波伏瓦。连线表示一位哲学家影响了另一位。"
      />

      <noscript>
        <PhilosophyTreeReading />
      </noscript>
      <div data-script-only>
        <PhilosophyTree />
      </div>
    </div>
  );
}
