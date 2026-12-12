export interface MapCity {
  id: string;
  name: string;
  x: number;
  y: number;
  startYear: number;
  endYear: number;
  civilization: string;
}

export interface Civilization {
  id: string;
  name: string;
  color: string;
  startYear: number;
  endYear: number;
  path: string;
}

export interface TradeRoute {
  id: string;
  name: string;
  path: string;
  startYear: number;
  endYear: number;
  color: string;
}

export interface Battle {
  id: string;
  name: string;
  x: number;
  y: number;
  year: number;
}

export interface Migration {
  id: string;
  name: string;
  path: string;
  startYear: number;
  endYear: number;
}

export const CIVILIZATIONS: Civilization[] = [
  {
    id: "egypt",
    name: "Egypt",
    color: "#D4A017",
    startYear: -3000,
    endYear: -30,
    path: "M 520 270 L 540 260 L 555 265 L 550 285 L 535 290 L 520 285 Z",
  },
  {
    id: "mesopotamia",
    name: "Mesopotamia",
    color: "#C0392B",
    startYear: -3500,
    endYear: -539,
    path: "M 580 220 L 600 210 L 615 215 L 610 235 L 595 240 L 580 235 Z",
  },
  {
    id: "indus",
    name: "Indus",
    color: "#E67E22",
    startYear: -3300,
    endYear: -1300,
    path: "M 650 230 L 670 220 L 685 225 L 680 245 L 665 250 L 650 245 Z",
  },
  {
    id: "china",
    name: "China",
    color: "#E74C3C",
    startYear: -2070,
    endYear: 220,
    path: "M 720 180 L 750 170 L 770 180 L 765 210 L 740 220 L 720 210 Z",
  },
  {
    id: "greece",
    name: "Greece",
    color: "#3498DB",
    startYear: -800,
    endYear: -146,
    path: "M 540 210 L 555 205 L 560 215 L 555 225 L 545 225 L 540 220 Z",
  },
  {
    id: "rome",
    name: "Rome",
    color: "#9B59B6",
    startYear: -753,
    endYear: 476,
    path: "M 520 200 L 540 195 L 550 205 L 545 220 L 530 225 L 520 215 Z",
  },
  {
    id: "byzantine",
    name: "Byzantine",
    color: "#8E44AD",
    startYear: 330,
    endYear: 1453,
    path: "M 550 200 L 570 195 L 580 205 L 575 220 L 560 225 L 550 215 Z",
  },
  {
    id: "islamic",
    name: "Islamic Golden Age",
    color: "#27AE60",
    startYear: 750,
    endYear: 1258,
    path: "M 570 220 L 610 210 L 640 220 L 635 250 L 600 260 L 570 250 Z",
  },
  {
    id: "tang",
    name: "Tang Dynasty",
    color: "#E74C3C",
    startYear: 618,
    endYear: 907,
    path: "M 710 170 L 740 160 L 760 170 L 755 200 L 730 210 L 710 200 Z",
  },
  {
    id: "hre",
    name: "Holy Roman Empire",
    color: "#F39C12",
    startYear: 800,
    endYear: 1806,
    path: "M 510 180 L 530 175 L 540 185 L 535 200 L 520 205 L 510 195 Z",
  },
  {
    id: "ottoman",
    name: "Ottoman",
    color: "#C0392B",
    startYear: 1299,
    endYear: 1922,
    path: "M 550 200 L 580 195 L 590 210 L 585 230 L 565 235 L 550 225 Z",
  },
  {
    id: "spanish",
    name: "Spanish Empire",
    color: "#F1C40F",
    startYear: 1492,
    endYear: 1898,
    path: "M 490 210 L 510 205 L 520 215 L 515 225 L 500 230 L 490 220 Z",
  },
  {
    id: "british",
    name: "British Empire",
    color: "#3498DB",
    startYear: 1583,
    endYear: 1997,
    path: "M 490 180 L 505 175 L 510 185 L 505 195 L 495 195 L 490 190 Z",
  },
  {
    id: "mughal",
    name: "Mughal Empire",
    color: "#E67E22",
    startYear: 1526,
    endYear: 1857,
    path: "M 650 220 L 670 215 L 680 225 L 675 245 L 660 250 L 650 240 Z",
  },
  {
    id: "qing",
    name: "Qing Dynasty",
    color: "#E74C3C",
    startYear: 1644,
    endYear: 1912,
    path: "M 710 160 L 740 150 L 760 160 L 755 190 L 730 200 L 710 190 Z",
  },
];

export const TRADE_ROUTES: TradeRoute[] = [
  {
    id: "silk-road",
    name: "Silk Road",
    path: "M 740 190 Q 700 200 660 210 Q 620 220 580 225 Q 550 230 540 215",
    startYear: -130,
    endYear: 1453,
    color: "#F1C40F",
  },
  {
    id: "spice-route",
    name: "Spice Route",
    path: "M 670 240 Q 640 260 600 270 Q 560 280 540 260 Q 520 240 510 220",
    startYear: -300,
    endYear: 1800,
    color: "#E67E22",
  },
  {
    id: "trans-saharan",
    name: "Trans-Saharan",
    path: "M 500 280 Q 510 300 520 320 Q 530 340 540 360",
    startYear: -500,
    endYear: 1600,
    color: "#D4A017",
  },
  {
    id: "maritime",
    name: "Maritime Routes",
    path: "M 510 220 Q 480 250 460 290 Q 440 330 430 370 Q 420 410 440 440",
    startYear: 1400,
    endYear: 1800,
    color: "#3498DB",
  },
];

