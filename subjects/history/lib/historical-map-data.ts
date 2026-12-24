/** Longitude and latitude in degrees; a longitude past 180 continues east across the date line. */
export type LonLat = readonly [lon: number, lat: number];

export interface MapCity {
  id: string;
  name: string;
  at: LonLat;
  startYear: number;
  endYear: number;
  note: string;
}

export interface Civilization {
  id: string;
  name: string;
  color: string;
  startYear: number;
  endYear: number;
  /** Rough outline at its widest extent; it does not change with the year. */
  outline: readonly (readonly LonLat[])[];
  labelAt: LonLat;
}

export interface MapLine {
  id: string;
  name: string;
  lines: readonly (readonly LonLat[])[];
  startYear: number;
  endYear: number;
}

export interface Battle {
  id: string;
  name: string;
  at: LonLat;
  year: number;
}

/** Same equirectangular plate as public/arts/exchange-world-land.svg, enlarged four times. */
export const MAP_PLATE = { width: 960, height: 440 };

export function projectPoint([lon, lat]: LonLat): { x: number; y: number } {
  return { x: 480 + 2.4 * lon, y: 244 - 2.4 * lat };
}

// prettier-ignore
export const CIVILIZATIONS: Civilization[] = [
  { id: "egypt", name: "古埃及", color: "#D4A017", startYear: -3000, endYear: -30, labelAt: [30, 25.5],
    outline: [[[29, 31.5], [32.5, 31.3], [34, 28], [33.5, 24], [32, 22], [30.5, 24], [29.5, 28]]] },
  { id: "mesopotamia", name: "两河流域", color: "#D9705F", startYear: -3500, endYear: -539, labelAt: [42.5, 35.5],
    outline: [[[38, 37], [43, 37.3], [46, 34], [48.5, 30.5], [46.5, 30], [43, 32.5], [39, 35]]] },
  { id: "indus", name: "印度河文明", color: "#E67E22", startYear: -3300, endYear: -1300, labelAt: [70, 30.5],
    outline: [[[61.5, 25.3], [68, 23.5], [72.5, 22.5], [76, 29], [74, 32.5], [70, 32], [66, 28]]] },
  { id: "china", name: "夏商周至汉", color: "#E07A6C", startYear: -2070, endYear: 220, labelAt: [113.5, 26.5],
    outline: [[[104, 30], [106, 37], [111, 41], [118, 41], [122, 37], [121, 31], [118, 25], [110, 22], [105, 25]]] },
  { id: "greece", name: "古希腊", color: "#5DADE2", startYear: -800, endYear: -146, labelAt: [23, 41.2],
    outline: [[[19.5, 40], [23, 41], [27, 41], [28.5, 37], [26, 35], [22.5, 36], [21, 38]]] },
  { id: "rome", name: "古罗马", color: "#B98AD0", startYear: -753, endYear: 476, labelAt: [-1, 40.5],
    outline: [[[-9, 43], [-5, 48.5], [-4, 54.5], [2, 52], [7, 51], [16, 48], [29, 45.5], [41, 41], [40, 36], [35.5, 30], [30, 30], [20, 31], [10, 33], [-1, 34], [-9, 33.5], [-9.5, 37]]] },
  { id: "byzantine", name: "拜占庭帝国", color: "#A98BE0", startYear: 330, endYear: 1453, labelAt: [33.5, 38.5],
    outline: [[[19, 43], [28, 44.5], [41, 41.5], [41, 37.5], [33, 35.5], [27, 35], [21, 36.5]]] },
  { id: "islamic", name: "阿拔斯王朝", color: "#4FC07F", startYear: 750, endYear: 1258, labelAt: [55, 31],
    outline: [[[10, 36], [20, 32.5], [33, 31.5], [36, 37], [44, 41], [54, 39], [66, 41], [70, 37], [67, 27], [58, 25.5], [57, 20], [45, 13], [42, 17], [36, 25], [32, 22], [25, 24], [11, 30]]] },
  { id: "tang", name: "唐朝", color: "#F0C75E", startYear: 618, endYear: 907, labelAt: [112, 27],
    outline: [[[73, 41], [87, 47], [105, 43], [122, 43], [126, 39], [122, 31], [118, 24], [108, 20.5], [103, 23], [102, 30], [100, 36], [88, 37], [75, 37]]] },
  { id: "hre", name: "神圣罗马帝国", color: "#C9A66B", startYear: 800, endYear: 1806, labelAt: [11, 48.5],
    outline: [[[5, 51], [8, 54], [14, 54], [18, 50], [16, 46.5], [12.5, 42.5], [8, 44], [5.5, 45]]] },
  { id: "ottoman", name: "奥斯曼帝国", color: "#45B39D", startYear: 1299, endYear: 1922, labelAt: [36, 38.5],
    outline: [[[17, 45.5], [29, 47], [36, 46], [44, 41], [48, 30.5], [42, 26], [44, 15], [43, 13], [38, 21], [34.5, 28], [33, 23], [25, 23.5], [11, 31], [0, 35], [10, 37], [20, 32], [33, 31.3], [36, 36.5], [28, 36.5], [20, 39.5]]] },
  { id: "spanish", name: "西班牙帝国", color: "#F39C6B", startYear: 1492, endYear: 1898, labelAt: [-66, -8],
    outline: [
      [[-9, 43.5], [3, 42], [-1, 37.5], [-6, 36], [-7, 38], [-6.5, 42]],
      [[-124, 38], [-105, 38], [-95, 29], [-97, 22], [-87, 21], [-83, 9], [-95, 16], [-105, 20], [-112, 28]],
      [[-79, 9], [-62, 10], [-61, 5], [-70, 0], [-60, -15], [-55, -28], [-58, -38], [-72, -42], [-71, -18], [-81, -5]],
      [[120, 18], [122, 17], [126, 8], [122, 7]],
    ] },
  { id: "british", name: "大英帝国", color: "#7FA8E8", startYear: 1583, endYear: 1997, labelAt: [-8, 57],
    outline: [
      [[-6, 50], [1.5, 51], [-2, 57.5], [-6, 58], [-10, 52]],
      [[-123, 49], [-95, 49], [-83, 42.5], [-67, 45], [-60, 47], [-60, 55], [-80, 62], [-95, 68], [-140, 69], [-140, 60], [-130, 55]],
      [[25, 31.5], [34, 31], [37, 20], [41, 4], [39, -4], [31, -1], [24, 10], [25, 22]],
      [[17, -29], [20, -34.5], [28, -33], [32, -27], [29, -22], [25, -25]],
      [[67, 25], [74, 36], [80, 31], [97, 27], [98, 16], [92, 21.5], [80, 13], [77, 8], [73, 17]],
      [[114, -22], [130, -12], [142, -11], [153, -27], [150, -37], [138, -35], [116, -35]],
      [[173, -35], [178, -38], [170, -46], [167, -46]],
    ] },
  { id: "mughal", name: "莫卧儿帝国", color: "#E59AC0", startYear: 1526, endYear: 1857, labelAt: [78.5, 23],
    outline: [[[66, 26], [69, 36], [75, 35], [79, 30], [88, 27], [92, 25], [88, 21.5], [80, 16], [74, 16], [72, 21], [68, 24]]] },
  { id: "qing", name: "清朝", color: "#E8836F", startYear: 1644, endYear: 1912, labelAt: [103, 35],
    outline: [[[74, 39], [80, 45], [88, 49], [98, 52], [116, 50], [125, 53], [141, 53], [131, 43], [122, 39.5], [122, 31], [118, 24], [108, 21], [98, 24], [92, 28], [80, 30.5], [78, 35]]] },
];

