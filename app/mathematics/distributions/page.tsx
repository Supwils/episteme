import type { Metadata } from "next";
import Link from "next/link";
import { ToolPage } from "@/components/chrome/ToolPage";
import DistributionExplorer from "@/subjects/mathematics/components/visualizations/DistributionExplorer";

export const metadata: Metadata = {
  title: "概率分布探索器 — 数学可视化",
  description: "计算正态、均匀、指数、二项分布的区间概率，在同一坐标上比较累计分布。",
  openGraph: {
    title: "概率分布探索器 — Episteme · 格致",
    description: "交互式概率分布可视化工具",
    type: "website",
  },
};

const RELATED_CONCEPTS = [
  { href: "/mathematics/concepts/probability", label: "概率论" },
  { href: "/mathematics/concepts/statistics", label: "统计学" },
  { href: "/mathematics/concepts/bayesian-inference", label: "贝叶斯推断" },
  { href: "/mathematics/concepts/measure-theory", label: "测度论" },
];

export default function DistributionsPage() {
  return (
    <ToolPage
      domain="mathematics"
      title="概率分布"
      description="选择一组分布参数并输入区间端点。连续分布用填色面积表示概率，二项分布用柱子的高度表示每个整数结果的概率。切换到累计概率图，可以在同一坐标上比较四种分布。"
      wide
    >
      <DistributionExplorer />

      <section className="border-border-faint mt-12 border-t pt-8">
        <h2 className="font-display text-fg-primary mb-4 text-lg font-semibold">相关概念</h2>
        <div className="flex flex-wrap gap-3">
          {RELATED_CONCEPTS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="border-border-subtle text-fg-primary hover:border-brass inline-flex min-h-11 items-center border px-4 text-sm transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
        <p className="text-fg-secondary mt-4 text-sm">
          <a
            href="https://www.itl.nist.gov/div898/handbook/eda/section3/eda361.htm"
            className="underline underline-offset-4"
          >
            NIST 统计手册 · 概率密度、概率质量与累计分布
          </a>
        </p>
      </section>
    </ToolPage>
  );
}
