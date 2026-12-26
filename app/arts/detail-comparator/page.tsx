import type { Metadata } from "next";
import { ToolPage } from "@/components/chrome/ToolPage";
import { DetailComparator } from "@/components/arts/DetailComparator";
import { ArtsDisclaimer } from "@/components/arts/lab-ui";
import { LabLinks } from "@/components/LabLinks";

export const metadata: Metadata = {
  title: "作品细节比较器 — 艺术、建筑与美学 — Episteme · 格致",
  description: "移动同一个观察框，并排放大轮廓画法与色块画法的同一处边缘。",
};

export default function DetailComparatorPage() {
  return (
    <ToolPage
      domain="arts"
      title="作品细节比较器"
      description={
        <>
          移动观察框，两张局部图会同步放大同一位置。试着看瓶身、器物间隙和桌面的遮挡。一幅用线勾出边界，另一幅让边界随着色块相接而显现。
        </>
      }
    >
      <DetailComparator />
      <section className="text-fg-secondary mt-10 space-y-4 text-[14.5px] leading-relaxed">
        <ArtsDisclaimer />
        <LabLinks
          items={[
            { href: "/arts/methods/formal-analysis", label: "形式分析" },
            { href: "/arts/foundations/line-shape-form", label: "线条、形状与形体" },
          ]}
        />
      </section>
    </ToolPage>
  );
}