// prettier-ignore
export const TRADE_ROUTES: MapLine[] = [
  { id: "silk-road", name: "丝绸之路", startYear: -130, endYear: 1453,
    lines: [[[108.9, 34.3], [103.8, 36], [98.5, 39.8], [94.7, 40.1], [87, 41.5], [76, 39.5], [67, 39.7], [61.8, 37.7], [51.4, 35.6], [44.4, 33.3], [36.2, 36.2]]] },
  { id: "spice-route", name: "香料之路", startYear: -300, endYear: 1800,
    lines: [[[128, -3], [115, -6], [105.5, -6.5], [95, 5.5], [80, 5.5], [75.5, 11.2], [60, 15], [45, 12], [43, 13], [38, 21], [33, 28], [32.3, 31.2]]] },
  { id: "trans-saharan", name: "跨撒哈拉商路", startYear: -500, endYear: 1600,
    lines: [[[-4.3, 31.3], [-5, 23.6], [-7, 17.3], [-3, 16.8], [0, 16.3]]] },
  { id: "maritime", name: "大航海航线", startYear: 1400, endYear: 1800,
    lines: [
      [[-9.1, 38.7], [-17, 28], [-25, 15], [-20, 0], [-22, -15], [0, -35], [18.5, -36], [33, -30], [41, -15], [42, -3], [60, 8], [73.8, 15.5]],
      [[-6.3, 36.5], [-17, 28], [-45, 20], [-70, 20]],
    ] },
];

