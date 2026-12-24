import type { Metadata } from "next";
import { ToolPage } from "@/components/chrome/ToolPage";
import dynamic from "next/dynamic";
import { EarthScienceLabDisclaimer, EarthScienceLabLinks } from "@/components/earth-science/lab-ui";

const WaterBalanceLab = dynamic(() =>
  import("@/components/earth-science/WaterBalanceLab").then((mod) => mod.WaterBalanceLab)
);

export const metadata: Metadata = {
  title: "水量平衡示意 — 地球科学 — Episteme · 格致",
  description: "计算单期水量账，比较同样的总降水分布在全年或集中在雨季时，土壤怎样储水和溢流。",
};

export default function Page() {
  return (
    <ToolPage
      domain="earth-science"
      title="水量平衡示意"
      description={
        <>
          先平一笔降水、蒸散发和径流的账，再把月末储下的水带进下一个月。两种情景的全年雨量相同，看看雨集中下时，实际蒸散和溢流会怎样变化。
        </>
      }
    >
      <WaterBalanceLab />
      <section className="text-fg-secondary mt-10 space-y-4 text-[14.5px] leading-relaxed">
        <h2 className="text-fg-primary text-lg font-semibold">怎么读</h2>
        <p>
          在单期账里，降水 P 等于蒸散发 ET、径流 R 与储水量变化 ΔS 之和。 ΔS = P − ET −
          R。为正时这一期蓄水，为负时上一期留存的水在被消耗。
        </p>
        <p>
          全年图用一个有上限的土壤水桶。每月先加雨水，再供给当月的蒸散需求，余水超过上限的部分记作溢流，水桶里剩下的水转到下月。
          这里用固定月序演示守恒，真实根区还受土壤渗透、地下水和降雨先后等过程影响。
        </p>
        <p>
          <a
            href="https://www.fao.org/4/X0490e/x0490e0e.htm"
            className="underline underline-offset-4"
          >
            联合国粮农组织 · 作物根区的土壤水量账
          </a>
        </p>
        <EarthScienceLabDisclaimer />
        <EarthScienceLabLinks
          items={[{ href: "/earth-science/concepts/water-cycle", label: "水循环" }]}
        />
      </section>
    </ToolPage>
  );
}
