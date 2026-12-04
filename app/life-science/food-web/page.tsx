import Link from "next/link";
import type { Metadata } from "next";
import { withCanonicalPath } from "@/lib/article-canonical";
import { EcosystemEnergyFlow } from "@/subjects/life-science/components/visualizations/EcosystemEnergyFlow";
import { FoodWeb } from "@/subjects/life-science/components/visualizations/FoodWeb";

const description = "沿食物与消费者的连接查看三个生态系统，模拟移除后哪些类群会失去食物。";

export const metadata: Metadata = withCanonicalPath("/life-science/food-web", {
  title: "食物网 — Episteme · 格致",
  description,
  openGraph: { title: "食物网", description, type: "website" },
});

export default function FoodWebPage() {
  return (
    <div className="mx-auto w-full max-w-[90rem] min-w-0 px-5 py-10 sm:px-10 sm:py-16 lg:px-16">
      <header className="border-border-faint mb-8 border-b pb-8 sm:mb-12">
        <h1 className="font-display text-fg-primary text-[2.4rem] leading-tight tracking-tight md:text-[3.2rem]">
          生态<em className="text-accent-green italic">食物网</em>
        </h1>
        <p className="text-fg-secondary mt-3 max-w-2xl text-sm leading-relaxed">
          在林地、南大洋和草原中选择一个类群。移除它，再检查消费者还有哪些食物来源。
        </p>
      </header>
      <section className="mb-12" aria-labelledby="food-web-simulation">
        <h2
          id="food-web-simulation"
          className="font-display text-fg-primary mb-3 scroll-mt-24 text-xl font-semibold"
        >
          观察食物依赖
        </h2>
        <FoodWeb />
      </section>

      <section className="border-border-faint border-t pt-8" aria-labelledby="food-web-method">
        <h2
          id="food-web-method"
          className="font-display text-fg-primary mb-4 text-xl font-semibold"
        >
          怎样理解这些结果
        </h2>
        <div className="grid gap-3 md:grid-cols-2">
          <div className="border-border-faint bg-bg-near border p-5">
            <h3 className="font-display text-fg-primary text-base font-semibold">
              先检查还有哪些食物
            </h3>
            <p className="text-fg-secondary mt-2 text-sm leading-relaxed">
              模型把生产者与已经存在的有机残体作为能源入口。只要仍有一条可用通路，消费者就保留在图中。
              轮次反映依赖的先后。现实中的种群变化还取决于食物丰度、季节、迁移与种间竞争。
            </p>
            <a
              href="https://doi.org/10.1046/j.1461-0248.2002.00354.x"
              className="text-accent-green focus-visible:outline-accent-green mt-2 inline-flex min-h-9 items-center text-xs underline underline-offset-4 focus-visible:outline-2"
            >
              Dunne 等的食物网删除实验
            </a>
          </div>
          <div className="border-border-faint bg-bg-near border p-5">
            <h3 className="font-display text-fg-primary text-base font-semibold">
              再比较沿路径的能量
            </h3>
            <p className="text-fg-secondary mt-2 text-sm leading-relaxed">
              一条箭头只记录取食关系。计算能量传递效率还需要相邻营养级在同一时段与区域的生产量。 约
              10% 是常用的估算量级，实际比例随生态系统和取样条件变化。
            </p>
            <Link
              href="#energy-budget"
              className="text-accent-green focus-visible:outline-accent-green mt-2 inline-flex min-h-9 items-center text-xs underline underline-offset-4 focus-visible:outline-2"
            >
              打开能量收支算例
            </Link>
          </div>
        </div>
        <Link
          href="/life-science/knowledge-base/生态学--食物网"
          className="text-accent-green focus-visible:outline-accent-green mt-3 inline-flex min-h-11 items-center text-sm underline underline-offset-4 focus-visible:outline-2"
        >
          阅读食物网专题与能量算例 →
        </Link>
      </section>

      <section className="border-border-faint mt-9 border-t pt-8" aria-labelledby="energy-budget">
        <h2
          id="energy-budget"
          className="font-display text-fg-primary mb-3 scroll-mt-28 text-xl font-semibold"
        >
          计算食物链的能量收支
        </h2>
        <EcosystemEnergyFlow showFoodWebLink={false} />
      </section>
    </div>
  );
}
