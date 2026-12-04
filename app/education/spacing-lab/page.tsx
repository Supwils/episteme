import type { Metadata } from "next";
import { SpacingLab } from "@/components/education/SpacingLab";
import { EducationLinks } from "@/components/education/lab-ui";
import { SPACING_STUDY_URL } from "@/lib/education/spacing-schedules";

export const metadata: Metadata = {
  title: "遗忘与间隔练习示意 — 教育学与学习科学 — Episteme · 格致",
  description: "用 26 组实测条件比较复习间隔与测验延迟，读出回忆成绩和论文的拟合曲线。",
};

export default function Page() {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-8">
      <header className="mb-8">
        <p className="text-fg-muted mb-3 font-mono text-[11px] tracking-[0.3em] uppercase">
          教学实验室
        </p>
        <h1 className="text-fg-primary mb-4 text-3xl font-bold sm:text-4xl">遗忘与间隔练习示意</h1>
        <p className="text-fg-secondary max-w-2xl text-[15px] leading-relaxed">
          初学后隔多久复习，复习后又隔多久测验？切换这两段时间，比较 Cepeda 等人对事实记忆的 26
          组实验条件。
        </p>
      </header>
      <SpacingLab />
      <section className="text-fg-secondary mt-10 space-y-4 text-[14.5px] leading-relaxed">
        <h2 className="text-fg-primary text-lg font-semibold">怎么读</h2>
        <p>
          先固定测验延迟，再改变复习间隔。原实验的「0 天」组实际间隔约 3
          分钟。实测比较来自论文结果，曲线采用图 4 对组平均值的拟合。材料是 32
          条冷知识，应用到技能或课堂时还要考虑复习次数、材料和测试方式。
        </p>
        <p>
          <a href={SPACING_STUDY_URL} className="text-accent-gold underline underline-offset-4">
            Cepeda 等（2008）原论文，表 1 与图 4
          </a>
        </p>
        <EducationLinks
          items={[
            {
              href: "/education/cognition-and-memory/memory-spacing-and-transfer",
              label: "记忆、间隔与迁移",
            },
            {
              href: "/education/cognition-and-memory/desirable-difficulty-is-a-condition",
              label: "必要难度是一种条件",
            },
            { href: "/education/classroom-talk-lab", label: "课堂互动结构图" },
          ]}
        />
      </section>
    </div>
  );
}
