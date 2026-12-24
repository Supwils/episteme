import type { Metadata } from "next";
import { CatalogAction } from "@/components/chrome/CatalogAction";
import { PageHeader } from "@/components/chrome/PageHeader";
import { PAGE_FRAME_CLASS } from "@/components/chrome/page-frame";
import PhilosophyQuiz from "@/subjects/philosophy/components/visualizations/PhilosophyQuiz";

export const metadata: Metadata = {
  title: "哲学思想实验测试 — Episteme · 格致",
  description: "通过10个经典思想实验发现你的哲学立场——电车难题、忒修斯之船、缸中之脑等",
};

export default function PhilosophyQuizPage() {
  return (
    <div className={PAGE_FRAME_CLASS}>
      <PageHeader
        domain="philosophy"
        title="哲学测试"
        description="10个经典思想实验，探索你对伦理、身份、知识和正义的根本立场。没有正确答案——每个选择都揭示一种哲学传统。"
        actions={<CatalogAction href="/philosophy/experiments">阅读思想实验原文</CatalogAction>}
      />

      <PhilosophyQuiz />

      <section className="border-border-faint mt-12 border-t pt-8">
        <h2 className="font-display text-fg-primary mb-4 text-lg font-semibold">关于思想实验</h2>
        <div className="text-fg-secondary max-w-2xl space-y-3 text-sm leading-relaxed">
          <p>
            思想实验是哲学家最重要的工具之一。通过构造极端或简化的情境，思想实验帮助我们揭示隐藏的直觉、检验理论的一致性、
            以及探索概念的边界。
          </p>
          <p>
            这个测试涵盖了从古希腊到当代分析哲学的10个经典思想实验。每个问题都对应不同的哲学传统：
            功利主义、义务论、存在主义、现象学等。你的选择将揭示你最倾向的哲学立场。
          </p>
        </div>
      </section>
    </div>
  );
}
