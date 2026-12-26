import type { Metadata } from "next";
import { ToolPage } from "@/components/chrome/ToolPage";
import { MeterLab } from "@/components/literature/MeterLab";
import { LiteratureDisclaimer } from "@/components/literature/lab-ui";
import { LabLinks } from "@/components/LabLinks";

export const metadata: Metadata = {
  title: "格律与音步实验室 — 文学与叙事 — Episteme · 格致",
  description: "数一数五言、七言和英语抑扬五音步，看停顿落在哪里。",
};

export default function MeterLabPage() {
  return (
    <ToolPage
      domain="literature"
      title="格律与音步实验室"
      description="诗句读起来有节奏，因为字数、轻重和停顿有规律。下面三行诗分别来自五言、七言和英语诗，看看它们在哪里停顿。"
    >
      <MeterLab />
      <section className="text-fg-secondary mt-10 space-y-4 text-[14.5px] leading-relaxed">
        <h2 className="text-fg-primary text-lg font-semibold">怎么读</h2>
        <p>
          粗线表示读得较重的地方。试着出声读一遍，再对照图上的停顿。古代汉语的读音与今天不同，有些平仄用普通话已经听不出来。
        </p>
        <LiteratureDisclaimer />
        <LabLinks
          items={[
            { href: "/literature/poetics-and-form/meter-and-the-line", label: "韵律与诗行" },
            { href: "/literature/poetics-and-form/metaphor-and-image", label: "隐喻与意象" },
          ]}
        />
      </section>
    </ToolPage>
  );
}
