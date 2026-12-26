import type { Metadata } from "next";
import { ToolPage } from "@/components/chrome/ToolPage";
import { SpaceExplorer } from "@/components/arts/SpaceExplorer";
import { ArtsDisclaimer } from "@/components/arts/lab-ui";
import { LabLinks } from "@/components/LabLinks";

export const metadata: Metadata = {
  title: "建筑空间探索器 — 艺术、建筑与美学 — Episteme · 格致",
  description: "切换同一座三开间厅堂的平面、剖面与轴测，观察开间、屋面和空间轮廓。",
};

export default function SpaceExplorerPage() {
  return (
    <ToolPage
      domain="arts"
      title="建筑空间探索器"
      description={
        <>
          在同一座三开间厅堂里，先从平面选一处剖切位置，再切到剖面看墙和屋顶。轴测图把剖切面放回整座建筑，让你对照入口和三个开间的位置。
        </>
      }
    >
      <SpaceExplorer />
      <section className="text-fg-secondary mt-10 space-y-4 text-[14.5px] leading-relaxed">
        <ArtsDisclaimer />
        <LabLinks
          items={[
            { href: "/arts/architecture/building-as-structure", label: "建筑作为结构" },
            { href: "/arts/architecture/orders-and-arches", label: "柱式与拱" },
          ]}
        />
      </section>
    </ToolPage>
  );
}
