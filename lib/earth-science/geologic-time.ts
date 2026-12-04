export const GEOLOGIC_CHART_VERSION = "2026/06";
export const GEOLOGIC_CHART_URL = "https://stratigraphy.org/ICSchart/ChronostratChart2026-06.pdf";

type Boundary = { ma: number; uncertaintyMa?: number; approximate?: true };
export type GeologicUnit = {
  id: string;
  label: string;
  english: string;
  older: Boundary;
  younger: Boundary;
  color: string;
  note?: string;
  children?: readonly GeologicUnit[];
};

type Draft = Omit<GeologicUnit, "younger">;

const present = { ma: 0 };
const chartStart = { ma: 4567 };
const archeanStart = { ma: 4031, uncertaintyMa: 3 };
const proterozoicStart = { ma: 2500 };
const cambrianStart = { ma: 538.8, uncertaintyMa: 0.6 };
const triassicStart = { ma: 251.902, uncertaintyMa: 0.024 };
const cenozoicStart = { ma: 66 };
const quaternaryStart = { ma: 2.58 };

const COLORS = {
  hadean: "#c8958d",
  archean: "#d1a467",
  proterozoic: "#8aadd6",
  phanerozoic: "#82b798",
  paleozoic: "#70b3a4",
  mesozoic: "#a1ba7f",
  cenozoic: "#d9b576",
} as const;

function divide(drafts: readonly Draft[], final: Boundary): GeologicUnit[] {
  return drafts.map((draft, index) => ({ ...draft, younger: drafts[index + 1]?.older ?? final }));
}

function unit(
  id: string,
  label: string,
  english: string,
  older: Boundary,
  color: string,
  note?: string,
  children?: readonly GeologicUnit[]
): Draft {
  return { id, label, english, older, color, note, children };
}

const quaternaryEpochs = divide(
  [
    unit(
      "pleistocene",
      "更新世",
      "Pleistocene",
      quaternaryStart,
      COLORS.cenozoic,
      "冰量与气候在冰期、间冰期之间反复变化。"
    ),
    unit(
      "holocene",
      "全新世",
      "Holocene",
      { ma: 0.0117 },
      "#edd094",
      "全新世的底界采用格陵兰冰芯记录中的变化，年代约距今 11,700 年。"
    ),
  ],
  present
);

const paleozoicPeriods = divide(
  [
    unit(
      "cambrian",
      "寒武纪",
      "Cambrian",
      cambrianStart,
      COLORS.paleozoic,
      "加拿大纽芬兰福琼角的标准剖面定义寒武纪底界。动物多样化跨越多个阶段。"
    ),
    unit(
      "ordovician",
      "奥陶纪",
      "Ordovician",
      { ma: 486.85, uncertaintyMa: 1.5 },
      "#88c0ad",
      "海生类群持续多样化，末期发生一轮大灭绝。"
    ),
    unit("silurian", "志留纪", "Silurian", { ma: 443.1, uncertaintyMa: 1 }, COLORS.paleozoic),
    unit(
      "devonian",
      "泥盆纪",
      "Devonian",
      { ma: 419.62, uncertaintyMa: 1.36 },
      "#88c0ad",
      "鱼类显著多样化，出现早期四足动物演化的化石证据。"
    ),
    unit(
      "carboniferous",
      "石炭纪",
      "Carboniferous",
      { ma: 358.86, uncertaintyMa: 0.19 },
      COLORS.paleozoic
    ),
    unit(
      "permian",
      "二叠纪",
      "Permian",
      { ma: 298.9, uncertaintyMa: 0.15 },
      "#88c0ad",
      "二叠纪末的大灭绝在多个海陆记录中留下信号。"
    ),
  ],
  triassicStart
);

const mesozoicPeriods = divide(
  [
    unit(
      "triassic",
      "三叠纪",
      "Triassic",
      triassicStart,
      COLORS.mesozoic,
      "三叠纪经历二叠纪末大灭绝之后的恢复，早期恐龙和哺乳形类也在此时出现。"
    ),
    unit("jurassic", "侏罗纪", "Jurassic", { ma: 201.4, uncertaintyMa: 0.2 }, "#bfd097"),
    unit(
      "cretaceous",
      "白垩纪",
      "Cretaceous",
      { ma: 143.1, uncertaintyMa: 0.6, approximate: true },
      COLORS.mesozoic,
      "白垩纪底界的数字年龄仍在修订，白垩纪末界与小行星撞击及非鸟恐龙灭绝相联系。"
    ),
  ],
  cenozoicStart
);

const cenozoicPeriods = divide(
  [
    unit("paleogene", "古近纪", "Paleogene", cenozoicStart, COLORS.cenozoic),
    unit("neogene", "新近纪", "Neogene", { ma: 23.03 }, "#edd094"),
    unit(
      "quaternary",
      "第四纪",
      "Quaternary",
      quaternaryStart,
      COLORS.cenozoic,
      "继续展开第四纪，可以比较更新世和全新世的时长。",
      quaternaryEpochs
    ),
  ],
  present
);

