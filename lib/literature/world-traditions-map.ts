export type TraditionEpoch = "ancient" | "medieval" | "early-modern" | "modern";

export type TraditionNode = {
  id: string;
  label: string;
  lon: number;
  lat: number;
  epochs: readonly TraditionEpoch[];
  note: string;
};

export const TRADITION_EPOCHS: readonly {
  id: TraditionEpoch;
  label: string;
}[] = [
  { id: "ancient", label: "上古" },
  { id: "medieval", label: "中古" },
  { id: "early-modern", label: "近世" },
  { id: "modern", label: "现代" },
];

/**
 * 位置取作品成形或流传的大致地区。年代是教学分期，写定、刊刻、记录往往不在同一年。
 */
export const TRADITION_NODES: readonly TraditionNode[] = [
  {
    id: "homer",
    label: "荷马史诗",
    lon: 26,
    lat: 38.5,
    epochs: ["ancient"],
    note: "最初靠歌手口头演唱，后来才写成文字。写定于哪一年，学者至今没有一致意见。",
  },
  {
    id: "shiji",
    label: "史记",
    lon: 109,
    lat: 34.3,
    epochs: ["ancient"],
    note: "司马迁在公元前 104 年前后正式动笔。今天读到的本子里，有少数篇章是后人补写的。",
  },
  {
    id: "mahabharata",
    label: "摩诃婆罗多",
    lon: 78,
    lat: 28,
    epochs: ["ancient", "medieval"],
    note: "印度长篇史诗，前后经过几百年才成形。现在常用的精校本由浦那的学者在二十世纪整理。",
  },
  {
    id: "genji",
    label: "源氏物语",
    lon: 135.8,
    lat: 35,
    epochs: ["medieval"],
    note: "十一世纪初紫式部的物语，写平安时代宫廷里的爱情与人情。原稿已经失传，靠抄本流传下来。",
  },
  {
    id: "nights",
    label: "一千零一夜",
    lon: 44.4,
    lat: 33.3,
    epochs: ["medieval", "early-modern"],
    note: "许多人、许多代积累起来的阿拉伯故事集。1704 至 1717 年加朗的法译本出版后，在欧洲风行起来。",
  },
  {
    id: "sunjata",
    label: "松迪亚塔",
    lon: -8,
    lat: 12,
    epochs: ["medieval", "modern"],
    note: "讲述十三世纪马里帝国的开国君主，由说唱艺人代代相传。现在读到的文本，多是二十世纪记录的。",
  },
  {
    id: "quixote",
    label: "堂吉诃德",
    lon: -3.7,
    lat: 40.4,
    epochs: ["early-modern"],
    note: "塞万提斯的小说，1605 年和 1615 年先后在马德里出版两部。常被称为第一部现代小说。",
  },
  {
    id: "honglou",
    label: "红楼梦",
    lon: 116.4,
    lat: 39.9,
    epochs: ["early-modern"],
    note: "先以八十回抄本流传，1791 年才有一百二十回的印本。后四十回由谁写成，仍有争论。",
  },
  {
    id: "luxun",
    label: "呐喊",
    lon: 121.5,
    lat: 31.2,
    epochs: ["modern"],
    note: "鲁迅的小说集，1923 年出版。其中《狂人日记》1918 年发表在《新青年》上。",
  },
];

export function traditionsInEpoch(epoch: TraditionEpoch): TraditionNode[] {
  return TRADITION_NODES.filter((node) => node.epochs.includes(epoch));
}
