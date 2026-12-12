import { getExperimentHref, getTierExperiment } from "@/subjects/physics/lib/experiments";
import type { TierContent } from "@/subjects/physics/lib/content";
import { isPhysicsTierId, type PhysicsTierId } from "@/subjects/physics/lib/physics-tier";
import type { AnyTierId } from "@/subjects/physics/lib/tier";

type ArticleLink = { href: string; title: string };
type TierExcerpt = {
  factHint?: string;
  opening: TierContent["narrative"][number];
  articles: ArticleLink[];
};
export type TierExcerpts = Partial<Record<AnyTierId, TierExcerpt>>;

const physicsReading: Record<PhysicsTierId, [slug: string, title: string]> = {
  P0: ["经典物理--牛顿三大定律", "牛顿三大定律"],
  P1: ["热力学--kinetic-theory-of-gases", "气体动理论"],
  P2: ["电磁学--coulomb-law-electrostatics", "库仑定律与静电场"],
  P3: ["相对论--狭义相对论", "狭义相对论"],
  P4: ["量子物理--波粒二象性", "波粒二象性"],
  P5: ["原子物理--bohr-atom-model", "玻尔原子模型"],
  P6: ["核物理--binding-energy-mass-defect", "结合能与质量亏损"],
  P7: ["粒子物理--standard-model-overview", "标准模型概览"],
  P8: ["物理学--暗物质与暗能量", "暗物质与暗能量"],
};

function articlesFor(content: TierContent): ArticleLink[] {
  if (content.relatedArticles?.length) return content.relatedArticles;
  if (isPhysicsTierId(content.tier)) {
    const [slug, title] = physicsReading[content.tier];
    return [{ href: `/universe-physics/knowledge-base/${slug}`, title }];
  }
  return [{ href: "/cosmology/knowledge-base", title: "宇宙学知识库" }];
}

// Only the opening section accompanies the route cards. The full atlas and its
// scene markers stay in their existing per-tier lazy chunks.
export function toTierExcerpts(tiers: TierContent[]): TierExcerpts {
  return Object.fromEntries(
    tiers.map((content) => {
      const experiment = getTierExperiment(content.tier);
      const articles = articlesFor(content);
      return [
        content.tier,
        {
          opening: content.narrative[0]!,
          factHint: content.dataCards[0]?.hint,
          articles: experiment
            ? [...articles, { title: experiment.title, href: getExperimentHref(experiment.id) }]
            : articles,
        },
      ];
    })
  );
}
