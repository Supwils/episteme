import type { Metadata } from "next";
import { CatalogAction } from "@/components/chrome/CatalogAction";
import { PageHeader } from "@/components/chrome/PageHeader";
import { PAGE_FRAME_CLASS } from "@/components/chrome/page-frame";
import DialecticTriangle from "@/subjects/philosophy/components/visualizations/DialecticTriangle";

export const metadata: Metadata = {
  title: "辩证三角 — Episteme · 格致",
  description: "辩证法交互式可视化——通行概括里正题、反题、合题的动态三角关系",
};

export default function DialecticTrianglePage() {
  return (
    <div className={PAGE_FRAME_CLASS}>
      <PageHeader
        domain="philosophy"
        title="辩证三角"
        description="对黑格尔辩证法的通行概括：正题（Thesis）被反题（Antithesis）否定，最终在合题（Synthesis）中达到更高层次的统一。这套三段式用语出自费希特，并非黑格尔本人的术语。点击每个顶点查看辩证实例。"
        actions={<CatalogAction href="/philosophy/thinkers/hegel">阅读黑格尔的哲学</CatalogAction>}
      />

      <DialecticTriangle />

      <section className="border-border-faint mt-12 border-t pt-8">
        <h2 className="font-display text-fg-primary mb-4 text-lg font-semibold">关于辩证法</h2>
        <div className="text-fg-secondary max-w-2xl space-y-3 text-sm leading-relaxed">
          <p>
            黑格尔的辩证法是西方哲学最重要的思维工具之一。它认为真理不是静态的，而是通过矛盾的运动不断发展的。
            按通行的三段式概括，每一个概念（正题）都内在地包含着自己的否定（反题），两者的矛盾在更高层次上得到解决（合题）。
          </p>
          <p>
            这个过程不是线性的，而是螺旋上升的——合题本身又成为新的正题，开始新一轮辩证运动。
            马克思将这一方法应用于社会历史分析，形成了历史唯物主义。
          </p>
        </div>
      </section>
    </div>
  );
}
