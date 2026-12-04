import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { ChemistryLabDisclaimer, ChemistryLabLinks } from "@/components/chemistry/lab-ui";

const EquilibriumLab = dynamic(
  () => import("@/components/chemistry/EquilibriumLab").then((mod) => mod.EquilibriumLab),
  { loading: () => <p className="text-fg-muted text-sm">示意正在载入</p> }
);

export const metadata: Metadata = {
  title: "化学平衡与速率 — 化学 — Episteme · 格致",
  description: "在 A ⇌ B 模型中比较净反应方向、动态平衡及正逆反应共同加快时的组成变化。",
};

export default function Page() {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-8">
      <header className="mb-8">
        <h1 className="text-fg-primary mb-4 text-3xl font-bold sm:text-4xl">化学平衡与速率</h1>
        <p className="text-fg-secondary max-w-2xl text-[15px] leading-relaxed">
          调整 A ⇌ B
          的初始组成与平衡常数，查看净反应朝哪边进行。再把正逆反应同时加快，比较两条曲线到达同一平衡组成所需的时间。
        </p>
      </header>
      <EquilibriumLab />
      <section className="text-fg-secondary mt-10 space-y-4 text-[14.5px] leading-relaxed">
        <h2 className="text-fg-primary text-lg font-semibold">怎么读</h2>
        <p>
          这个封闭模型里 A 与 B 的总量恒定，Q = B/A。Q 小于 K，净反应朝 B。Q 大于 K，净反应朝 A。 把
          Q 调到 K，图中的组成保持稳定，表里两种反应仍以相同速率进行。 ln(K/Q) 等于
          −ΔG/(RT)，其正负给出净反应的方向。
        </p>
        <p>
          在这个一比一的模型里，平衡常数等于两个速率常数的比。把两个常数同时乘上相同倍数，平衡组成保持稳定，
          变化只体现在趋近平衡需要多久。图中的模型时间以基准驰豫时间为单位。
        </p>
        <p>
          <a
            href="https://openstax.org/books/chemistry-2e/pages/13-3-shifting-equilibria-le-chateliers-principle"
            className="underline underline-offset-4"
          >
            OpenStax《化学》· 催化与平衡
          </a>
        </p>
        <ChemistryLabDisclaimer />
        <ChemistryLabLinks
          items={[
            { href: "/chemistry/concepts/chemical-equilibrium", label: "化学平衡" },
            { href: "/chemistry/concepts/chemical-thermodynamics", label: "化学热力学" },
          ]}
        />
      </section>
    </div>
  );
}
