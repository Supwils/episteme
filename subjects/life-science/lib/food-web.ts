export const FOOD_ROLES = {
  producer: { label: "生产者", color: "#78bb8c", row: 2 },
  resource: { label: "有机残体", color: "#aa9b82", row: 2 },
  grazer: { label: "植食或杂食者", color: "#86afe2", row: 1 },
  predator: { label: "动物消费者", color: "#e4a66c", row: 0 },
  decomposer: { label: "分解者", color: "#bc9bda", row: 1 },
} as const;

type FoodNode = {
  id: string;
  name: string;
  summary: string;
  href?: string;
} & (
  | { role: "producer" | "resource"; food?: never }
  | { role: "grazer" | "predator" | "decomposer"; food: readonly string[] }
);

export type FoodNetwork = {
  id: string;
  name: string;
  description: string;
  nodes: readonly FoodNode[];
  example: { label: string; removed: readonly string[] };
  sources: readonly { label: string; href: string }[];
};

export const FOOD_NETWORKS: readonly FoodNetwork[] = [
  {
    id: "forest",
    name: "北美北部林地",
    description:
      "林地的橡实为小型啮齿动物提供食物。溪边的柳树支持河狸，森林与水边也给灰狼留下不同食物来源。",
    nodes: [
      {
        id: "oak",
        name: "栎树",
        role: "producer",
        summary: "橡实可被林地里的小型啮齿动物搬走。鹿也会利用一些栎树的嫩枝或橡实。",
      },
      {
        id: "willow",
        name: "柳树",
        role: "producer",
        summary: "溪边的嫩枝和树皮是河狸可利用的食物。鹿也会啃食低处的枝叶。",
      },
      {
        id: "wood",
        name: "腐木",
        role: "resource",
        summary: "这组情境按已经存在的枯木计算，枯木里的有机物还可供分解者利用。",
      },
      {
        id: "mouse",
        name: "白足鼠",
        role: "grazer",
        food: ["oak"],
        summary: "西弗吉尼亚的林地观察记录了白足鼠等小型啮齿动物搬走红栎橡实。",
      },
      {
        id: "deer",
        name: "白尾鹿",
        role: "grazer",
        food: ["oak", "willow"],
        summary: "以多类型植物为食，嫩枝、叶和坚果在不同季节的重要性会变化。",
      },
      {
        id: "beaver",
        name: "美洲河狸",
        role: "grazer",
        food: ["willow"],
        summary: "取食柳树等木本植物的枝叶和树皮。能在冰期前储备一些可食枝条。",
      },
      {
        id: "fungi",
        name: "木腐真菌",
        role: "decomposer",
        food: ["wood"],
        summary: "可利用木质组织中的有机碳，使一部分养分回到环境。",
      },
      {
        id: "fox",
        name: "赤狐",
        role: "predator",
        food: ["mouse"],
        summary: "小型啮齿动物是食物来源之一，另有昆虫和果实等随地点变化的来源。",
      },
      {
        id: "wolf",
        name: "灰狼",
        role: "predator",
        food: ["deer", "beaver"],
        summary: "明尼苏达北部的观测记录了对鹿和河狸的捕食，比例会随季节变化。",
      },
    ],
    example: { label: "移除灰狼", removed: ["wolf"] },
    sources: [
      {
        label: "美国林务局橡实与啮齿动物调查",
        href: "https://research.fs.usda.gov/treesearch/15334",
      },
      { label: "大湖区灰狼取食与猎物观测", href: "https://doi.org/10.1038/s42003-023-05419-4" },
    ],
  },
  {
    id: "ocean",
    name: "南大洋",
    description:
      "南极海域的浮游植物和冰藻支撑不同的浮游消费者。鲸、海豹和企鹅依赖的食物有重叠，也会随位置和季节改变。",
    nodes: [
      {
        id: "phytoplankton",
        name: "浮游植物",
        role: "producer",
        summary: "有光的上层水体中，小型光合生物将无机碳固定为有机物。",
      },
      {
        id: "ice-algae",
        name: "海冰藻",
        role: "producer",
        summary: "一些硅藻生活在海冰内部和底面，可以在水中藻类较少时提供食物。",
      },
      {
        id: "particles",
        name: "有机碎屑",
        role: "resource",
        summary: "包含体表碎片、粪粒及其他沉降有机物。本例把已经存在的碎屑保留在图中。",
      },
      {
        id: "krill",
        name: "南极磷虾",
        role: "grazer",
        food: ["phytoplankton", "ice-algae"],
        summary: "取食浮游植物及冰藻等多种食物，也是多种南大洋动物的重要食物。",
      },
      {
        id: "ice-krill",
        name: "冰磷虾",
        role: "grazer",
        food: ["phytoplankton", "ice-algae"],
        summary: "在部分南极沿岸和海冰环境较常见。可利用不同的藻类，也被企鹅捕食。",
      },
      {
        id: "microbes",
        name: "异养细菌",
        role: "decomposer",
        food: ["particles"],
        summary: "有机颗粒上的细菌可以分解有机物，改变沉降过程中留在颗粒里的物质。",
      },
      {
        id: "blue-whale",
        name: "蓝鲸",
        role: "predator",
        food: ["krill"],
        summary: "在南大洋主要滤食磷虾。捕食效率与虾群密度和聚集深度有关。",
        href: "/life-science/species/blue-whale",
      },
      {
        id: "crabeater-seal",
        name: "食蟹海豹",
        role: "predator",
        food: ["krill"],
        summary: "食物以南极磷虾为主。它的牙齿排列可帮助过滤小型猎物。",
      },
      {
        id: "adelie",
        name: "阿德利企鹅",
        role: "predator",
        food: ["krill", "ice-krill"],
        summary: "鸟群会随地点选择不同种类的磷虾和鱼。罗斯海调查记录了这类差异。",
      },
    ],
    example: { label: "移除南极磷虾", removed: ["krill"] },
    sources: [
      { label: "罗斯海磷虾与捕食者调查", href: "https://doi.org/10.3389/fmars.2024.1302498" },
      { label: "南极近岸食物网的同位素研究", href: "https://doi.org/10.1038/s43247-025-02163-x" },
      {
        label: "NOAA 蓝鲸食性记录",
        href: "https://www.fisheries.noaa.gov/species/blue-whale/science",
      },
    ],
  },
  {
    id: "grassland",
    name: "北美大平原",
    description:
      "禾草和阔叶草本支撑草原植食动物。草原犬鼠是黑足鼬的主要猎物，也会被一些食性范围更宽的捕食者利用。",
    nodes: [
      {
        id: "grasses",
        name: "禾草",
        role: "producer",
        summary: "这一组草本植物的叶和种子可供多种大型和小型植食动物利用。",
      },
      {
        id: "forbs",
        name: "阔叶草本",
        role: "producer",
        summary: "有些品种的叶、花或种子被小型哺乳动物和植食性昆虫利用。",
      },
      {
        id: "litter",
        name: "枯落物",
        role: "resource",
        summary: "死亡枝叶积在地表。模型保留移除前已有的这部分有机物。",
      },
      {
        id: "bison",
        name: "美洲野牛",
        role: "grazer",
        food: ["grasses", "forbs"],
        summary: "大部分取食禾草等草本植物，采食会改变植被的高度和分布。",
      },
      {
        id: "prairie-dog",
        name: "草原犬鼠",
        role: "grazer",
        food: ["grasses", "forbs"],
        summary: "以草本植物为食。成群生活的洞穴和个体为其他动物提供庇护或食物。",
      },
      {
        id: "hare",
        name: "草原野兔",
        role: "grazer",
        food: ["grasses", "forbs"],
        summary: "野兔取食草本植物，并为草原猛禽提供另一条食物通路。",
      },
      {
        id: "grasshopper",
        name: "植食性蝗虫",
        role: "grazer",
        food: ["grasses", "forbs"],
        summary: "草原里有多种植食性蝗虫，对不同草本植物的取食偏好各异。",
      },
      {
        id: "soil-microbes",
        name: "土壤分解菌",
        role: "decomposer",
        food: ["litter"],
        summary: "真菌和细菌等生物分解枯落物，参与碳与养分循环。",
      },
      {
        id: "ferret",
        name: "黑足鼬",
        role: "predator",
        food: ["prairie-dog"],
        summary: "高度依赖草原犬鼠及其洞穴。恢复工作常把黑足鼬释放到适合的草原犬鼠群落。",
      },
      {
        id: "burrowing-owl",
        name: "穴鸮",
        role: "predator",
        food: ["grasshopper"],
        summary: "可取食较大的昆虫和小型脊椎动物，常利用已有的穴道。",
      },
      {
        id: "eagle",
        name: "金雕",
        role: "predator",
        food: ["prairie-dog", "hare"],
        summary: "能取食野兔和多种啮齿动物。草原犬鼠只是部分地区的食物之一。",
      },
    ],
    example: { label: "移除草原犬鼠", removed: ["prairie-dog"] },
    sources: [
      {
        label: "美国地质调查局黑足鼬与草原犬鼠研究",
        href: "https://pubs.usgs.gov/publication/70193055",
      },
      {
        label: "美国地质调查局大平原金雕食性记录",
        href: "https://pubs.usgs.gov/pp/1842/o/pp1842o.pdf#page=17",
      },
    ],
  },
];

