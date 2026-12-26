import type { Metadata } from "next";
import { ToolPage } from "@/components/chrome/ToolPage";
import { CanonComparator } from "@/components/religion/CanonComparator";
import { ReligionDisclaimer } from "@/components/religion/lab-ui";
import { LabLinks } from "@/components/LabLinks";

export const metadata: Metadata = {
  title: "经典开篇比较器 — 宗教学 — Episteme · 格致",
  description: "并排读几部经典的开头，比较它们怎样讲述世界的起源。",
};

export default function Page() {
  return (
    <ToolPage
      domain="religion"
      title="经典开篇比较器"
      description="《创世记》《道德经》和《心经》的第一句，走的是三条完全不同的路。先读句子，再切换问题，比较它们怎样开始。"
    >
      <CanonComparator />
      <section className="text-fg-secondary mt-10 space-y-4 text-[14.5px] leading-relaxed">
        <h2 className="text-fg-primary text-lg font-semibold">怎么读</h2>
        <p>
          《创世记》用“起初”开始讲故事；《道德经》先说，能讲出来的道，就不是永恒的道；《心经》从一位菩萨的观察讲起。
        </p>
        <p>这里的两段译文也带有译者的理解，换一个译本，感觉可能就不同。</p>
        <ReligionDisclaimer />
        <LabLinks
          items={[
            { href: "/religion/texts-and-canons/scripture-and-canon", label: "经典与正典" },
            {
              href: "/religion/texts-and-canons/translation-of-sacred-texts",
              label: "神圣文本的翻译",
            },
            { href: "/religion/religion-foundations/myth-and-cosmos", label: "神话与宇宙" },
          ]}
        />
      </section>
    </ToolPage>
  );
}
