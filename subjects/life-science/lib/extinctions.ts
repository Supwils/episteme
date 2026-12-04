import type { ExtinctionEvent } from "./types";

export const CURRENT_EXTINCTION_ARTICLE = "/life-science/knowledge-base/当代议题--第六次大灭绝";
export const BIG_FIVE_ESTIMATES = {
  label: "Barnosky 等（2011），表 1",
  href: "https://doi.org/10.1038/nature09678",
};
export const PERMIAN_LOSS_REESTIMATE = {
  label: "Stanley（2016）",
  href: "https://doi.org/10.1073/pnas.1613094113",
  percent: 81,
};

const EXTINCTIONS: ExtinctionEvent[] = [
  {
    id: "ordovician",
    name: "奥陶纪-志留纪大灭绝",
    nameEn: "Ordovician-Silurian",
    dateMYA: 443,
    dateDisplay: "4.43亿年前",
    speciesLostPercent: 86,
    generaLostPercent: 57,
    severity: 4,
    causes: ["全球冰期", "海平面剧降", "海洋缺氧"],
    description: "冰期、海平面变化与海水含氧条件的变化，重创浅海群落。",
    affected: "一些笔石、腕足动物和三叶虫类群消失。",
    aftermath: "志留纪早期的海洋群落在不同地区以不同速度恢复。",
    accent: "#5a9ad8",
    evidence: {
      label: "Hammarlund 等（2012），海洋硫化和缺氧证据",
      href: "https://www.sciencedirect.com/science/article/pii/S0012821X12001148",
    },
  },
  {
    id: "devonian",
    name: "晚泥盆纪大灭绝",
    nameEn: "Late Devonian",
    dateMYA: 372,
    dateDisplay: "约 3.72–3.59 亿年前",
    speciesLostPercent: 75,
    generaLostPercent: 35,
    severity: 3.5,
    causes: ["海洋缺氧", "气候与海平面变化", "部分阶段可能受火山活动影响"],
    description: "持续数百万年的灭绝事件，重创珊瑚礁和鱼类种群。",
    affected: "造礁群落和鱼类多样性在不同阶段下降，盾皮鱼在泥盆纪末消失。",
    aftermath: "早石炭纪的鱼类和造礁群落逐渐重组。",
    accent: "#5a9ad8",
    evidence: {
      label: "2018 年研究，弗拉斯期末的汞异常",
      href: "https://doi.org/10.1130/G40233.1",
    },
  },
  {
    id: "permian",
    name: "二叠纪-三叠纪大灭绝",
    nameEn: "Permian-Triassic",
    dateMYA: 252,
    dateDisplay: "2.52亿年前",
    speciesLostPercent: 96,
    generaLostPercent: 56,
    severity: 5,
    causes: ["西伯利亚大火成岩省活动", "全球变暖", "海洋缺氧和酸化"],
    description: "二叠纪末的海洋与陆地都发生大规模物种损失。",
    affected: "三叶虫彻底消失，许多腕足动物、珊瑚及陆生脊椎动物谱系受到重创。",
    aftermath: "三叠纪的恢复持续数百万年，海陆群落以不同速度重组。",
    accent: "#d85a5a",
    evidence: {
      label: "Burgess 等（2017），西伯利亚岩床侵入年代",
      href: "https://doi.org/10.1038/s41467-017-00083-9",
    },
  },
  {
    id: "triassic-jurassic",
    name: "三叠纪-侏罗纪大灭绝",
    nameEn: "Triassic-Jurassic",
    dateMYA: 201,
    dateDisplay: "2.01亿年前",
    speciesLostPercent: 80,
    generaLostPercent: 47,
    severity: 4,
    causes: ["中大西洋岩浆省火山活动", "温室气体增加", "海洋环境变化"],
    description: "三叠纪末的岩浆活动与显著的海陆生物更替时间接近。",
    affected: "许多海洋无脊椎动物和非恐龙主龙类谱系消失。",
    aftermath: "早侏罗世的陆地群落中，恐龙的生态分布继续扩大。",
    accent: "#e8a840",
    evidence: {
      label: "Blackburn 等（2013），火山岩与灭绝层位的铀铅年代",
      href: "https://doi.org/10.1126/science.1234204",
    },
  },
  {
    id: "cretaceous",
    name: "白垩纪-古近纪大灭绝",
    nameEn: "Cretaceous-Paleogene",
    dateMYA: 66,
    dateDisplay: "6600万年前",
    speciesLostPercent: 76,
    generaLostPercent: 40,
    severity: 4.5,
    causes: ["希克苏鲁伯小行星撞击", "尘埃与气溶胶遮光、急剧降温", "同期德干火山活动的背景影响"],
    description: "希克苏鲁伯撞击引发的全球环境突变，是这一灭绝事件的主要原因。",
    affected: "非鸟恐龙、翼龙、沧龙和菊石等类群消失，许多海洋浮游生物也受到重创。",
    aftermath: "古近纪的群落恢复伴随幸存的鸟类、哺乳动物和其他谱系分化。",
    accent: "#d85a5a",
    evidence: {
      label: "Schulte 等（2010），撞击边界的地层证据",
      href: "https://doi.org/10.1126/science.1177265",
    },
  },
];

export function getAllExtinctions(): ExtinctionEvent[] {
  return EXTINCTIONS;
}

export function getExtinctionById(id: string): ExtinctionEvent | undefined {
  return EXTINCTIONS.find((e) => e.id === id);
}
