"use client";

import { useId, useRef, useState } from "react";

type CellType = "animal" | "plant";

interface Organelle {
  id: string;
  name: string;
  nameEn: string;
  color: string;
  function: string;
  details: string[];
}

const ORGANELLES: Organelle[] = [
  {
    id: "nucleus",
    name: "细胞核",
    nameEn: "Nucleus",
    color: "#5a9ad8",
    function: "DNA 存储，基因表达调控",
    details: [
      "含有细胞的遗传物质 DNA",
      "通过核膜与细胞质分离",
      "核仁参与核糖体 RNA 的合成和加工",
      "控制细胞的生长、代谢和繁殖",
    ],
  },
  {
    id: "mitochondria",
    name: "线粒体",
    nameEn: "Mitochondria",
    color: "#e06c75",
    function: "能量生产，ATP 合成",
    details: [
      "细胞的「动力工厂」",
      "通过有氧呼吸产生 ATP",
      "通常含有自身的 DNA",
      "内膜折叠形成嵴，增大反应面积",
    ],
  },
  {
    id: "er",
    name: "内质网",
    nameEn: "Endoplasmic Reticulum",
    color: "#c678dd",
    function: "蛋白质合成与运输",
    details: [
      "粗面内质网上附着核糖体",
      "滑面内质网参与脂质合成",
      "形成连续的膜网络系统",
      "新合成的蛋白质在此折叠和修饰",
    ],
  },
  {
    id: "golgi",
    name: "高尔基体",
    nameEn: "Golgi Apparatus",
    color: "#98c379",
    function: "蛋白质修饰与分选",
    details: [
      "对蛋白质进行糖基化修饰",
      "分选并包装蛋白质到不同目的地",
      "由一系列扁平膜囊堆叠而成",
      "参与细胞壁多糖的合成（植物细胞）",
    ],
  },
  {
    id: "lysosome",
    name: "溶酶体",
    nameEn: "Lysosome",
    color: "#d19a66",
    function: "细胞内消化",
    details: [
      "含有 50 多种水解酶",
      "分解细胞吞噬的物质",
      "清除衰老的细胞器（自噬）",
      "pH 值约为 4.5-5.0，维持酸性环境",
    ],
  },
  {
    id: "membrane",
    name: "细胞膜",
    nameEn: "Cell Membrane",
    color: "#7f8490",
    function: "选择性通透屏障",
    details: [
      "磷脂双分子层构成基本骨架",
      "控制物质进出细胞",
      "含有受体蛋白，接收信号",
      "流动镶嵌模型描述其结构",
    ],
  },
  {
    id: "ribosome",
    name: "核糖体",
    nameEn: "Ribosome",
    color: "#e5c07b",
    function: "蛋白质合成工厂",
    details: [
      "由 rRNA 和蛋白质组成",
      "读取 mRNA 密码子合成蛋白质",
      "合成蛋白质时可处于游离状态或附着在内质网上",
      "原核和真核细胞中都存在",
    ],
  },
  {
    id: "cytoplasm",
    name: "细胞质",
    nameEn: "Cytoplasm",
    color: "#56b6c2",
    function: "许多细胞内代谢反应的场所",
    details: [
      "由细胞质基质和细胞器组成",
      "含有水、无机盐和有机分子",
      "是许多代谢反应的场所",
      "为细胞器提供结构支撑",
    ],
  },
  {
    id: "cellwall",
    name: "细胞壁",
    nameEn: "Cell Wall",
    color: "#81b29a",
    function: "保护与结构支撑",
    details: [
      "植物细胞壁含纤维素，提供机械支撑",
      "位于细胞膜外侧",
      "维持细胞形态，防止过度吸水",
      "植物细胞壁的组成与真菌、细菌的细胞壁不同",
    ],
  },
  {
    id: "chloroplast",
    name: "叶绿体",
    nameEn: "Chloroplast",
    color: "#3d8b6e",
    function: "光合作用",
    details: [
      "含有叶绿素，吸收光能",
      "将 CO₂ 和 H₂O 转化为有机物",
      "类囊体堆叠形成基粒",
      "拥有自身的 DNA，源于内共生",
    ],
  },
  {
    id: "vacuole",
    name: "液泡",
    nameEn: "Central Vacuole",
    color: "#a88adf",
    function: "储存与维持膨压",
    details: [
      "成熟植物细胞的中央液泡可占很大一部分体积",
      "储存水分、离子和营养物质",
      "维持细胞的膨压和形态",
      "溶解型液泡可分解和回收细胞成分",
    ],
  },
];

