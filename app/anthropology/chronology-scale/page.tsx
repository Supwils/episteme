import type { Metadata } from "next";
import { ToolPage } from "@/components/chrome/ToolPage";
import { ChronologyScale } from "@/components/anthropology/ChronologyScale";
import { AnthropologyDisclaimer } from "@/components/anthropology/lab-ui";
import { LabLinks } from "@/components/LabLinks";

export const metadata: Metadata = {
  title: "史前年代标尺 — 人类学与考古 — Episteme · 格致",
  description: "比较地层先后与测年结果，看两种定年方法怎样互相校正。",
};

export default function Page() {
  return (
    <ToolPage
      domain="anthropology"
      title="史前年代标尺"
      description="考古学家有两种办法判断年代。看土层：上层覆盖下层，先沉积的在下。做测年：从木炭或骨头测出大致年份。切换两种方式，看它们各能告诉我们什么。"
    >
      <ChronologyScale />
      <section className="text-fg-secondary mt-10 space-y-4 text-[14.5px] leading-relaxed">
        <h2 className="text-fg-primary text-lg font-semibold">怎么读</h2>
        <p>
          土层只说明谁先谁后，不能给出年份；测年能给出年份，却总带着一段误差范围。发掘报告通常把两者放在一起，互相核对。
        </p>
        <AnthropologyDisclaimer />
        <LabLinks
          items={[
            {
              href: "/anthropology/prehistory-and-archaeology/stratigraphy-and-context",
              label: "地层与出土情境",
            },
            {
              href: "/anthropology/prehistory-and-archaeology/archaeological-dating",
              label: "考古测年",
            },
            { href: "/earth-science/concepts/geologic-time-scale", label: "地质年代表" },
          ]}
        />
      </section>
    </ToolPage>
  );
}
