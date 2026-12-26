import type { Metadata } from "next";
import { ToolPage } from "@/components/chrome/ToolPage";
import { TranslationComparator } from "@/components/literature/TranslationComparator";
import { LiteratureDisclaimer } from "@/components/literature/lab-ui";
import { LabLinks } from "@/components/LabLinks";

export const metadata: Metadata = {
  title: "译本比较器 — 文学与叙事 — Episteme · 格致",
  description: "并排读同一段原文的两种英译，比较节奏与用词。",
};

export default function TranslationComparatorPage() {
  return (
    <ToolPage
      domain="literature"
      title="译本比较器"
      description="同一首诗，两位译者译出来可以像两首诗。这里并排放着两种英译，比较它们的节奏、语气和用词。"
    >
      <TranslationComparator />
      <section className="text-fg-secondary mt-10 space-y-4 text-[14.5px] leading-relaxed">
        <h2 className="text-fg-primary text-lg font-semibold">怎么读</h2>
        <p>
          翟理斯在 1898 年把李白译成押韵的英诗，宾纳在 1929
          年把“疑是地上霜”译成了问句。《奥德赛》开头形容主角的
          πολύτροπον，默里译得偏向“多谋”，巴特勒译得偏向“机智”。
        </p>
        <LiteratureDisclaimer />
        <LabLinks
          items={[
            {
              href: "/literature/reading-and-reception/translation-as-rewriting",
              label: "翻译即改写",
            },
            { href: "/literature/poetics-and-form/meter-and-the-line", label: "韵律与诗行" },
          ]}
        />
      </section>
    </ToolPage>
  );
}