export function getFoodNetwork(id: string): FoodNetwork | undefined {
  return FOOD_NETWORKS.find((network) => network.id === id);
}

export function foodLinks(network: FoodNetwork) {
  return network.nodes.flatMap(({ id, food }) =>
    (food ?? []).map((resource) => ({ resource, consumer: id }))
  );
}

/** Follow energy from the model's retained inputs. A feeding cycle without a
 * path from producers or the standing detritus stock cannot sustain itself. */
export function evaluateFoodNetwork(network: FoodNetwork, removed: ReadonlySet<string>) {
  const active = network.nodes.filter(({ id, role }) => role === "resource" || !removed.has(id));
  const liveIds = new Set(active.map(({ id }) => id));
  const consumers = new Map<string, string[]>();
  for (const { resource, consumer } of foodLinks(network)) {
    const from = consumers.get(resource);
    if (from) from.push(consumer);
    else consumers.set(resource, [consumer]);
  }

  const reached = new Set(
    active.filter(({ role }) => role === "producer" || role === "resource").map(({ id }) => id)
  );
  const queue = [...reached];
  for (const resource of queue) {
    for (const consumer of consumers.get(resource) ?? []) {
      if (liveIds.has(consumer) && !reached.has(consumer)) {
        reached.add(consumer);
        queue.push(consumer);
      }
    }
  }

  const unsupported = active.filter(({ id }) => !reached.has(id));
  let pending = unsupported;
  const unavailable = new Set(
    network.nodes.filter(({ id }) => !liveIds.has(id)).map(({ id }) => id)
  );
  const waves: FoodNode[][] = [];
  while (pending.length) {
    const next = pending.filter(({ food }) => food?.every((id) => unavailable.has(id)));
    if (!next.length) break;
    waves.push(next);
    for (const { id } of next) unavailable.add(id);
    pending = pending.filter(({ id }) => !unavailable.has(id));
  }

  return {
    reached,
    waves,
    detached: pending,
    unsupported: new Set(unsupported.map(({ id }) => id)),
  };
}