export const CITIES: MapCity[] = [
  {
    id: "memphis",
    name: "Memphis",
    x: 535,
    y: 275,
    startYear: -3100,
    endYear: -30,
    civilization: "egypt",
  },
  {
    id: "ur",
    name: "Ur",
    x: 595,
    y: 225,
    startYear: -3800,
    endYear: -500,
    civilization: "mesopotamia",
  },
  {
    id: "mohenjo",
    name: "Mohenjo-daro",
    x: 665,
    y: 235,
    startYear: -2500,
    endYear: -1700,
    civilization: "indus",
  },
  {
    id: "athens",
    name: "Athens",
    x: 550,
    y: 215,
    startYear: -508,
    endYear: 200,
    civilization: "greece",
  },
  {
    id: "rome-city",
    name: "Rome",
    x: 530,
    y: 210,
    startYear: -753,
    endYear: 476,
    civilization: "rome",
  },
  {
    id: "constantinople",
    name: "Constantinople",
    x: 560,
    y: 210,
    startYear: 330,
    endYear: 1453,
    civilization: "byzantine",
  },
  {
    id: "baghdad",
    name: "Baghdad",
    x: 600,
    y: 225,
    startYear: 762,
    endYear: 1258,
    civilization: "islamic",
  },
  {
    id: "xian",
    name: "Xi'an",
    x: 735,
    y: 185,
    startYear: -202,
    endYear: 904,
    civilization: "china",
  },
  {
    id: "london",
    name: "London",
    x: 495,
    y: 185,
    startYear: 43,
    endYear: 2000,
    civilization: "british",
  },
  {
    id: "madrid",
    name: "Madrid",
    x: 495,
    y: 215,
    startYear: 1561,
    endYear: 2000,
    civilization: "spanish",
  },
  {
    id: "delhi",
    name: "Delhi",
    x: 665,
    y: 230,
    startYear: -1000,
    endYear: 2000,
    civilization: "mughal",
  },
  {
    id: "beijing",
    name: "Beijing",
    x: 745,
    y: 170,
    startYear: 1403,
    endYear: 2000,
    civilization: "qing",
  },
  {
    id: "istanbul",
    name: "Istanbul",
    x: 560,
    y: 210,
    startYear: 1453,
    endYear: 2000,
    civilization: "ottoman",
  },
  {
    id: "cairo",
    name: "Cairo",
    x: 540,
    y: 265,
    startYear: 969,
    endYear: 2000,
    civilization: "egypt",
  },
];

export const BATTLES: Battle[] = [
  { id: "thermopylae", name: "Thermopylae", x: 548, y: 212, year: -480 },
  { id: "gaugamela", name: "Gaugamela", x: 600, y: 220, year: -331 },
  { id: "cannae", name: "Cannae", x: 532, y: 208, year: -216 },
  { id: "actium", name: "Actium", x: 545, y: 215, year: -31 },
  { id: "manzikert", name: "Manzikert", x: 575, y: 205, year: 1071 },
  { id: "hastings", name: "Hastings", x: 493, y: 183, year: 1066 },
  { id: "crusades", name: "Crusades", x: 555, y: 225, year: 1096 },
  { id: "hundred-years", name: "Hundred Years War", x: 500, y: 195, year: 1337 },
  { id: "lepanto", name: "Lepanto", x: 535, y: 212, year: 1571 },
  { id: "waterloo", name: "Waterloo", x: 505, y: 188, year: 1815 },
  { id: "somme", name: "Somme", x: 502, y: 186, year: 1916 },
  { id: "stalingrad", name: "Stalingrad", x: 590, y: 185, year: 1942 },
];

export const MIGRATIONS: Migration[] = [
  {
    id: "indo-european",
    name: "Indo-European",
    path: "M 590 200 Q 620 190 650 200 Q 680 210 700 220",
    startYear: -4000,
    endYear: -1000,
  },
  {
    id: "bantu",
    name: "Bantu Expansion",
    path: "M 530 320 Q 540 340 550 360 Q 560 380 570 400",
    startYear: -3000,
    endYear: 500,
  },
  {
    id: "polynesian",
    name: "Polynesian",
    path: "M 800 350 Q 830 360 860 370 Q 890 380 920 390",
    startYear: -1500,
    endYear: 1200,
  },
  {
    id: "viking",
    name: "Viking Expansion",
    path: "M 510 160 Q 500 170 490 180 Q 480 190 470 200",
    startYear: 793,
    endYear: 1066,
  },
  {
    id: "mongol",
    name: "Mongol Expansion",
    path: "M 700 170 Q 680 180 660 190 Q 640 200 620 210",
    startYear: 1206,
    endYear: 1368,
  },
];
