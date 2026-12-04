import type { Metadata } from "next";
import Link from "next/link";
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

export default function DistributionsPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      <Link
        href="/mathematics/concepts"
        className="text-fg-muted hover:text-accent-indigo mb-6 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] uppercase transition-colors"
      >
        ← 返回概念
      </Link>

      <header className="mb-10">
        <h1 className="font-display text-fg-primary text-[2.4rem] leading-tight tracking-tight md:text-[3.2rem]">
          概率分布
          <em className="text-accent-indigo italic"> 探索器</em>
        </h1>
        <p className="text-fg-secondary mt-3 max-w-2xl text-sm leading-relaxed">
          选择一组分布参数并输入区间端点。连续分布用填色面积表示概率，二项分布用柱子的高度表示每个整数结果的概率。切换到累计概率图，可以在同一坐标上比较四种分布。
        </p>
      </header>

      <DistributionExplorer />

      {/* Related concept links */}
      <div className="border-border-faint mt-12 border-t pt-8">
        <p className="text-fg-disabled mb-4 font-mono text-[9px] tracking-[0.22em] uppercase">
          相关概念
        </p>
        <div className="flex flex-wrap gap-3">
          {[
            { href: "/mathematics/concepts/probability", label: "概率论" },
            { href: "/mathematics/concepts/statistics", label: "统计学" },
            { href: "/mathematics/concepts/bayesian-inference", label: "贝叶斯推断" },
            { href: "/mathematics/concepts/measure-theory", label: "测度论" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="border-border-faint bg-bg-panel hover:border-fg-disabled/30 text-fg-secondary hover:text-accent-indigo border px-4 py-2 font-mono text-[11px] tracking-wider transition-colors"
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
      </div>
    </div>
  );
}
