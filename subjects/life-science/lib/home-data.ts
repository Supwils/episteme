import { getAllEras } from "./eras";
import { timelineSelectionHref } from "./timeline-events/links";

const ERA_ENTRIES: Record<string, { eventId: string; title: string; description: string }> = {
  hadean: {
    eventId: "earth-formation",
    title: "地球的形成",
    description: "岩石、陨石和同位素留下了行星吸积与地球早期环境的线索。",
  },
  archean: {
    eventId: "earliest-life",
    title: "最早的生命证据",
    description: "西澳太古宙的岩层保存了古老的叠层石与微生物活动记录。",
  },
  proterozoic: {
    eventId: "great-oxidation",
    title: "大氧化与复杂细胞",
    description: "大气开始积氧。更晚的细胞化石保存了真核生物与早期多细胞体。",
  },
  paleozoic: {
    eventId: "cambrian-explosion",
    title: "动物辐射",
    description: "遗迹、矿化结构和软组织分别记录了寒武纪动物辐射的不同阶段。",
  },
  mesozoic: {
    eventId: "dinosaur-rise",
    title: "恐龙扩展",
    description: "恐龙在三叠纪出现，多支鸟类和哺乳动物的近亲随后在陆地上分化。",
  },
  cenozoic: {
    eventId: "whale-return",
    title: "鲸类进入海洋",
    description: "始新世的耳骨、距骨和四肢化石，展现了早期鲸类怎样逐步适应水中生活。",
  },
  quaternary: {
    eventId: "homo-sapiens",
    title: "冰期之间的人类",
    description: "更新世见证了反复的冰期、多个古人群的共存，以及智人的迁徙。",
  },
  holocene: {
    eventId: "holocene",
    title: "文明与生物多样性",
    description: "全新世的气候与土地利用发生变化。考古与生态观测各自记录了这些变化。",
  },
};

export const ERAS = getAllEras().flatMap(({ id, name, timeRange }) => {
  const entry = ERA_ENTRIES[id];
  return entry
    ? [
        {
          key: id,
          range: name + " · " + timeRange,
          title: entry.title,
          description: entry.description,
          href: timelineSelectionHref(entry.eventId),
        },
      ]
    : [];
});