const CELL_SIZES = {
  animal: { label: "10-30 μm", width: 420, height: 340 },
  plant: { label: "10-100 μm", width: 440, height: 360 },
};

interface OrganelleShape {
  id: string;
  d: string;
  labelX: number;
  labelY: number;
}

function getAnimalCellShapes(): OrganelleShape[] {
  return [
    {
      id: "cytoplasm",
      d: "M210,40 C340,40 400,120 400,170 C400,260 340,310 210,310 C80,310 20,260 20,170 C20,120 80,40 210,40 Z",
      labelX: 50,
      labelY: 30,
    },
    {
      id: "membrane",
      d: "M210,30 C350,30 415,115 415,170 C415,270 350,325 210,325 C70,325 5,270 5,170 C5,115 70,30 210,30 Z",
      labelX: 430,
      labelY: 170,
    },
    {
      id: "nucleus",
      d: "M210,120 C260,120 290,140 290,170 C290,200 260,220 210,220 C160,220 130,200 130,170 C130,140 160,120 210,120 Z",
      labelX: 210,
      labelY: 170,
    },
    {
      id: "mitochondria",
      d: "M80,100 C95,85 130,85 140,100 C150,115 145,135 125,140 C105,145 80,135 80,100 Z",
      labelX: 115,
      labelY: 117,
    },
    {
      id: "er",
      d: "M270,100 C280,90 320,85 340,95 L350,110 C330,115 290,110 275,115 L270,130 C290,135 330,130 345,140 L340,155 C320,150 280,155 270,160 Z",
      labelX: 330,
      labelY: 80,
    },
    {
      id: "golgi",
      d: "M100,200 C110,190 140,188 150,195 L155,202 C140,205 115,204 105,208 L108,215 C120,218 145,216 155,222 L150,228 C138,225 112,228 100,230 Z",
      labelX: 123,
      labelY: 243,
    },
    {
      id: "lysosome",
      d: "M310,220 C325,210 345,215 348,230 C350,245 340,255 325,255 C310,255 300,245 310,220 Z",
      labelX: 327,
      labelY: 239,
    },
    {
      id: "ribosome",
      d: "M170,240 C178,234 190,234 194,240 C198,246 194,254 184,254 C174,254 168,248 170,240 Z",
      labelX: 184,
      labelY: 268,
    },
  ];
}

