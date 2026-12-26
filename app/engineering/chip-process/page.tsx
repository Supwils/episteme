import type { Metadata } from "next";
import { ToolPage } from "@/components/chrome/ToolPage";
import { ChipProcessFlow } from "@/components/engineering/ChipProcessFlow";
import { EngineeringDisclaimer } from "@/components/engineering/lab-ui";
import { LabLinks } from "@/components/LabLinks";
import { withCanonicalPath } from "@/lib/article-canonical";

export const metadata: Metadata = withCanonicalPath("/engineering/chip-process", {
  title: "芯片制造流程图 — 工程与技术 — Episteme · 格致",
  description: "按顺序看一块芯片怎样从硅片变成成品。",
  openGraph: { type: "website" },
});

export default function ChipProcessPage() {
  return (
    <ToolPage
      domain="engineering"
      title="芯片制造流程图"
      description="芯片不是把零件焊上去的，而是在一片硅上反复做同样的事：长一层薄膜，印上图案，刻掉多余的部分，再长一层。下面用八步看清整个过程。"
    >
      <ChipProcessFlow />
      <section className="text-fg-secondary mt-10 space-y-4 text-[14.5px] leading-relaxed">
        <h2 className="text-fg-primary text-lg font-semibold">怎么读</h2>
        <p>
          真实的生产线要把印图案和刻蚀重复几十次。图案能做多细，主要看光刻；表面够不够平，要靠抛光；信号跑得快不快，越来越取决于金属连线。最后封装好，才能装到电路板上。
        </p>
        <EngineeringDisclaimer />
        <LabLinks
          items={[
            { href: "/engineering/materials/semiconductor-manufacturing", label: "半导体制造" },
            { href: "/engineering/machines/computing-hardware", label: "计算硬件" },
          ]}
        />
      </section>
    </ToolPage>
  );
}
