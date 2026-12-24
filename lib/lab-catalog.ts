import { DOMAIN_IDENTITIES, type DomainId } from "@/lib/domain-identity";
import { getDomainConfig } from "@/lib/new-domains";
import { ARTICLE_INTERACTIVES, articleInteractiveAnchor } from "@/lib/article-interactives";
import { ECONOMICS_SIMULATIONS, getSimulationHref } from "@/subjects/economics/lib/simulations";
import {
  HISTORY_SCENARIOS,
  getHistorySimulationHref,
} from "@/subjects/history/components/simulations/catalog";
import { PROBABILITY_EXPERIMENT_ID } from "@/subjects/mathematics/components/visualizations/probability-experiment";
import {
  getExperimentHref,
  getPhysicsReadingHref,
  PHYSICS_EXPERIMENTS,
} from "@/subjects/physics/lib/experiments";

export { LAB_CATALOG_PATH } from "./lab-catalog-path";
export const LAB_CATALOG_TITLE = "互动实验";
export const LAB_CATALOG_DESCRIPTION = "按学科寻找可操作的模型、模拟、实验和图解。";

type Lab = {
  title: string;
  href: string;
  description: string;
  aliases?: string;
  reading?: { title: string; href: string };
};

type LabGroup = {
  id: DomainId;
  label: string;
  graphId: string;
  labs: readonly Lab[];
};

const SUBJECT_LABS: Partial<Record<DomainId, readonly Lab[]>> = {
  "universe-physics": PHYSICS_EXPERIMENTS.map((experiment) => ({
    title: experiment.title,
    href: getExperimentHref(experiment.id),
    description: experiment.description,
    aliases: `${experiment.subtitle} ${experiment.field}`,
    reading: experiment.reading
      ? { title: experiment.reading.title, href: getPhysicsReadingHref(experiment.reading.slug) }
      : undefined,
  })),
  "human-history": HISTORY_SCENARIOS.map((scenario) => ({
    title: scenario.title,
    href: getHistorySimulationHref(scenario.id),
    description: scenario.tagline,
    aliases: `${scenario.year} ${scenario.searchAliases}`,
  })),
  economics: ECONOMICS_SIMULATIONS.map((simulation) => ({
    title: simulation.id === "phillips-curve" ? "菲利普斯曲线实验" : simulation.label,
    href: getSimulationHref(simulation.id),
    description: simulation.summary,
    reading: { title: simulation.reading.title, href: simulation.reading.path },
  })),
  mathematics: [
    {
      title: "二维矩阵变换",
      href: "/mathematics/concepts/matrix-transformer",
      description: "交换剪切与拉伸的顺序，比较基向量、行列式与面积倍数。",
      aliases: "线性代数 矩阵乘法 行列式 正方形",
      reading: { title: "线性代数", href: "/mathematics/concepts/linear-algebra" },
    },
    {
      title: "概率分布探索器",
      href: "/mathematics/distributions",
      description: "输入区间端点，在同一坐标上比较四种分布的累计概率。",
      aliases: "正态 二项 均匀 指数 CDF",
      reading: { title: "概率论", href: "/mathematics/concepts/probability" },
    },
    {
      title: "概率抽样实验",
      href: `/mathematics/concepts/probability#${PROBABILITY_EXPERIMENT_ID}`,
      description: "用硬币、骰子或扑克牌做重复抽样，追踪累计频率。",
      aliases: "大数定律 随机 实测 概率",
    },
  ],
  psychology: [
    {
      title: "信号检测示意",
      href: "/psychology/signal-detection-lab",
      description: "比较击中率、虚报率和 ROC 曲线，再改变信号占比。",
      aliases: "漏报 敏感度 基准率 d prime ROC AUC",
      reading: {
        title: "心理物理学与信号检测",
        href: "/psychology/methods/psychophysics-and-signal-detection",
      },
    },
  ],
  cosmology: [
    {
      title: "恒星演化赫罗图",
      href: "/cosmology/stellar-evolution",
      description: "在赫罗图上对照两颗恒星的温度、光度和球面等效半径。",
      aliases: "主序星 红巨星 白矮星 赫罗图 等半径线 斯特藩玻尔兹曼",
    },
    {
      title: "宇宙距离阶梯实验",
      href: "/cosmology/distance-ladder",
      description: "改变红移，对照光度距离、角直径距离、共动距离和回溯时间。",
      aliases: "哈勃 红移 视差 造父变星 标准烛光 ΛCDM",
      reading: {
        title: "宇宙距离阶梯",
        href: "/cosmology/knowledge-base/宇宙学观测--宇宙距离阶梯",
      },
    },
  ],
  philosophy: [
    {
      title: "伦理学光谱",
      href: "/philosophy/concepts/ethics-spectrum",
      description: "比较六种伦理学理论对同一困境的回答。",
      aliases: "功利主义 义务论 电车难题",
    },
  ],
  "life-science": [
    {
      title: "生命演化树",
      href: "/life-science/tree",
      description: "沿支系展开生命演化树，查看分支与时间。",
      aliases: "系统发生 共同祖先 物种",
    },
    {
      title: "食物网",
      href: "/life-science/food-web",
      description: "切换生态系统，沿食物关系查看其中的物种。",
      aliases: "生态网络 营养级 捕食",
    },
  ],
};

export const LAB_GROUPS: readonly LabGroup[] = DOMAIN_IDENTITIES.flatMap((domain) => {
  const toolLabs = (getDomainConfig(domain.id)?.tools ?? []).map(
    ({ label, href, description }) => ({
      title: label,
      href,
      description,
    })
  );
  const articleLabs = ARTICLE_INTERACTIVES.filter(
    (interactive) => interactive.domain === domain.id
  ).map(({ id, domain: articleDomain, section, slug, title, description, aliases }) => ({
    title,
    href: `/${articleDomain}/${section}/${slug}#${articleInteractiveAnchor(id)}`,
    description,
    aliases,
  }));
  const labs = [...(SUBJECT_LABS[domain.id] ?? []), ...toolLabs, ...articleLabs];
  return labs.length
    ? [{ id: domain.id, label: domain.learningLabel, graphId: domain.graphId, labs }]
    : [];
});

function normalize(text: string): string {
  return text.normalize("NFKC").toLocaleLowerCase("zh-CN").trim();
}

export function findLabs(subject: string, query: string): LabGroup[] {
  const words = normalize(query).split(/\s+/u).filter(Boolean);
  return LAB_GROUPS.flatMap((group) => {
    if (subject && subject !== group.id) return [];
    const labs = group.labs.filter((lab) => {
      const text = normalize(
        `${group.label} ${lab.title} ${lab.description} ${lab.aliases ?? ""} ${lab.reading?.title ?? ""}`
      );
      return words.every((word) => text.includes(word));
    });
    return labs.length ? [{ ...group, labs }] : [];
  });
}