function getPlantCellShapes(): OrganelleShape[] {
  return [
    {
      id: "cellwall",
      d: "M220,15 C370,15 430,90 430,180 C430,280 370,350 220,350 C70,350 10,280 10,180 C10,90 70,15 220,15 Z",
      labelX: 445,
      labelY: 180,
    },
    {
      id: "cytoplasm",
      d: "M220,35 C355,35 410,105 410,180 C410,265 355,330 220,330 C85,330 30,265 30,180 C30,105 85,35 220,35 Z",
      labelX: 50,
      labelY: 30,
    },
    {
      id: "membrane",
      d: "M220,30 C360,30 418,100 418,180 C418,270 360,340 220,340 C80,340 22,270 22,180 C22,100 80,30 220,30 Z",
      labelX: 50,
      labelY: 348,
    },
    {
      id: "vacuole",
      d: "M220,80 C320,80 370,130 370,180 C370,235 320,280 220,280 C120,280 70,235 70,180 C70,130 120,80 220,80 Z",
      labelX: 220,
      labelY: 180,
    },
    {
      id: "nucleus",
      d: "M100,140 C140,135 165,150 165,170 C165,190 140,200 100,195 C60,190 40,175 40,160 C40,145 60,140 100,140 Z",
      labelX: 100,
      labelY: 170,
    },
    {
      id: "chloroplast",
      d: "M310,80 C330,68 355,72 360,88 C365,104 350,115 330,112 C310,110 298,98 310,80 Z",
      labelX: 334,
      labelY: 95,
    },
    {
      id: "mitochondria",
      d: "M120,65 C132,55 155,55 162,65 C168,75 165,88 150,92 C135,96 115,88 120,65 Z",
      labelX: 142,
      labelY: 78,
    },
    {
      id: "er",
      d: "M300,140 C308,132 335,130 348,138 L352,150 C338,153 310,150 302,155 L305,165 C318,168 340,166 350,172 L345,182 C332,178 312,182 300,185 Z",
      labelX: 360,
      labelY: 155,
    },
    {
      id: "golgi",
      d: "M80,230 C90,220 115,218 125,224 L128,230 C115,233 95,232 86,236 L89,242 C100,245 120,243 128,248 L124,254 C112,251 92,254 80,256 Z",
      labelX: 105,
      labelY: 270,
    },
    {
      id: "ribosome",
      d: "M180,60 C186,54 196,54 200,60 C204,66 200,73 192,73 C184,73 178,67 180,60 Z",
      labelX: 193,
      labelY: 49,
    },
  ];
}

const CELLS = {
  animal: { name: "动物细胞", shapes: getAnimalCellShapes() },
  plant: { name: "植物细胞", shapes: getPlantCellShapes() },
} as const;
const CELL_TYPES = ["animal", "plant"] as const;
const ORGANELLE_BY_ID = new Map(ORGANELLES.map((organelle) => [organelle.id, organelle]));
const BOUNDARY_IDS = new Set(["cytoplasm", "membrane", "cellwall"]);
const CHOICE =
  "border-border-faint bg-bg-near text-fg-secondary hover:text-fg-primary focus-visible:outline-accent-green min-h-11 border focus-visible:outline-2 motion-safe:transition-colors";

