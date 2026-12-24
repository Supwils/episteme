export type MaterialRegionId = "andes" | "west-africa" | "oceania" | "east-asia" | "near-east";

export const MATERIAL_REGIONS: readonly {
  id: MaterialRegionId;
  label: string;
  lon: number;
  lat: number;
  note: string;
}[] = [
  {
    id: "andes",
    label: "安第斯纺织",
    lon: -72,
    lat: -13.5,
    note: "高地居民用羊驼毛和棉花织布，纹样能表明一个人来自哪里、身份如何。印加人常把细布看得比黄金还贵重。",
  },
  {
    id: "west-africa",
    label: "西非铜铸",
    lon: 5.6,
    lat: 6.3,
    note: "贝宁王宫曾用近千块贝宁铜饰板装饰，记录国王与战士。1897 年英军攻入，饰板被运往欧洲，如今部分已经归还。",
  },
  {
    id: "oceania",
    label: "大洋洲航海",
    lon: 160,
    lat: -9,
    note: "岛民乘双体独木舟，靠星星、海浪和飞鸟辨认方向，在茫茫太平洋上往来定居。",
  },
  {
    id: "east-asia",
    label: "东亚釉陶",
    lon: 117.2,
    lat: 29.3,
    note: "中国的瓷器经海路远销各地，沉船里常能一次打捞出几万件。朝鲜半岛和日本也发展出自己的釉陶。",
  },
  {
    id: "near-east",
    label: "近东楔形",
    lon: 45,
    lat: 32.5,
    note: "五千多年前，两河流域的人开始在湿泥板上压出楔形文字，记下账目、法律和故事。泥板晒干或烧硬后，一直保存到今天。",
  },
];
