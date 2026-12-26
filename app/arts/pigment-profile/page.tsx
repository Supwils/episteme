import type { Metadata } from "next";
import { ToolPage } from "@/components/chrome/ToolPage";
import { PigmentProfile } from "@/components/arts/PigmentProfile";
import { ArtsDisclaimer } from "@/components/arts/lab-ui";
import { LabLinks } from "@/components/LabLinks";

export const metadata: Metadata = {
  title: "材料与颜料剖面 — 艺术、建筑与美学 — Episteme · 格致",
  description: "从光油到支撑体，点选一层看它在油画结构里做什么。",
};

export default function PigmentProfilePage() {
  return (
    <ToolPage
      domain="arts"
      title="材料与颜料剖面"
      description="一幅油画由好几层材料叠成。最外面的光油会变黄，半透明的薄涂让下面的颜色透出来，最底下的底料则影响裂纹怎样生长。点选一层，看它起什么作用。"
    >
      <PigmentProfile />
      <section className="text-fg-secondary mt-10 space-y-4 text-[14.5px] leading-relaxed">
        <ArtsDisclaimer />
        <LabLinks
          items={[
            { href: "/arts/media/painting-media", label: "绘画媒介" },
            { href: "/arts/foundations/color-and-light", label: "色彩与光" },
          ]}
        />
      </section>
    </ToolPage>
  );
}