const phanerozoicEras = divide(
  [
    unit(
      "paleozoic",
      "古生代",
      "Paleozoic",
      cambrianStart,
      COLORS.paleozoic,
      undefined,
      paleozoicPeriods
    ),
    unit(
      "mesozoic",
      "中生代",
      "Mesozoic",
      triassicStart,
      COLORS.mesozoic,
      undefined,
      mesozoicPeriods
    ),
    unit(
      "cenozoic",
      "新生代",
      "Cenozoic",
      cenozoicStart,
      COLORS.cenozoic,
      undefined,
      cenozoicPeriods
    ),
  ],
  present
);

const archeanEras = divide(
  [
    unit("eoarchean", "始太古代", "Eoarchean", archeanStart, "#bc905f"),
    unit("paleoarchean", "古太古代", "Paleoarchean", { ma: 3600 }, "#d1a467"),
    unit("mesoarchean", "中太古代", "Mesoarchean", { ma: 3200 }, "#bc905f"),
    unit("neoarchean", "新太古代", "Neoarchean", { ma: 2800 }, "#d1a467"),
  ],
  proterozoicStart
);

const mesoproterozoicStart = { ma: 1600 };
const neoproterozoicStart = { ma: 1000 };
const paleoproterozoicPeriods = divide(
  [
    unit("siderian", "成铁纪", "Siderian", proterozoicStart, "#8aadd6"),
    unit("rhyacian", "层侵纪", "Rhyacian", { ma: 2300 }, "#a4bde0"),
    unit("orosirian", "造山纪", "Orosirian", { ma: 2050 }, "#8aadd6"),
    unit("statherian", "固结纪", "Statherian", { ma: 1800 }, "#a4bde0"),
  ],
  mesoproterozoicStart
);
const mesoproterozoicPeriods = divide(
  [
    unit("calymmian", "盖层纪", "Calymmian", mesoproterozoicStart, "#8aadd6"),
    unit("ectasian", "延展纪", "Ectasian", { ma: 1400 }, "#a4bde0"),
    unit("stenian", "狭带纪", "Stenian", { ma: 1200 }, "#8aadd6"),
  ],
  neoproterozoicStart
);
const neoproterozoicPeriods = divide(
  [
    unit("tonian", "拉伸纪", "Tonian", neoproterozoicStart, "#8aadd6"),
    unit(
      "cryogenian",
      "成冰纪",
      "Cryogenian",
      { ma: 720, approximate: true },
      "#a4bde0",
      "广泛发育的冰川沉积是研究全球性冰期的线索之一。"
    ),
    unit(
      "ediacaran",
      "埃迪卡拉纪",
      "Ediacaran",
      { ma: 635, approximate: true },
      "#8aadd6",
      "这个时期留下埃迪卡拉生物群及其古生态环境的记录。"
    ),
  ],
  cambrianStart
);
const proterozoicEras = divide(
  [
    unit(
      "paleoproterozoic",
      "古元古代",
      "Paleoproterozoic",
      proterozoicStart,
      "#8aadd6",
      undefined,
      paleoproterozoicPeriods
    ),
    unit(
      "mesoproterozoic",
      "中元古代",
      "Mesoproterozoic",
      mesoproterozoicStart,
      "#a4bde0",
      undefined,
      mesoproterozoicPeriods
    ),
    unit(
      "neoproterozoic",
      "新元古代",
      "Neoproterozoic",
      neoproterozoicStart,
      "#8aadd6",
      undefined,
      neoproterozoicPeriods
    ),
  ],
  cambrianStart
);

export const GEOLOGIC_EONS = divide(
  [
    unit(
      "hadean",
      "冥古宙",
      "Hadean",
      chartStart,
      COLORS.hadean,
      "年代表以陨石中的早期太阳系物质作为起点。地球早期留下的岩石与矿物记录稀少。"
    ),
    unit(
      "archean",
      "太古宙",
      "Archean",
      archeanStart,
      COLORS.archean,
      "太古宙底界的数字年龄以加拿大阿卡斯塔片麻岩中锆石的年代为依据。",
      archeanEras
    ),
    unit(
      "proterozoic",
      "元古宙",
      "Proterozoic",
      proterozoicStart,
      COLORS.proterozoic,
      "大氧化事件、真核生物多样化、晚期大型冰期留下了不同的地质记录。",
      proterozoicEras
    ),
    unit(
      "phanerozoic",
      "显生宙",
      "Phanerozoic",
      cambrianStart,
      COLORS.phanerozoic,
      "从寒武纪到今天。展开下一级可以比较古生代、中生代与新生代。",
      phanerozoicEras
    ),
  ],
  present
);

export const CHART_SPAN_MA = chartStart.ma - present.ma;

export function geologicDuration(unit: GeologicUnit): number {
  return unit.older.ma - unit.younger.ma;
}

export function formatGeologicBoundary(boundary: Boundary): string {
  const { ma, uncertaintyMa, approximate } = boundary;
  if (ma === 0) return "至今";
  if (ma < 0.1) return `距今 ${Math.round(ma * 1e6).toLocaleString("en-US")} 年`;
  return `${approximate ? "约 " : ""}${ma.toLocaleString("en-US", { maximumFractionDigits: 4 })}${uncertaintyMa === undefined ? "" : ` ± ${uncertaintyMa}`} Ma`;
}
