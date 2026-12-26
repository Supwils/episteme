import type { Metadata } from "next";
import { ToolPage } from "@/components/chrome/ToolPage";
import { ReciprocityLab } from "@/components/anthropology/ReciprocityLab";
import { AnthropologyDisclaimer } from "@/components/anthropology/lab-ui";
import { LabLinks } from "@/components/LabLinks";

export const metadata: Metadata = {
  title: "交换与互惠实验室 — 人类学与考古 — Episteme · 格致",
  description: "用送礼、交易和占便宜三种情形，理解人类学说的三类互惠。",
};

export default function Page() {
  return (
    <ToolPage
      domain="anthropology"
      title="交换与互惠实验室"
      description="给孩子买衣服不会记账，朋友请客总想回请，讨价还价则希望自己多得一点。人类学家萨林斯把这三种情形叫作概括互惠、均衡互惠和消极互惠。"
    >
      <ReciprocityLab />
      <section className="text-fg-secondary mt-10 space-y-4 text-[14.5px] leading-relaxed">
        <h2 className="text-fg-primary text-lg font-semibold">怎么读</h2>
        <p>看两点就能分辨：要不要还，什么时候还。关系越近，越不计较归还的时间。</p>
        <AnthropologyDisclaimer />
        <LabLinks
          items={[
            {
              href: "/anthropology/kinship-and-exchange/gift-and-reciprocity",
              label: "礼物与互惠",
            },
            { href: "/anthropology/kinship-and-exchange/property-and-persons", label: "财产与人" },
            { href: "/anthropology/kinship-diagram", label: "亲属称谓示意图" },
          ]}
        />
      </section>
    </ToolPage>
  );
}
