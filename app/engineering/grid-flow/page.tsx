import type { Metadata } from "next";
import { GridFlowSimulator } from "@/components/engineering/GridFlowSimulator";
import { EngineeringDisclaimer, LabLinks } from "@/components/engineering/lab-ui";
import { withCanonicalPath } from "@/lib/article-canonical";

export const metadata: Metadata = withCanonicalPath("/engineering/grid-flow", {
  title: "电网潮流模拟器 — 工程与技术 — Episteme · 格致",
  description: "调整五节点模型的出力、负荷或线路状态，对照各线路的有功方向与负载率。",
  openGraph: { type: "website" },
});

export default function GridFlowPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-8">
      <header className="mb-8">
        <h1 className="text-fg-primary mb-4 text-3xl font-bold sm:text-4xl">电网潮流模拟器</h1>
        <p className="text-fg-secondary max-w-2xl text-[15px] leading-relaxed">
          在五个模拟节点之间调节出力和负荷。保持出力与负荷一致时，也可以停用一条模型线路，查看剩余线路的有功方向和负载率怎样重新分布。
        </p>
      </header>
      <GridFlowSimulator />
      <section className="text-fg-secondary mt-10 space-y-4 text-[14.5px] leading-relaxed">
        <h2 className="text-fg-primary text-lg font-semibold">看清角差、线路和负载率</h2>
        <p>
          直流潮流用两端相角差除以电抗，得到线路的标幺有功功率。模型以 100 MVA
          为基准，把标幺功率换回 MW。左下节点补足或吸收其他节点的有功差额，模型忽略线路损耗。
        </p>
        <p>
          停用一条线路会改写功率的分担。对照表保留同一组出力和负荷，两列的差别来自线路状态。负载率是有功潮流的绝对值除以该线路的教学限额。
        </p>
        <p>
          <a
            href="https://matpower.org/docs/ref/matpower7.1/lib/makeBdc.html"
            className="underline underline-offset-4"
          >
            MATPOWER · 直流潮流矩阵与单位
          </a>
        </p>
        <EngineeringDisclaimer />
        <LabLinks
          items={[
            { href: "/engineering/energy/power-grid", label: "电网" },
            { href: "/engineering/energy/solar-and-wind", label: "风光发电" },
            { href: "/engineering/foundations/control-and-feedback", label: "控制与反馈" },
          ]}
        />
      </section>
    </div>
  );
}
