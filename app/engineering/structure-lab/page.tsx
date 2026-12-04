import type { Metadata } from "next";
import { StructureLoadLab } from "@/components/engineering/StructureLoadLab";
import { EngineeringDisclaimer, LabLinks } from "@/components/engineering/lab-ui";
import { withCanonicalPath } from "@/lib/article-canonical";

export const metadata: Metadata = withCanonicalPath("/engineering/structure-lab", {
  title: "结构受力实验室 — 工程与技术 — Episteme · 格致",
  description: "在简支梁上施加集中荷载、均布荷载或两者叠加，读取同一截面的剪力和弯矩。",
  openGraph: { type: "website" },
});

export default function StructureLabPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-8">
      <header className="mb-8">
        <h1 className="text-fg-primary mb-4 text-3xl font-bold sm:text-4xl">结构受力实验室</h1>
        <p className="text-fg-secondary max-w-2xl text-[15px] leading-relaxed">
          把同样大的竖向力集中在一处，或摊到一段梁上，截面受力会怎样变化？切换荷载方式，沿着同一截面读取反力、剪力和弯矩。
        </p>
      </header>
      <StructureLoadLab />
      <section className="text-fg-secondary mt-10 space-y-4 text-[14.5px] leading-relaxed">
        <h2 className="text-fg-primary text-lg font-semibold">用剪力找弯矩峰值</h2>
        <p>
          集中力让剪力在作用点跳变，弯矩在该处连续。均布荷载覆盖的区段内，剪力随位置线性下降，弯矩是一段抛物线。
          在这组向下加载的例子中，剪力由正变负的位置对应最大弯矩。
        </p>
        <p>
          试把 80 kN 集中在 5 m，再把均布强度设为 8 kN/m，让它覆盖整根 10 m 梁。两种情况下支座各承受
          40 kN， 最大弯矩分别是 200 和 100 kN·m。
        </p>
        <p>
          <a
            href="https://engineeringstatics.org/VM_relations.html"
            className="underline underline-offset-4"
          >
            Engineering Statics · 荷载、剪力与弯矩的关系
          </a>
        </p>
        <EngineeringDisclaimer />
        <LabLinks
          items={[
            { href: "/engineering/civil/bridges", label: "桥梁" },
            { href: "/engineering/foundations/materials-strength", label: "材料强度" },
          ]}
        />
      </section>
    </div>
  );
}
