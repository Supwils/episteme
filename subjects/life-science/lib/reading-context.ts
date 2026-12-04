import { getSpeciesProse } from "@/lib/species-prose";
import { getExtinctionById } from "./extinctions";
import { getSpeciesById } from "./species";
import { getTimelineEventById } from "./timeline-events";

export type LifeScienceContextLink = { href: string; title: string; note: string };

const EVENT_EVIDENCE: Readonly<Partial<Record<string, { slug: string; note: string }[]>>> = {
  "earliest-life": [
    { slug: "stromatolite", note: "对照层理与埋藏条件，辨认古老微生物席留下的结构。" },
  ],
  "great-oxidation": [
    { slug: "cyanobacteria", note: "分别追查微生物产氧的结构证据和大气开始积氧的地层记录。" },
    { slug: "stromatolite", note: "从微生物席留下的层理认识早期浅海，区分物理形态与产氧证据。" },
  ],
  cyanobacteria: [
    { slug: "cyanobacteria", note: "约 17.5 亿年前的化石保留了类囊体，可与更古老的环境信号对照。" },
    { slug: "stromatolite", note: "古老微生物席记录群落的活动，具体成员要靠独立证据辨认。" },
  ],
  eukaryotes: [
    { slug: "grypania", note: "宏体化石的卷曲结构提供了早期真核生物的候选证据。" },
    { slug: "bangiomorpha", note: "丝体的细胞排列与发育特征提供了可辨认的红藻化石。" },
  ],
  "first-multicellular": [
    { slug: "grypania", note: "肉眼可见的身体留下了轮廓，细胞怎样排列仍待证实。" },
    { slug: "bangiomorpha", note: "同一件化石保留单列、多列细胞与分化的固着器。" },
  ],
  ediacaran: [
    { slug: "dickinsonia", note: "结合身体印痕和有机分子证据，追查早期动物的分类。" },
    { slug: "spriggina", note: "比较同层标本的弯折和保存程度，判断柔软身体怎样变形。" },
  ],
  "cambrian-explosion": [
    { slug: "haikouichthys", note: "澄江岩片保存了早期脊椎动物的肌节、鳃区和眼部。" },
    { slug: "anomalocaris", note: "分开保存的附肢、口器与身体可以拼回一只动物。" },
    { slug: "hallucigenia", note: "从软足和硬刺的着生位置判别化石的上下方向。" },
  ],
  "plant-landing": [
    { slug: "archaeopteris", note: "从较晚的泥盆世森林看木质树干与发达根系如何扩展陆地植被。" },
  ],
  "first-insects": [
    { slug: "meganeuropsis", note: "早二叠世的巨大翅脉可用于比较有翅昆虫后来怎样扩展体型。" },
  ],
  "age-of-fish": [
    { slug: "dunkleosteus", note: "有甲的头部和颌的构造记录了泥盆纪掠食者的适应。" },
    { slug: "tiktaalik", note: "以鳍、颈和肩带的构造追踪四足动物近亲的变化。" },
  ],
  "first-amphibians": [
    { slug: "ichthyostega", note: "对照有指四肢与肩、髋关节的实际活动范围。" },
    { slug: "tiktaalik", note: "沿着更早的鳍、骨盆及肋骨材料，比较支撑与推进的条件。" },
  ],
  "carboniferous-forests": [
    { slug: "lepidodendron", note: "石炭纪树状石松类在沼泽森林留下树皮与根系化石。" },
  ],
  archaeopteryx: [
    { slug: "archaeopteryx", note: "晚侏罗世骨骼和飞羽并存的标本，为早期鸟类留下对照。" },
    { slug: "sinosauropteryx", note: "较晚的热河化石保存了非鸟恐龙的羽毛印痕和黑素体。" },
    { slug: "microraptor", note: "用四翼带羽恐龙的复原模型比较滑翔姿势和转向条件。" },
    { slug: "confuciusornis", note: "早白垩世鸟类的翼膜、无齿喙和尾羽分别留下了证据。" },
  ],
  "kpg-extinction": [{ slug: "tyrannosaurus", note: "霸王龙属于生活到白垩纪末附近的非鸟恐龙。" }],
  "whale-return": [
    { slug: "pakicetus", note: "早期鲸类的耳骨保留亲缘线索，距骨和四肢仍支持陆地承重。" },
    { slug: "ambulocetus", note: "从后足和躯干比较划水方式，再用牙齿同位素追问水源。" },
  ],
  "human-chimp-split": [
    { slug: "sahelanthropus", note: "约七百万年前的头骨和同地点股骨提供了不同的亲缘与运动线索。" },
    { slug: "australopithecus", note: "较晚的南方古猿化石给直立行走留下了骨骼证据。" },
  ],
  "first-fire": [
    {
      slug: "peking-man",
      note: "周口店不同层位的受热骨、石器和沉积关系，可用于比较用火行为的证据强弱。",
    },
  ],
  "homo-sapiens": [
    { slug: "homo-sapiens", note: "对照杰贝尔伊罗头骨形态、伴生燧石年代和后来古基因组的证据。" },
    { slug: "neanderthalensis", note: "化石与古基因组记录了与早期现代人共存的一支人群。" },
    { slug: "homo-floresiensis", note: "岛屿人群的遗存展示了晚更新世人属的多样性。" },
  ],
  "out-of-africa": [
    { slug: "homo-sapiens", note: "追查早期智人已到达哪些地点，以及哪些扩散留下了可识别的后代。" },
  ],
};

const EXTINCTION_TIMELINE_PAIRS = [
  { timelineId: "age-of-fish", extinctionId: "devonian" },
  { timelineId: "permian-extinction", extinctionId: "permian" },
  { timelineId: "kpg-extinction", extinctionId: "cretaceous" },
] as const;

export function getEvidenceForTimeline(timelineId: string): LifeScienceContextLink[] {
  const evidence = EVENT_EVIDENCE[timelineId] ?? [];
  const links: LifeScienceContextLink[] = evidence.flatMap(({ slug, note }) => {
    const title = getSpeciesById(slug)?.name ?? getSpeciesProse(slug)?.title;
    return title ? [{ href: `/life-science/species/${slug}`, title, note }] : [];
  });
  const pair = EXTINCTION_TIMELINE_PAIRS.find((entry) => entry.timelineId === timelineId);
  const extinction = pair && getExtinctionById(pair.extinctionId);
  if (extinction) {
    links.push({
      href: `/life-science/extinctions/${extinction.id}`,
      title: extinction.name,
      note: "查看灭绝尺度、成因和生态恢复。",
    });
  }
  return links;
}

export function getTimelineContextForSpecies(slug: string): LifeScienceContextLink[] {
  return Object.entries(EVENT_EVIDENCE).flatMap(([timelineId, entries]) => {
    const evidence = entries?.some((entry) => entry.slug === slug);
    const event = evidence && getTimelineEventById(timelineId);
    return event
      ? [{ href: `/life-science/timeline/${event.id}`, title: event.event, note: event.era }]
      : [];
  });
}

export function getTimelineContextForExtinction(slug: string): LifeScienceContextLink[] {
  const pair = EXTINCTION_TIMELINE_PAIRS.find((entry) => entry.extinctionId === slug);
  const event = pair && getTimelineEventById(pair.timelineId);
  return event
    ? [{ href: `/life-science/timeline/${event.id}`, title: event.event, note: event.era }]
    : [];
}
