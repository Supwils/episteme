import type { Metadata } from "next";
import Link from "next/link";
import {
  CURRENT_EXTINCTION_ARTICLE,
  getAllExtinctions,
} from "@/subjects/life-science/lib/extinctions";
import { FadeInSection } from "@/components/FadeInSection";
import { ExtinctionComparison } from "@/subjects/life-science/components/ExtinctionComparison";

export const metadata: Metadata = {
  title: "大灭绝事件 — Episteme · 格致",
  description: "地球历史上 5 次大灭绝事件的原因、过程与后果",
  openGraph: {
    title: "大灭绝事件 — Episteme · 格致",
    description: "地球历史上 5 次大灭绝事件的原因、过程与后果",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "大灭绝事件 — Episteme · 格致",
    description: "地球历史上 5 次大灭绝事件的原因、过程与后果",
  },
};

const EXTINCTIONS = getAllExtinctions();

const IPBES_ASSESSMENT = "https://doi.org/10.5281/zenodo.3553579";
const RECENT_TRENDS = [
  {
    title: "物种灭绝速率",
    figure: "数十至数百倍",
    detail: "IPBES 估计全球灭绝速率已达过去一千万年平均水平的至少数十至数百倍，并且仍在上升。",
    source: "IPBES 全球评估 · 2019",
    href: IPBES_ASSESSMENT,
  },
  {
    title: "受灭绝威胁的物种",
    figure: "约 100 万种",
    detail: "IPBES 对全球动植物的风险估计。若威胁持续，很多物种可能在数十年内灭绝。",
    source: "IPBES 全球评估 · 2019",
    href: IPBES_ASSESSMENT,
  },
  {
    title: "受监测的脊椎动物种群",
    figure: "指数下降 73%",
    detail:
      "1970 至 2022 年，全球生命地球指数汇总了 5,790 个脊椎动物物种的 35,803 条种群趋势。百分比反映指数随时间的变化。",
    source: "WWF 与 ZSL《地球生命力报告》· 2026",
    href: "https://www.wwf.org.uk/press-release/living-planet-report-2026",
  },
] as const;

const BIODIVERSITY_DRIVERS = [
  "陆地和海洋利用变化",
  "直接利用生物资源",
  "气候变化",
  "污染",
  "外来物种入侵",
];

export default function ExtinctionsPage() {
  return (
    <div className="w-full px-6 py-12 sm:px-10 sm:py-16 lg:px-16">
      <header className="mb-16">
        <p className="text-fg-muted mb-3 font-mono text-[10px] tracking-[0.42em] uppercase">
          life science / mass extinctions
        </p>
        <h1 className="font-display text-fg-primary text-[2.4rem] leading-tight tracking-tight md:text-[3.2rem]">
          大灭绝<em className="text-accent-green italic"> 事件</em>
        </h1>
        <p className="text-fg-secondary mt-3 max-w-xl text-sm leading-relaxed">
          查阅化石记录中的 {EXTINCTIONS.length} 次大灭绝，以及现代生物多样性变化的独立观测。
        </p>
      </header>

      <ExtinctionComparison events={EXTINCTIONS} />

      <section
        id="current-extinction"
        aria-labelledby="current-extinction-heading"
        className="scroll-mt-24"
      >
        <FadeInSection className="border-border-faint border-t pt-10 sm:pt-14">
          <h2
            id="current-extinction-heading"
            className="font-display text-fg-primary mb-3 text-2xl font-semibold"
          >
            当代灭绝危机
          </h2>
          <p className="text-fg-secondary mb-6 max-w-2xl text-sm leading-relaxed">
            灭绝速率、受威胁物种数和种群数量回答不同的问题。把指标与观察区间一起看，才能区分已经发生的损失与未来风险。
          </p>
          <ul role="list" className="grid gap-3 md:grid-cols-3">
            {RECENT_TRENDS.map(({ title, figure, detail, source, href }) => (
              <li key={title} className="border-border-faint bg-bg-near flex flex-col border p-5">
                <h3 className="text-fg-secondary text-sm font-medium">{title}</h3>
                <p className="font-display text-fg-primary mt-2 text-xl font-semibold tabular-nums">
                  {figure}
                </p>
                <p className="text-fg-secondary mt-3 mb-4 flex-1 text-sm leading-relaxed">
                  {detail}
                </p>
                <a
                  href={href}
                  className="text-accent-green focus-visible:outline-accent-green text-xs underline underline-offset-4 focus-visible:outline-2"
                >
                  {source}
                </a>
              </li>
            ))}
          </ul>
          <h3 className="font-display text-fg-primary mt-7 mb-3 text-lg font-semibold">
            全球五项直接驱动
          </h3>
          <ul role="list" className="text-fg-secondary mb-6 flex flex-wrap gap-2 text-sm">
            {BIODIVERSITY_DRIVERS.map((cause) => (
              <li key={cause} className="border-border-faint bg-bg-near border px-3 py-1.5">
                {cause}
              </li>
            ))}
          </ul>
          <Link
            href={CURRENT_EXTINCTION_ARTICLE}
            className="text-accent-green focus-visible:outline-accent-green inline-flex min-h-11 items-center font-medium underline-offset-4 hover:underline focus-visible:outline-2"
          >
            阅读《第六次大灭绝》
            <span aria-hidden="true" className="ml-1">
              →
            </span>
          </Link>
        </FadeInSection>
      </section>
    </div>
  );
}