// prettier-ignore
export const CITIES: MapCity[] = [
  { id: "memphis", name: "孟菲斯", at: [31.25, 29.85], startYear: -3100, endYear: -30, note: "古埃及早期的都城，靠近今天的开罗。" },
  { id: "ur", name: "乌尔", at: [46.1, 30.96], startYear: -3800, endYear: -500, note: "苏美尔人的城邦，以高大的塔庙闻名。" },
  { id: "mohenjo", name: "摩亨佐-达罗", at: [68.14, 27.33], startYear: -2500, endYear: -1700, note: "印度河文明的大城，街道整齐，修有排水沟。" },
  { id: "athens", name: "雅典", at: [23.73, 37.98], startYear: -508, endYear: 200, note: "古希腊城邦，民主制度在这里起步。" },
  { id: "rome-city", name: "罗马", at: [12.5, 41.9], startYear: -753, endYear: 476, note: "从台伯河边的小城，成长为帝国的都城。" },
  { id: "constantinople", name: "君士坦丁堡", at: [28.98, 41.01], startYear: 330, endYear: 1453, note: "罗马帝国东部的都城，1453 年被奥斯曼军队攻占。" },
  { id: "baghdad", name: "巴格达", at: [44.36, 33.31], startYear: 762, endYear: 1258, note: "阿拔斯王朝兴建的新都，1258 年被蒙古军队攻陷。" },
  { id: "xian", name: "长安（西安）", at: [108.94, 34.34], startYear: -202, endYear: 904, note: "西汉与唐朝的都城，丝绸之路从这里向西。" },
  { id: "london", name: "伦敦", at: [-0.12, 51.5], startYear: 43, endYear: 2000, note: "起源于罗马人建立的伦底纽姆。" },
  { id: "madrid", name: "马德里", at: [-3.7, 40.42], startYear: 1561, endYear: 2000, note: "1561 年西班牙宫廷迁到这里。" },
  { id: "delhi", name: "德里", at: [77.2, 28.61], startYear: -1000, endYear: 2000, note: "德里苏丹国与莫卧儿帝国都曾在这里建都。" },
  { id: "beijing", name: "北京", at: [116.4, 39.9], startYear: 1403, endYear: 2000, note: "1403 年由北平改名北京，1421 年起成为明朝都城。" },
  { id: "istanbul", name: "伊斯坦布尔", at: [28.98, 41.01], startYear: 1453, endYear: 2000, note: "原来的君士坦丁堡，1453 年后成为奥斯曼帝国都城。" },
  { id: "cairo", name: "开罗", at: [31.24, 30.04], startYear: 969, endYear: 2000, note: "969 年法蒂玛王朝在尼罗河边兴建的新都。" },
];

// prettier-ignore
export const BATTLES: Battle[] = [
  { id: "thermopylae", name: "温泉关战役", at: [22.54, 38.8], year: -480 },
  { id: "gaugamela", name: "高加米拉战役", at: [43.25, 36.56], year: -331 },
  { id: "cannae", name: "坎尼会战", at: [16.13, 41.3], year: -216 },
  { id: "actium", name: "亚克兴海战", at: [20.75, 38.95], year: -31 },
  { id: "manzikert", name: "曼齐刻尔特战役", at: [42.54, 39.14], year: 1071 },
  { id: "hastings", name: "黑斯廷斯战役", at: [0.49, 50.91], year: 1066 },
  { id: "crusades", name: "第一次十字军东征", at: [35.2, 31.8], year: 1096 },
  { id: "hundred-years", name: "百年战争开始", at: [0, 47], year: 1337 },
  { id: "lepanto", name: "勒班陀海战", at: [21.3, 38.3], year: 1571 },
  { id: "waterloo", name: "滑铁卢战役", at: [4.4, 50.68], year: 1815 },
  { id: "somme", name: "索姆河战役", at: [2.7, 50], year: 1916 },
  { id: "stalingrad", name: "斯大林格勒战役", at: [44.5, 48.7], year: 1942 },
];

// prettier-ignore
export const MIGRATIONS: MapLine[] = [
  { id: "indo-european", name: "印欧语人群迁徙", startYear: -4000, endYear: -1000,
    lines: [[[45, 48], [25, 48], [10, 50]], [[45, 48], [60, 51], [65, 40], [75, 30]]] },
  { id: "bantu", name: "班图扩张", startYear: -3000, endYear: 500,
    lines: [[[10, 6], [15, 2], [22, -3], [30, -2], [35, -8], [34, -18], [30, -27]]] },
  { id: "polynesian", name: "波利尼西亚人航海", startYear: -1500, endYear: 1200,
    lines: [[[150, -4], [165, -12], [178, -17], [188, -14]], [[-172, -14], [-149.5, -17.6], [-157, 20]], [[-149.5, -17.6], [-109, -27]]] },
  { id: "viking", name: "维京扩张", startYear: 793, endYear: 1066,
    lines: [[[8, 60], [-1, 60], [-7, 62], [-20, 64.5], [-45, 60.5], [-55.5, 51.5]], [[10, 59], [3, 53], [0, 50]], [[18, 59.5], [31, 59.5], [31, 50.5], [29, 41]]] },
  { id: "mongol", name: "蒙古扩张", startYear: 1206, endYear: 1368,
    lines: [[[104, 48], [85, 46], [67, 42], [50, 45], [35, 50], [20, 50]], [[104, 48], [112, 38], [119, 32]], [[67, 42], [58, 36], [44.4, 33.3]]] },
];
