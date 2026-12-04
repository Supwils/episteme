type MapPoint = { x: number; y: number };
type Place = { label: string; longitude: number; latitude: number };

export type ExchangeRoute = {
  id: string;
  name: string;
  era: string;
  what: string;
  from: Place;
  to: Place;
  lift: number;
  comparison?: boolean;
  source: { label: string; href: string };
};

export const EXCHANGE_ROUTES: readonly ExchangeRoute[] = [
  {
    id: "silk",
    name: "丝路与颜料",
    era: "15–16 世纪",
    what: "群青的原料是青金石，当时的重要产地是今阿富汗的巴达赫尚。英国国家美术馆对北欧绘画材料的研究指出，大部分青金石可能经威尼斯进入欧洲。样本中也检出了铜矿制成的石青，同为蓝色，原料与价钱各不相同。",
    from: { label: "巴达赫尚", longitude: 70.8, latitude: 36.2 },
    to: { label: "威尼斯", longitude: 12.3, latitude: 45.4 },
    lift: -9,
    source: {
      label: "英国国家美术馆 · 画材技术报告",
      href: "https://www.nationalgallery.org.uk/media/15643/methods_and_materials1997.pdf#page=31",
    },
  },
  {
    id: "porcelain",
    name: "瓷器与模仿",
    era: "17 世纪初",
    what: "景德镇瓷器经海运进入荷兰收藏。大都会艺术博物馆的贸易图录记载，1604 年阿姆斯特丹拍卖过一批中国瓷器。后来荷兰陶工以本地陶器仿做中国青花，器形和配方各有变化。",
    from: { label: "景德镇", longitude: 117.2, latitude: 29.3 },
    to: { label: "阿姆斯特丹", longitude: 4.9, latitude: 52.4 },
    lift: 25,
    source: {
      label: "大都会艺术博物馆 · 中国外销瓷贸易图录",
      href: "https://resources.metmuseum.org/resources/metpublications/pdf/China_Trade_Porcelain_Patterns_of_Exchange.pdf#page=11",
    },
  },
  {
    id: "islamic-geometry",
    name: "几何纹样",
    era: "约 1200 年与 1453 年",
    what: "研究人员对照了泰尔詹约 1200 年的周期纹样与伊斯法罕 1453 年达尔布伊玛目圣陵的多尺度纹样。并排看图，可以辨认相似的拼片怎样组成不同尺度的图案。虚线连接的是两个比较地点。",
    from: { label: "泰尔詹", longitude: 40.4, latitude: 39.8 },
    to: { label: "伊斯法罕", longitude: 51.7, latitude: 32.7 },
    lift: 17,
    comparison: true,
    source: {
      label: "Lu 与 Steinhardt · 建筑镶嵌纹样对照图",
      href: "https://paulsteinhardt.org/wp-content/uploads/2023/01/LuSteinhardt2007.pdf#page=3",
    },
  },
  {
    id: "modern-canon",
    name: "芳族雕刻与收藏",
    era: "19 世纪末至 20 世纪初",
    what: "大都会艺术博物馆记录了一件加蓬芳族的女性祖先圣匣雕像。在原有语境中，雕像置于圣匣上方。法国画家安德烈·德兰曾收藏这件作品，1913 年又将它卖给雕塑家雅各布·爱泼斯坦，当时正值西非及中非物件经殖民贸易流入欧洲的时期。",
    from: { label: "加蓬", longitude: 11.7, latitude: -0.6 },
    to: { label: "巴黎", longitude: 2.4, latitude: 48.9 },
    lift: -4,
    source: {
      label: "大都会艺术博物馆 · 德兰收藏研究",
      href: "https://www.metmuseum.org/zh/research-centers/leonard-a-lauder-research-center/research-resources/modern-art-index-project/derain",
    },
  },
  {
    id: "japonisme",
    name: "浮世绘与再创作",
    era: "1857 年与 1887 年",
    what: "歌川广重于 1857 年画出江户大桥的骤雨，梵高 30 年后在巴黎以油彩重画。他保留桥身的斜线和密集雨丝，在四周加上彩框。梵高博物馆将两件作品并排展示。",
    from: { label: "江户", longitude: 139.7, latitude: 35.7 },
    to: { label: "巴黎", longitude: 2.4, latitude: 48.9 },
    lift: -32,
    source: {
      label: "梵高博物馆 · 歌川广重原版与梵高油画",
      href: "https://www.vangoghmuseum.nl/en/japanese-prints/person/33202/Utagawa%20Hiroshige",
    },
  },
];

function projectPlace({ longitude, latitude }: Place): MapPoint {
  return { x: 120 + 0.6 * longitude, y: 61 - 0.6 * latitude };
}

function drawRoute(route: ExchangeRoute) {
  const from = projectPlace(route.from);
  const to = projectPlace(route.to);
  const control = { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 + route.lift };

  // Mirror the displayed curve with short line segments for pointer hit testing.
  const segments = Array.from({ length: 21 }, (_, index) => {
    const t = index / 20;
    const s = 1 - t;
    return {
      x: s ** 2 * from.x + 2 * s * t * control.x + t ** 2 * to.x,
      y: s ** 2 * from.y + 2 * s * t * control.y + t ** 2 * to.y,
    };
  });

  return {
    ...route,
    fromPoint: from,
    toPoint: to,
    segments,
    path: `M ${from.x} ${from.y} Q ${control.x} ${control.y} ${to.x} ${to.y}`,
  };
}

export const EXCHANGE_PATHS = EXCHANGE_ROUTES.map(drawRoute);
export type ExchangePath = (typeof EXCHANGE_PATHS)[number];

export function distanceToRouteSquared(point: MapPoint, route: ExchangePath): number {
  let nearest = Infinity;
  for (let i = 1; i < route.segments.length; i++) {
    const a = route.segments[i - 1]!;
    const b = route.segments[i]!;
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const x = point.x - a.x;
    const y = point.y - a.y;
    const position = Math.min(1, Math.max(0, (x * dx + y * dy) / (dx * dx + dy * dy)));
    nearest = Math.min(nearest, (x - position * dx) ** 2 + (y - position * dy) ** 2);
  }
  return nearest;
}
