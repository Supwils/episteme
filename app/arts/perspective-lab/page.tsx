import type { Metadata } from "next";
import { PerspectiveLab } from "@/components/arts/PerspectiveLab";
import { ArtsDisclaimer, ArtsLinks } from "@/components/arts/lab-ui";

export const metadata: Metadata = {
  title: "透视与构图实验室 — 艺术、建筑与美学 — Episteme · 格致",
  description: "切换一点和两点透视，移动视平线与灭点，比较同一箱体的平行边怎样会合。",
};

export default function PerspectiveLabPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-8">
      <header className="mb-8">
        <h1 className="text-fg-primary mb-4 text-3xl font-bold sm:text-4xl">透视与构图实验室</h1>
        <p className="text-fg-secondary max-w-2xl text-[15px] leading-relaxed">
          切换正面和转角视图，沿箱体的边找到灭点。上下移动视平线，观察看到的是箱体的顶部还是正侧面。
        </p>
      </header>
      <PerspectiveLab />
      <section className="text-fg-secondary mt-10 space-y-4 text-[14.5px] leading-relaxed">
        <ArtsDisclaimer />
        <ArtsLinks
          items={[
            { href: "/arts/foundations/perspective-and-space", label: "透视与空间" },
            { href: "/arts/foundations/composition-balance", label: "构图与平衡" },
          ]}
        />
      </section>
    </div>
  );
}
