import type { Metadata } from "next";
import { ToolPage } from "@/components/chrome/ToolPage";
import { MaterialCultureMap } from "@/components/anthropology/MaterialCultureMap";
import { AnthropologyDisclaimer } from "@/components/anthropology/lab-ui";
import { LabLinks } from "@/components/LabLinks";

export const metadata: Metadata = {
  title: "物质文化分布示意 — 人类学与考古 — Episteme · 格致",
  description: "从安第斯织物到西非铜铸，看五种器物传统来自哪里。",
};

export default function Page() {
  return (
    <ToolPage
      domain="anthropology"
      title="物质文化分布示意"
      description="一块布、一件铜像、一只瓷碗，都带着制作者的生活痕迹。点选地图上的圆点，看看五种器物传统。"
    >
      <MaterialCultureMap />
      <section className="text-fg-secondary mt-10 space-y-4 text-[14.5px] leading-relaxed">
        <h2 className="text-fg-primary text-lg font-semibold">怎么读</h2>
        <p>圆点只标出大致地区。想一想：这些东西当初作什么用，后来又是怎样进入博物馆的？</p>
        <AnthropologyDisclaimer />
        <LabLinks
          items={[
            {
              href: "/anthropology/material-culture/museums-and-collections",
              label: "博物馆与收藏",
            },
            { href: "/anthropology/material-culture/things-and-persons", label: "物与人" },
            {
              href: "/anthropology/urban-and-heritage/nagpra-and-repatriation",
              label: "NAGPRA 与归还",
            },
          ]}
        />
      </section>
    </ToolPage>
  );
}
