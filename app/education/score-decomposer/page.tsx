import type { Metadata } from "next";
import { ToolPage } from "@/components/chrome/ToolPage";
import { ScoreDecomposer } from "@/components/education/ScoreDecomposer";
import { EducationDisclaimer } from "@/components/education/lab-ui";
import { LabLinks } from "@/components/LabLinks";

export const metadata: Metadata = {
  title: "测验分数分解器 — 教育学与学习科学 — Episteme · 格致",
  description: "把一个考试分数拆开，看哪些部分来自真正的能力。",
};

export default function Page() {
  return (
    <ToolPage
      domain="education"
      title="测验分数分解器"
      description="两个学生都考了同样的分数，原因可能很不一样：有人没学过这部分内容，有人没读懂题目，也有人猜对了几题。这里用两份虚构的成绩，把分数拆开来看。"
    >
      <ScoreDecomposer />
      <section className="text-fg-secondary mt-10 space-y-4 text-[14.5px] leading-relaxed">
        <h2 className="text-fg-primary text-lg font-semibold">怎么读</h2>
        <p>点选每一块，看它反映的是能力，还是学习机会、语言或运气。</p>
        <EducationDisclaimer />
        <LabLinks
          items={[
            {
              href: "/education/assessment-and-equity/assessment-as-inference",
              label: "评估即推断",
            },
            {
              href: "/education/assessment-and-equity/validity-is-an-argument",
              label: "效度是一种论证",
            },
            { href: "/education/adaptive-path-lab", label: "自适应路径示意" },
          ]}
        />
      </section>
    </ToolPage>
  );
}
