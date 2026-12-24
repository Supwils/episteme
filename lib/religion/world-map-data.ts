export type EpochId = "ancient" | "medieval" | "modern";

export type TraditionNode = {
  id: string;
  label: string;
  epoch: EpochId;
  region: string;
  note: string;
  href: string;
  hrefLabel: string;
  lon: number;
  lat: number;
};

export const EPOCH_LABELS: readonly { id: EpochId; label: string }[] = [
  { id: "ancient", label: "古代" },
  { id: "medieval", label: "中古" },
  { id: "modern", label: "现代" },
];

export const TRADITION_NODES: readonly TraditionNode[] = [
  {
    id: "vedic",
    label: "吠陀祭祀",
    epoch: "ancient",
    region: "南亚",
    note: "公元前两千纪后期，北印度的祭司用颂诗和火祭供奉诸神。这些颂诗后来编成《吠陀》。",
    href: "/religion/religious-history/axial-age-religions",
    hrefLabel: "轴心时代诸宗教",
    lon: 77,
    lat: 29,
  },
  {
    id: "hebrew",
    label: "希伯来圣经传统",
    epoch: "ancient",
    region: "西亚",
    note: "《希伯来圣经》由许多书卷汇集而成，经过几百年才逐步确定哪些算经典。",
    href: "/religion/texts-and-canons/scripture-and-canon",
    hrefLabel: "经典与正典",
    lon: 35.2,
    lat: 31.8,
  },
  {
    id: "han-ritual",
    label: "汉帝国郊祀",
    epoch: "ancient",
    region: "东亚",
    note: "汉朝皇帝在都城郊外祭天祭地，表示受命于天。这是国家礼制，与后来的佛寺道观是两回事。",
    href: "/religion/religion-foundations/ritual-and-practice",
    hrefLabel: "仪式与实践",
    lon: 110,
    lat: 34.5,
  },
  {
    id: "islam",
    label: "早期伊斯兰共同体",
    epoch: "medieval",
    region: "西亚—北非",
    note: "七世纪兴起于阿拉伯半岛，一百多年间传到北非、伊比利亚和中亚。经注和教法学派随后逐渐形成。",
    href: "/religion/religious-history/formation-of-world-religions",
    hrefLabel: "世界宗教的形成",
    lon: 39.8,
    lat: 21.4,
  },
  {
    id: "mahayana",
    label: "大乘经论流通",
    epoch: "medieval",
    region: "东亚",
    note: "佛经沿丝绸之路传入中国，在译场里译成汉文，再传到朝鲜半岛和日本。",
    href: "/religion/religious-history/empire-and-mission",
    hrefLabel: "帝国与传教",
    lon: 94.7,
    lat: 40.1,
  },
  {
    id: "andes",
    label: "安第斯朝圣地",
    epoch: "medieval",
    region: "美洲",
    note: "安第斯山区的人们长途跋涉，前往雪山和神庙朝拜。西班牙人到来后，天主教的节日与旧俗叠在一起。",
    href: "/religion/religion-and-society/pilgrimage-and-sacred-space",
    hrefLabel: "朝圣与圣地",
    lon: -71.5,
    lat: -13.5,
  },
  {
    id: "pentecostal",
    label: "五旬节运动",
    epoch: "modern",
    region: "全球南方",
    note: "二十世纪初从美国城市的教会兴起，后来在拉丁美洲、非洲和亚洲迅速增长。",
    href: "/religion/religious-history/religion-in-the-twentieth-century",
    hrefLabel: "二十世纪的宗教",
    lon: -43,
    lat: -15,
  },
  {
    id: "secular-europe",
    label: "欧洲制度世俗化",
    epoch: "modern",
    region: "欧洲",
    note: "许多国家让教会与政府分开，学校和婚姻也不再由教会管理。去教堂的人减少，自称信教的人却减少得慢一些。",
    href: "/religion/secularization/secularization-debate",
    hrefLabel: "世俗化之争",
    lon: 8,
    lat: 49,
  },
  {
    id: "nones",
    label: "无宗教身份",
    epoch: "modern",
    region: "北美—欧洲",
    note: "皮尤 2023–24 年的调查里，约 29% 的美国成年人说自己没有宗教身份，近几年不再明显增加。其中不少人仍相信有神。",
    href: "/religion/frontier/nones-plateau-after-rls",
    hrefLabel: "无宗教身份的走平",
    lon: -95,
    lat: 40,
  },
];

export function traditionsInEpoch(epoch: EpochId) {
  return TRADITION_NODES.filter((node) => node.epoch === epoch);
}

export function traditionById(id: string) {
  return TRADITION_NODES.find((node) => node.id === id);
}
