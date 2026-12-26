import type { Metadata } from "next";
import { ToolPage } from "@/components/chrome/ToolPage";
import { RitualLab } from "@/components/religion/RitualLab";
import { ReligionDisclaimer } from "@/components/religion/lab-ui";
import { LabLinks } from "@/components/LabLinks";

export const metadata: Metadata = {
  title: "仪式结构实验室 — 宗教学 — Episteme · 格致",
  description: "用分离、阈限、聚合三步，看成年礼和婚礼一类仪式有什么共同结构。",
};

export default function Page() {
  return (
    <ToolPage
      domain="religion"
      title="仪式结构实验室"
      description="毕业典礼、婚礼和朝圣看起来毫不相干，却常有相同的三步：离开原来的身份，进入一段中间状态，再以新身份回来。人类学家范热内普最早指出这一点。"
    >
      <RitualLab />
      <section className="text-fg-secondary mt-10 space-y-4 text-[14.5px] leading-relaxed">
        <h2 className="text-fg-primary text-lg font-semibold">怎么读</h2>
        <p>
          选一个例子，看看谁离开了原来的位置，中间那段时间有什么不同，结束后又有什么真的改变了。特纳后来特别关注中间那一段：平时地位不同的人，这时常常平等相待。
        </p>
        <ReligionDisclaimer />
        <LabLinks
          items={[
            { href: "/religion/religion-foundations/ritual-and-practice", label: "仪式与实践" },
            {
              href: "/religion/religion-and-society/pilgrimage-and-sacred-space",
              label: "朝圣与圣地",
            },
            { href: "/religion/world-map", label: "世界宗教示意地图" },
          ]}
        />
      </section>
    </ToolPage>
  );
}
