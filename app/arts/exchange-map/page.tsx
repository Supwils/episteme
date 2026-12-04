import type { Metadata } from "next";
import { ArtExchangeMap } from "@/components/arts/ArtExchangeMap";
import { ArtsDisclaimer, ArtsLinks } from "@/components/arts/lab-ui";

export const metadata: Metadata = {
  title: "全球艺术交流地图 — 艺术、建筑与美学 — Episteme · 格致",
  description: "从威尼斯的蓝色画材到巴黎的浮世绘，沿地图查看五组有馆藏或研究可查的艺术交流案例。",
};

export default function ExchangeMapPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-8">
      <header className="mb-8">
        <p className="text-fg-muted mb-3 font-mono text-[11px] tracking-[0.3em] uppercase">交流</p>
        <h1 className="text-fg-primary mb-4 text-3xl font-bold sm:text-4xl">全球艺术交流地图</h1>
        <p className="text-fg-secondary max-w-2xl text-[15px] leading-relaxed">
          一块矿石、一件瓷器、一张版画，抵达陌生的工坊之后各有遭遇。选择地图上的一条线，查看两地之间留下了哪些器物、贸易记录或研究线索。
        </p>
      </header>
      <ArtExchangeMap />
      <section className="text-fg-secondary mt-10 space-y-4 text-[14.5px] leading-relaxed">
        <ArtsDisclaimer />
        <ArtsLinks
          items={[
            { href: "/arts/traditions/chinese-painting", label: "中国绘画" },
            { href: "/arts/traditions/islamic-visual-culture", label: "伊斯兰视觉文化" },
            { href: "/arts/traditions/african-art-modernity", label: "非洲艺术与现代性" },
          ]}
        />
      </section>
    </div>
  );
}
