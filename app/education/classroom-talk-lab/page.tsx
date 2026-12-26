import type { Metadata } from "next";
import { ToolPage } from "@/components/chrome/ToolPage";
import { ClassroomTalkLab } from "@/components/education/ClassroomTalkLab";
import { EducationDisclaimer } from "@/components/education/lab-ui";
import { LabLinks } from "@/components/LabLinks";

export const metadata: Metadata = {
  title: "课堂互动结构图 — 教育学与学习科学 — Episteme · 格致",
  description: "点选课堂对话中的一句，看提问、回答和等待怎样影响学生参与。",
};

export default function Page() {
  return (
    <ToolPage
      domain="education"
      title="课堂互动结构图"
      description="老师提问，学生回答，老师说“对”，这是最常见的课堂对话，研究者称为 IRE。如果老师提问后多等几秒，情况会怎样？点选每一句，比较两种课堂。"
    >
      <ClassroomTalkLab />
      <section className="text-fg-secondary mt-10 space-y-4 text-[14.5px] leading-relaxed">
        <h2 className="text-fg-primary text-lg font-semibold">怎么读</h2>
        <p>留意两件事：老师问完后停了多久，学生有没有机会把理由说完。</p>
        <EducationDisclaimer />
        <LabLinks
          items={[
            {
              href: "/education/curriculum-and-teaching/classroom-as-time",
              label: "课堂是被组织的时间",
            },
            {
              href: "/education/curriculum-and-teaching/lesson-study-is-professional-knowledge",
              label: "课例研究是专业知识",
            },
            { href: "/education/score-decomposer", label: "测验分数分解器" },
          ]}
        />
      </section>
    </ToolPage>
  );
}
