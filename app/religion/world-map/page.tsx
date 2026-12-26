import type { Metadata } from "next";
import { ToolPage } from "@/components/chrome/ToolPage";
import { WorldReligionMap } from "@/components/religion/WorldReligionMap";
import { ReligionDisclaimer } from "@/components/religion/lab-ui";
import { LabLinks } from "@/components/LabLinks";

export const metadata: Metadata = {
  title: "世界宗教示意地图 — 宗教学 — Episteme · 格致",
  description: "看几条主要宗教传统兴起和传播的大致地区。",
};

export default function Page() {
  return (
    <ToolPage
      domain="religion"
      title="世界宗教示意地图"
      description="选一个时期，看看当时各地有哪些宗教传统，它们又怎样传播。"
    >
      <WorldReligionMap />
      <section className="text-fg-secondary mt-10 space-y-4 text-[14.5px] leading-relaxed">
        <h2 className="text-fg-primary text-lg font-semibold">怎么读</h2>
        <p>
          圆点标出兴起或流传的大致地区，不表示信徒多少。许多传统早已传到世界各地，也有一些只留在原来的地方。
        </p>
        <ReligionDisclaimer />
        <LabLinks
          items={[
            {
              href: "/religion/religious-history/formation-of-world-religions",
              label: "世界宗教的形成",
            },
            { href: "/religion/frontier/nones-plateau-after-rls", label: "无宗教身份的走平" },
            { href: "/religion/secularization-chart", label: "世俗化指标示意" },
          ]}
        />
      </section>
    </ToolPage>
  );
}
