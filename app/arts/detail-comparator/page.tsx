import type { Metadata } from "next";
import { DetailComparator } from "@/components/arts/DetailComparator";
import { ArtsDisclaimer, ArtsLinks } from "@/components/arts/lab-ui";

export const metadata: Metadata = {
  title: "作品细节比较器 — 艺术、建筑与美学 — Episteme · 格致",
  description: "移动同一个观察框，并排放大轮廓画法与色块画法的同一处边缘。",
};

export default function DetailComparatorPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-8">
      <header className="mb-8">
        <h1 className="text-fg-primary mb-4 text-3xl font-bold sm:text-4xl">作品细节比较器</h1>
        <p className="text-fg-secondary max-w-2xl text-[15px] leading-relaxed">
          移动观察框，两张局部图会同步放大同一位置。试着看瓶身、器物间隙和桌面的遮挡。一幅用线勾出边界，另一幅让边界随着色块相接而显现。
        </p>
      </header>
      <DetailComparator />
      <section className="text-fg-secondary mt-10 space-y-4 text-[14.5px] leading-relaxed">
        <ArtsDisclaimer />
        <ArtsLinks
          items={[
            { href: "/arts/methods/formal-analysis", label: "形式分析" },
            { href: "/arts/foundations/line-shape-form", label: "线条、形状与形体" },
          ]}
        />
      </section>
    </div>
  );
}
