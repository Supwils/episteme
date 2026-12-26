import type { Metadata } from "next";
import { ToolPage } from "@/components/chrome/ToolPage";
import { AdaptivePathLab } from "@/components/education/AdaptivePathLab";
import { EducationDisclaimer } from "@/components/education/lab-ui";
import { LabLinks } from "@/components/LabLinks";

export const metadata: Metadata = {
  title: "自适应路径示意 — 教育学与学习科学 — Episteme · 格致",
  description: "看自适应学习系统依据什么决定下一题，它说“掌握了”又是什么意思。",
};

export default function Page() {
  return (
    <ToolPage
      domain="education"
      title="自适应路径示意"
      description="有些学习软件会根据你的答案安排下一题，听起来像一位私人教师。切换两种看法，比较宣传里怎样说，系统实际又记录了什么。"
    >
      <AdaptivePathLab />
      <section className="text-fg-secondary mt-10 space-y-4 text-[14.5px] leading-relaxed">
        <h2 className="text-fg-primary text-lg font-semibold">怎么读</h2>
        <p>
          软件显示“已掌握”，意思是答对的比例超过了设定的标准，并不保证过几周还记得。也可以想一想：这些记录，谁能看到？
        </p>
        <EducationDisclaimer />
        <LabLinks
          items={[
            {
              href: "/education/education-technology/adaptive-systems-are-not-tutors",
              label: "自适应系统不是家教",
            },
            {
              href: "/education/education-technology/what-edtech-records",
              label: "教育技术记录了什么",
            },
            { href: "/education/spacing-lab", label: "遗忘与间隔练习示意" },
          ]}
        />
      </section>
    </ToolPage>
  );
}
