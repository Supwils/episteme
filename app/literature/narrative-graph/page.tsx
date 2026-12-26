import type { Metadata } from "next";
import { ToolPage } from "@/components/chrome/ToolPage";
import { NarrativeGraph } from "@/components/literature/NarrativeGraph";
import { LiteratureDisclaimer } from "@/components/literature/lab-ui";
import { LabLinks } from "@/components/LabLinks";

export const metadata: Metadata = {
  title: "叙事结构图谱 — 文学与叙事 — Episteme · 格致",
  description: "同一个守株待兔的故事，换一种讲法，感受会怎样改变？",
};

export default function NarrativeGraphPage() {
  return (
    <ToolPage
      domain="literature"
      title="叙事结构图谱"
      description="“守株待兔”只有四件事：耕田、兔子撞树、守着树桩、一无所获。换一个顺序来讲，悬念就不一样了。切换讲法，看箭头怎样走。"
    >
      <NarrativeGraph />
      <section className="text-fg-secondary mt-10 space-y-4 text-[14.5px] leading-relaxed">
        <h2 className="text-fg-primary text-lg font-semibold">怎么读</h2>
        <p>
          圆圈里的数字是事情发生的先后，箭头是讲述的先后。先说结局并没有增加新的事情，只改变了读者什么时候知道原因。
        </p>
        <LiteratureDisclaimer />
        <LabLinks
          items={[
            { href: "/literature/narrative-basics/what-is-a-story", label: "故事是什么" },
            { href: "/literature/theory-and-method/narratology", label: "叙事学" },
            {
              href: "/literature/narrative-basics/time-and-narrative-order",
              label: "时间与叙述次序",
            },
          ]}
        />
      </section>
    </ToolPage>
  );
}
