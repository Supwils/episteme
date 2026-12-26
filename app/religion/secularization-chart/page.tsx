import type { Metadata } from "next";
import { ToolPage } from "@/components/chrome/ToolPage";
import { SecularizationChart } from "@/components/religion/SecularizationChart";
import { ReligionDisclaimer } from "@/components/religion/lab-ui";
import { LabLinks } from "@/components/LabLinks";

export const metadata: Metadata = {
  title: "世俗化指标示意 — 宗教学 — Episteme · 格致",
  description: "分别看参加活动、自称信教和制度地位三项指标。",
};

export default function Page() {
  return (
    <ToolPage
      domain="religion"
      title="世俗化指标示意"
      description="都说现代人越来越不信教，这要看怎样衡量：去不去教堂，说不说自己信教，还是国家给不给教会特殊地位？切换三项指标看一看。"
    >
      <SecularizationChart />
      <section className="text-fg-secondary mt-10 space-y-4 text-[14.5px] leading-relaxed">
        <h2 className="text-fg-primary text-lg font-semibold">怎么读</h2>
        <p>
          三项指标常常不同步。去教堂的人可以减少得很快，自称基督徒的人减少得慢一些，国教的法律地位则可能几十年不变。
        </p>
        <p>
          美国数字来自皮尤宗教景观研究，西欧来自 2018 年十五国调查。美国 2023–24
          年的调查方式改变了，每周出席率不能直接与 2007、2014 年比较；自称信教的比例则可以比较。
        </p>
        <ReligionDisclaimer />
        <LabLinks
          items={[
            { href: "/religion/secularization/secularization-debate", label: "世俗化之争" },
            { href: "/religion/frontier/nones-plateau-after-rls", label: "无宗教身份的走平" },
            {
              href: "/religion/frontier/global-religious-demography-switching",
              label: "全球宗教人口与改宗",
            },
          ]}
        />
      </section>
    </ToolPage>
  );
}
