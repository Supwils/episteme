import type { GeologicalEra } from "./types";

// International Commission on Stratigraphy, chart version 2026/06.
export const CAMBRIAN_BASE_MA = 538.8;
export const PERMIAN_END_MA = 251.902;

const ERAS: GeologicalEra[] = [
  {
    id: "hadean",
    name: "冥古宙",
    nameEn: "Hadean",
    timeRange: "46–40 亿年前",
    startMYA: 4600,
    endMYA: 4000,
    keyFact: "地球形成，月球诞生，原始海洋出现",
  },
  {
    id: "archean",
    name: "太古宙",
    nameEn: "Archean",
    timeRange: "40–25 亿年前",
    startMYA: 4000,
    endMYA: 2500,
    keyFact: "岩层保存了早期微生物活动的线索",
  },
  {
    id: "proterozoic",
    name: "元古宙",
    nameEn: "Proterozoic",
    timeRange: "25–5.388 亿年前",
    startMYA: 2500,
    endMYA: CAMBRIAN_BASE_MA,
    keyFact: "真核生物演化，大氧化事件",
  },
  {
    id: "paleozoic",
    name: "古生代",
    nameEn: "Paleozoic",
    timeRange: "5.388–2.519 亿年前",
    startMYA: CAMBRIAN_BASE_MA,
    endMYA: PERMIAN_END_MA,
    keyFact: "寒武纪生命大爆发，鱼类和两栖类繁盛",
  },
  {
    id: "mesozoic",
    name: "中生代",
    nameEn: "Mesozoic",
    timeRange: "2.519 亿–6600 万年前",
    startMYA: PERMIAN_END_MA,
    endMYA: 66,
    keyFact: "恐龙统治地球，被子植物兴起",
  },
  {
    id: "cenozoic",
    name: "新生代",
    nameEn: "Cenozoic",
    timeRange: "古近纪至新近纪，6600 万–258 万年前",
    startMYA: 66,
    endMYA: 2.58,
    keyFact: "哺乳动物崛起，灵长类出现",
  },
  {
    id: "quaternary",
    name: "更新世",
    nameEn: "Pleistocene",
    timeRange: "258 万–1.17 万年前",
    startMYA: 2.58,
    endMYA: 0.0117,
    keyFact: "冰河时期，智人出现并扩散全球",
  },
  {
    id: "holocene",
    name: "全新世",
    nameEn: "Holocene",
    timeRange: "1.17 万年前至今",
    startMYA: 0.0117,
    endMYA: 0,
    keyFact: "农业和城市兴起，人类活动改变生物多样性",
  },
];

export function getAllEras(): GeologicalEra[] {
  return ERAS;
}

export function getEraById(id: string): GeologicalEra | undefined {
  return ERAS.find((era) => era.id === id);
}
