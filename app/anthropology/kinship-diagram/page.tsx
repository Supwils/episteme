import type { Metadata } from "next";
import { ToolPage } from "@/components/chrome/ToolPage";
import { KinshipDiagram } from "@/components/anthropology/KinshipDiagram";
import { AnthropologyDisclaimer } from "@/components/anthropology/lab-ui";
import { LabLinks } from "@/components/LabLinks";

export const metadata: Metadata = {
  title: "亲属称谓示意图 — 人类学与考古 — Episteme · 格致",
  description: "比较两套亲属称呼，看同一位亲戚怎样被归入不同的类别。",
};

export default function Page() {
  return (
    <ToolPage
      domain="anthropology"
      title="亲属称谓示意图"
      description="英语把所有堂表兄弟姐妹都叫 cousin，有的语言却把其中一部分直接叫作兄弟姐妹。切换两种类型，点图中的亲戚，看称呼怎样变化。"
    >
      <KinshipDiagram />
      <section className="text-fg-secondary mt-10 space-y-4 text-[14.5px] leading-relaxed">
        <h2 className="text-fg-primary text-lg font-semibold">怎么读</h2>
        <p>
          先看一个称呼包括哪些人，再看哪些人被分开。称呼不同，往往也意味着谁可以通婚、谁要承担赡养责任有所不同。
        </p>
        <AnthropologyDisclaimer />
        <LabLinks
          items={[
            { href: "/anthropology/kinship-and-exchange/kinship-terminology", label: "亲属称谓" },
            {
              href: "/anthropology/kinship-and-exchange/descent-and-alliance",
              label: "继嗣与联姻",
            },
            { href: "/anthropology/reciprocity-lab", label: "交换与互惠实验室" },
          ]}
        />
      </section>
    </ToolPage>
  );
}
