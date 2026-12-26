import type { Metadata } from "next";
import { ToolPage } from "@/components/chrome/ToolPage";
import { ArtExchangeMap } from "@/components/arts/ArtExchangeMap";
import { ArtsDisclaimer } from "@/components/arts/lab-ui";
import { LabLinks } from "@/components/LabLinks";

export const metadata: Metadata = {
  title: "全球艺术交流地图 — 艺术、建筑与美学 — Episteme · 格致",
  description: "从威尼斯的蓝色画材到巴黎的浮世绘，沿地图查看五组有馆藏或研究可查的艺术交流案例。",
};

export default function ExchangeMapPage() {
  return (
    <ToolPage
      domain="arts"
      title="全球艺术交流地图"
      description={
        <>
          一块矿石、一件瓷器、一张版画，抵达陌生的工坊之后各有遭遇。选择地图上的一条线，查看两地之间留下了哪些器物、贸易记录或研究线索。
        </>
      }
    >
      <ArtExchangeMap />
      <section className="text-fg-secondary mt-10 space-y-4 text-[14.5px] leading-relaxed">
        <ArtsDisclaimer />
        <LabLinks
          items={[
            { href: "/arts/traditions/chinese-painting", label: "中国绘画" },
            { href: "/arts/traditions/islamic-visual-culture", label: "伊斯兰视觉文化" },
            { href: "/arts/traditions/african-art-modernity", label: "非洲艺术与现代性" },
          ]}
        />
      </section>
    </ToolPage>
  );
}
