import type { Metadata } from "next";
import dynamic from "next/dynamic";
import {
  PoliticalScienceLabDisclaimer,
  PoliticalScienceLabLinks,
} from "@/components/political-science/lab-ui";

const SeatThresholdLab = dynamic(
  () =>
    import("@/components/political-science/SeatThresholdLab").then((mod) => mod.SeatThresholdLab),
  { loading: () => <p className="text-fg-muted text-sm">示意正在载入</p> }
);

export const metadata: Metadata = {
  title: "席位与否决示意 — 政治学 — Episteme · 格致",
  description: "用同一场表决比较全体席位、出席人数与实投票数三种分母，计算过半与三分之二票线。",
};

export default function Page() {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-8">
      <header className="mb-8">
        <h1 className="text-fg-primary mb-4 text-3xl font-bold sm:text-4xl">席位与否决示意</h1>
        <p className="text-fg-secondary max-w-2xl text-[15px] leading-relaxed">
          哪些人计入「过半」的分母？用同一组赞成、反对、弃权和缺席记录，对照三种规则，再试试出席不足或需要全体同意时的情形。
        </p>
      </header>
      <SeatThresholdLab />
      <section className="text-fg-secondary mt-10 space-y-4 text-[14.5px] leading-relaxed">
        <h2 className="text-fg-primary text-lg font-semibold">先看分母，再看门槛</h2>
        <p>
          分母为 N 时，过半要达到 ⌊N/2⌋ + 1 票，至少三分之二要达到 ⌈2N/3⌉ 票。试选「缺席与弃权」。
          同样的 40 张赞成票，按全体 100 席未过半，按 75 人出席已过半，按实际投出的 60
          票则达到三分之二。
        </p>
        <p>
          出席人数要求与赞成票门槛是两道规则。美国宪法第一条就是一个实例，第五款以每院过半成员构成法定人数，
          第三款则规定参议院的弹劾定罪须达到出席成员的三分之二。
        </p>
        <p>
          <a
            href="https://constitution.congress.gov/browse/article-1/"
            className="underline underline-offset-4"
          >
            美国国会 · 美国宪法第一条
          </a>
        </p>
        <p>
          在最后的示例中，每位否决者的同意都是必要条件。人数相同的赞成方，若少了其中一位否决者的同意，议案就过不了这一关。
        </p>
        <PoliticalScienceLabDisclaimer />
        <PoliticalScienceLabLinks
          items={[
            { href: "/political-science/concepts/checks-and-balances", label: "制衡" },
            { href: "/political-science/concepts/accountability", label: "政治问责" },
          ]}
        />
      </section>
    </div>
  );
}