export function CellExplorer({ initialType = "animal" }: { initialType?: CellType }) {
  const [cellType, setCellType] = useState<CellType>(initialType);
  const [selection, setSelection] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const buttons = useRef(new Map<string, HTMLButtonElement>());
  const detailsId = useId();
  const chartId = useId();
  const glowId = useId();
  const { name, shapes } = CELLS[cellType];
  const size = CELL_SIZES[cellType];
  const selected = selection ? ORGANELLE_BY_ID.get(selection) : undefined;

  function switchCell(type: CellType) {
    setCellType(type);
    setHovered(null);
    setSelection((id) => (CELLS[type].shapes.some((shape) => shape.id === id) ? id : null));
  }

  function select(id: string) {
    setSelection((previous) => (previous === id ? null : id));
  }

  return (
    <div className="min-w-0">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-fg-primary font-semibold">动植物细胞对照</h3>
          <p className="text-fg-muted mt-1 text-xs leading-relaxed">
            选择细胞器查看结构与功能。示意图中的位置和比例会随细胞类型而变化。
          </p>
        </div>
        <div role="group" aria-label="细胞类型" className="flex flex-wrap gap-2">
          {CELL_TYPES.map((type) => (
            <button
              key={type}
              type="button"
              aria-controls={chartId}
              aria-pressed={cellType === type}
              className={
                CHOICE +
                " aria-pressed:border-accent-green/60 aria-pressed:text-fg-primary px-3 text-sm"
              }
              onClick={() => switchCell(type)}
            >
              {CELLS[type].name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid min-w-0 gap-4">
        <div className="border-border-faint bg-bg-deep min-w-0 border p-3">
          <svg
            id={chartId}
            viewBox={`0 0 ${size.width} ${size.height}`}
            className="mx-auto h-auto w-full max-w-md"
            role="img"
            aria-label={name + "结构图"}
          >
            <defs>
              <filter id={glowId}>
                <feGaussianBlur stdDeviation="2" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {shapes.map(({ id, d }) => {
              const organelle = ORGANELLE_BY_ID.get(id)!;
              const highlighted = selection === id || hovered === id;
              const boundary = BOUNDARY_IDS.has(id);
              return (
                <path
                  key={id}
                  d={d}
                  fill={organelle.color}
                  fillOpacity={boundary ? 0.06 : highlighted ? 0.38 : 0.17}
                  stroke={organelle.color}
                  strokeWidth={highlighted ? 2.5 : 1.2}
                  strokeOpacity={highlighted ? 1 : 0.55}
                  pointerEvents={boundary && id !== "cytoplasm" ? "stroke" : undefined}
                  filter={highlighted ? `url(#${glowId})` : undefined}
                  className="cursor-pointer motion-safe:transition-colors"
                  onClick={() => select(id)}
                  onPointerEnter={() => setHovered(id)}
                  onPointerLeave={() => setHovered(null)}
                >
                  <title>{organelle.name}</title>
                </path>
              );
            })}

            {shapes
              .filter(({ id }) => !BOUNDARY_IDS.has(id))
              .map(({ id, labelX, labelY }) => (
                <text
                  key={id}
                  x={labelX}
                  y={labelY}
                  textAnchor="middle"
                  className="fill-fg-primary cursor-pointer"
                  fontSize="12"
                  onClick={() => select(id)}
                  onPointerEnter={() => setHovered(id)}
                  onPointerLeave={() => setHovered(null)}
                >
                  {ORGANELLE_BY_ID.get(id)!.name}
                </text>
              ))}
          </svg>
          <p className="text-fg-muted mt-2 text-center font-mono text-xs">
            常见直径约 {size.label}
          </p>
        </div>

        <div role="group" aria-label="选择细胞器" className="flex flex-wrap gap-2">
          {shapes.map(({ id }) => {
            const organelle = ORGANELLE_BY_ID.get(id)!;
            return (
              <button
                key={id}
                ref={(element) => {
                  if (element) buttons.current.set(id, element);
                  else buttons.current.delete(id);
                }}
                type="button"
                aria-controls={detailsId}
                aria-pressed={selection === id}
                className={
                  CHOICE +
                  " aria-pressed:border-accent-green/60 aria-pressed:text-fg-primary inline-flex items-center gap-1.5 px-2.5 text-xs"
                }
                onClick={() => select(id)}
                onFocus={() => setHovered(id)}
                onBlur={() => setHovered(null)}
              >
                <span
                  aria-hidden="true"
                  className="size-2 shrink-0 rounded-full"
                  style={{ backgroundColor: organelle.color }}
                />
                {organelle.name}
              </button>
            );
          })}
        </div>

        <section id={detailsId} aria-label="细胞器详情" className="border-border-faint border p-4">
          {selected ? (
            <>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h4 className="font-display text-fg-primary font-semibold">{selected.name}</h4>
                  <p className="text-fg-muted text-xs italic">{selected.nameEn}</p>
                </div>
                <button
                  type="button"
                  className={CHOICE + " px-3 text-xs"}
                  onClick={() => {
                    setSelection(null);
                    buttons.current.get(selected.id)?.focus();
                  }}
                >
                  关闭详情
                </button>
              </div>
              <p className="text-fg-primary mt-3 text-sm leading-relaxed">{selected.function}</p>
              <ul role="list" className="text-fg-secondary mt-2 list-disc space-y-1 pl-5 text-sm">
                {selected.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </>
          ) : (
            <p className="text-fg-muted text-sm">从图中或上方列表选择细胞器。</p>
          )}
        </section>
      </div>
    </div>
  );
}
