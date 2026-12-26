import type { Metadata } from "next";
import { ToolPage } from "@/components/chrome/ToolPage";
import { WorldTraditionsMap } from "@/components/literature/WorldTraditionsMap";
import { LiteratureDisclaimer } from "@/components/literature/lab-ui";
import { LabLinks } from "@/components/LabLinks";

export const metadata: Metadata = {
  title: "世界文学时空地图 — 文学与叙事 — Episteme · 格致",
  description: "按时期浏览世界各地的叙事传统。",
};

export default function WorldMapPage() {
  return (
    <ToolPage
      domain="literature"
      title="世界文学时空地图"
      description="选一个时期，看看世界各地的人在讲什么故事。"
    >
      <WorldTraditionsMap />
      <section className="text-fg-secondary mt-10 space-y-4 text-[14.5px] leading-relaxed">
        <h2 className="text-fg-primary text-lg font-semibold">怎么读</h2>
        <p>
          故事发生的年代和写下来的年代，常常相差几百年。例如松迪亚塔讲的是十三世纪的国王，今天读到的文本却多是二十世纪记录的。
        </p>
        <LiteratureDisclaimer />
        <LabLinks
          items={[
            {
              href: "/literature/world-traditions/epic-as-public-memory",
              label: "史诗作为公共记忆",
            },
            { href: "/literature/world-traditions/african-oral-literature", label: "非洲口头文学" },
            {
              href: "/literature/world-traditions/chinese-narrative-tradition",
              label: "汉语叙事传统",
            },
          ]}
        />
      </section>
    </ToolPage>
  );
}
