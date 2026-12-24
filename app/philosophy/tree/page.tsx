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
        description="从苏格拉底到维特根斯坦，从孔子到京都学派。连线表示一位哲学家影响了另一位。"
      />

      <noscript>
        <PhilosophyTreeReading />
      </noscript>
      <div
        data-script-only
        className="border-border-faint bg-bg-near overflow-hidden rounded-sm border"
      >
        <PhilosophyTree />
      </div>

      <section data-script-only className="border-border-faint mt-8 border-t pt-6">
        <h2 className="text-fg-primary text-base font-semibold">怎样操作</h2>
        <ul className="text-fg-secondary mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed">
          <li>滚轮缩放，拖拽平移</li>
          <li>点击节点查看哲学家简介</li>
          <li>使用顶部按钮按传统或时代筛选</li>
          <li>双击节点可跳转哲学家详情页（如有）</li>
        </ul>
      </section>
    </div>
  );
}
