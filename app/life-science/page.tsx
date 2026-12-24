import type { Metadata } from "next";
import { DomainLanding } from "@/components/landing/DomainLanding";
import { EraStrip } from "@/components/landing/EraStrip";
import { lifeScienceForm } from "@/components/landing/forms/life-science";
import { lifeScienceKB } from "@/lib/life-science-kb";
import { READING_PATHS } from "@/lib/reading-paths";
import { getAllDialogues } from "@/subjects/life-science/lib/dialogues";
import { getAllExtinctions } from "@/subjects/life-science/lib/extinctions";
import { ERAS } from "@/subjects/life-science/lib/home-data";
import { getAllScientists } from "@/subjects/life-science/lib/scientists";
import { getSpeciesCatalog } from "@/lib/species-catalog";
import { LifeDemosModule } from "./LifeDemosModule";
import "@/components/landing/forms/life-science.css";

export const metadata: Metadata = {
  title: "生命科学 — Episteme · 格致",
  description: "40亿年的生命演化史诗——从自我复制分子到寒武纪大爆发，从恐龙统治到人类崛起",
  openGraph: {
    title: "生命科学",
    description: "40亿年的生命演化史诗——从自我复制分子到寒武纪大爆发，从恐龙统治到人类崛起",
    type: "website",
  },
};

export default function LifeScienceHomePage() {
  const sections = [
    {
      href: "/life-science/timeline",
      label: "进化时间线",
      description: "40 亿年生命演化的关键节点与里程碑",
      tag: "时间线",
    },
    {
      href: "/life-science/tree",
      label: "生命之树",
      description: "从 LUCA 到现存物种的系统发育关系",
      tag: "交互图",
    },
    {
      href: "/life-science/species",
      label: "物种图鉴",
      description: "关键物种的档案与生命演化专题",
      count: getSpeciesCatalog().length,
    },
    {
      href: "/life-science/food-web",
      label: "食物网",
      description: "生态系统中物种间的捕食关系与能量流动",
      tag: "交互图",
    },
    {
      href: "/life-science/extinctions",
      label: "大灭绝",
      description: "五次大灭绝事件的原因、过程与后果",
      count: getAllExtinctions().length,
    },
    {
      href: "/read?q=%E7%94%9F%E5%91%BD%E7%A7%91%E5%AD%A6#route-finder",
      label: "阅读路线",
      description: "沿主题逐章阅读早期生命、羽毛与飞行和大灭绝。",
      count: READING_PATHS.filter(({ domain }) => domain === "life-science").length,
    },
    {
      href: "/life-science/scientists",
      label: "科学家",
      description: "改变我们理解生命的科学家",
      count: getAllScientists().length,
    },
    {
      href: "/life-science/dialogues",
      label: "对话",
      description: "不同时代的生物学家就同一个问题交锋",
      count: getAllDialogues().length,
    },
    {
      href: "/life-science/knowledge-base",
      label: "知识库",
      description: "从细胞到生态的深度专题",
      count: lifeScienceKB.getAllArticles().length,
    },
  ];

  return (
    <DomainLanding
      domain="life-science"
      lede="从最早的微生物痕迹，到恐龙灭绝，再到今天的基因编辑。可以沿地质年代读，也可以从一个物种读起。"
      sections={sections}
      form={lifeScienceForm}
    >
      <EraStrip
        id="landing-life-eras"
        title="地质时代"
        note="选择一个时代，在进化时间线上查看它的代表事件。"
        eras={ERAS}
      />
      <LifeDemosModule />
    </DomainLanding>
  );
}
