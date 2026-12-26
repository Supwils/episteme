import type { Metadata } from "next";
import { ToolPage } from "@/components/chrome/ToolPage";
import dynamic from "next/dynamic";
import { SociologyLabDisclaimer } from "@/components/sociology/lab-ui";
import { LabLinks } from "@/components/LabLinks";

const MobilityLab = dynamic(() =>
  import("@/components/sociology/MobilityLab").then((mod) => mod.MobilityLab)
);

export const metadata: Metadata = {
  title: "代际流动示意 — 社会学 — Episteme · 格致",
  description: "调节社会的开放程度，看子女的阶层分布怎样变化。",
};

export default function Page() {
  return (
    <ToolPage
      domain="sociology"
      title="代际流动示意"
      description="父母的处境，多大程度上决定孩子的将来？选一个出身，再移动开放度，看同一出身的孩子长大后会分布在哪里。"
    >
      <MobilityLab />
      <section className="text-fg-secondary mt-10 space-y-4 text-[14.5px] leading-relaxed">
        <h2 className="text-fg-primary text-lg font-semibold">怎么读</h2>
        <p>
          开放度记为 t。留在出身层的人数是 300 − 2 × t，另外两层各是 t。t 为 0 时 300
          人全留在出身层；t 为 100 时三层各 100
          人。百分比只是把人数换成便于扫读的写法，四舍五入后三格可能不是刚好 100。
        </p>
        <p>
          {[
            "《社会分层》比较的是子女与父母的位置，并提到埃里克森与戈德索普 1992 年的定性结论：绝对流动会随职业结构变化，相对机会比可以仍旧稳定。",
            "那篇文章没有可复核的转移概率，所以这里不补调查年份，也不补百分比。开放度不是他们的机会比，只是把“出身还管不管去向”画成能改的份额。",
          ].join("")}
        </p>
        <SociologyLabDisclaimer />
        <LabLinks
          items={[
            { href: "/sociology/concepts/social-stratification", label: "社会分层" },
            {
              href: "/sociology/institutions/education-and-credentialism",
              label: "教育与文凭制度",
            },
          ]}
        />
      </section>
    </ToolPage>
  );
}
