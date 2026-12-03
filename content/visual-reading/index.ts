import { VISUAL_GUIDE_ANCHORS } from "../world-cuisine/visual-guides";
import { additionalSciencePlates } from "./additional-science";
import { chemistryBatch } from "./chemistry-batch";
import { computerScienceBatch } from "./computer-science-batch";
import { cosmologyBatch } from "./cosmology-batch";
import { earthBatch } from "./earth-batch";
import { engineeringBatch } from "./engineering-batch";
import { lifeBatch } from "./life-batch";
import { mathematicsBatch } from "./mathematics-batch";
import { medicineBatch } from "./medicine-batch";
import { physicsBatch } from "./physics-batch";
import { psychologyBatch } from "./psychology-batch";
import { mathEngineeringPlates } from "./math-engineering";
import { naturalPlates } from "./natural";
import type { ArticlePlate } from "./types";

export const ARTICLE_PLATE_ANCHOR = "visual-reading";

export const ARTICLE_PLATES: readonly ArticlePlate[] = [
  ...naturalPlates,
  ...additionalSciencePlates,
  ...mathEngineeringPlates,
  ...physicsBatch,
  ...cosmologyBatch,
  ...earthBatch,
  ...chemistryBatch,
  ...lifeBatch,
  ...medicineBatch,
  ...computerScienceBatch,
  ...mathematicsBatch,
  ...engineeringBatch,
  ...psychologyBatch,
];

export function articlePlateStepAnchor(index: number) {
  return `${ARTICLE_PLATE_ANCHOR}-step-${index + 1}`;
}

const byPath = new Map<string, ArticlePlate>(ARTICLE_PLATES.map((plate) => [plate.path, plate]));

export function getArticlePlate(path: string) {
  return byPath.get(path);
}

type VisualLink = { href: string; title: string; kind: string };

const originalSubjectVisuals: readonly VisualLink[] = [
  {
    href: "/engineering/civil/bridges#read-the-riverbed",
    title: "水下的河床，怎样撑住一座桥？",
    kind: "剖面对比",
  },
  {
    href: "/human-history/source-analyses/dresden-codex-venus-table#read-the-venus-table",
    title: "从玛雅抄本的四栏数字，算出一轮金星周期",
    kind: "档案读图",
  },
  {
    href: "/mathematics/concepts/galois-theory#try-two-signs",
    title: "两种平方根一起换号，什么仍留在原位？",
    kind: "动手演算",
  },
  {
    href: "/psychology/experiments/asch-conformity#compare-majority-sizes",
    title: "阿希实验里，多一名对手会带来多大差异？",
    kind: "原始数据",
  },
];

const subjectLinks = new Map<string, VisualLink[]>();

for (const link of [
  ...originalSubjectVisuals,
  ...ARTICLE_PLATES.map(({ path, title, kind }) => ({
    href: `${path}#${ARTICLE_PLATE_ANCHOR}`,
    title,
    kind,
  })),
]) {
  const domain = link.href.split("/")[1]!;
  const links = subjectLinks.get(domain) ?? [];
  links.push(link);
  subjectLinks.set(domain, links);
}

export function visualLinksForDomain(domain: string): readonly VisualLink[] {
  return subjectLinks.get(domain) ?? [];
}

const originalCuisineTopics = {
  "jianshui-steam-pot-chicken-and-condensation": {
    title: "沿剖面追踪一滴汽锅鸡汤",
    kind: "剖面对比",
  },
  "baguette-and-croissant": { title: "长棍的气孔与可颂的薄层从哪来？", kind: "切面对比" },
  "ivorian-attieke-from-lagoons": { title: "看一勺 attiéké 的形状与搭配", kind: "食物观察" },
};

export const CUISINE_VISUAL_LINKS = Object.entries(VISUAL_GUIDE_ANCHORS).map(([slug, anchor]) => ({
  href: `/world-cuisine/guides/${slug}#${anchor}`,
  ...originalCuisineTopics[slug as keyof typeof VISUAL_GUIDE_ANCHORS],
}));
