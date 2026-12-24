import type { LandingForm } from "./types";

/**
 * 化学的两件公用工具：元素周期表回答「由什么组成」，配平的方程式回答「怎样变成别的东西」。
 * 首屏是整张周期表，主线是一杯水的电解，板块各占表里真实的一格。
 */

/** Periods 1–7, then the lanthanoids and actinoids; "." is an empty place, "-" the f-block gap. */
const TABLE = `H . . . . . . . . . . . . . . . . He
Li Be . . . . . . . . . . B C N O F Ne
Na Mg . . . . . . . . . . Al Si P S Cl Ar
K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr
Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe
Cs Ba - Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn
Fr Ra - Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og
. . La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu .
. . Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr .`
  .split("\n")
  .map((row) => row.split(" "));

const CELL = 36;
/** The f-block sits half a cell below the main table. */
const rowY = (row: number) => (row + (row > 6 ? 0.4 : 0)) * CELL;

const PLACES = new Map(
  TABLE.flatMap((row, y) =>
    row.flatMap((symbol, x) =>
      symbol === "." || symbol === "-" ? [] : [[symbol, { x: x * CELL, y: rowY(y) }] as const]
    )
  )
);

type Element = { symbol: string; number: number; weight: string; name: string; why: string };

/** Abridged standard atomic weights (IUPAC/CIAAW); mendelevium has none, so its mass number is bracketed. */
const SECTION_ELEMENTS: Record<string, Element> = {
  figures: { symbol: "Md", number: 101, weight: "[258]", name: "钔", why: "以门捷列夫命名" },
  concepts: { symbol: "H", number: 1, weight: "1.008", name: "氢", why: "结构最简单的原子" },
  methods: { symbol: "Cs", number: 55, weight: "132.91", name: "铯", why: "靠光谱里的蓝线发现" },
  substances: { symbol: "C", number: 6, weight: "12.011", name: "碳", why: "石墨和金刚石都是它" },
  reactions: { symbol: "O", number: 8, weight: "15.999", name: "氧", why: "多数燃烧都要用到它" },
  milestones: { symbol: "N", number: 7, weight: "14.007", name: "氮", why: "合成氨从空气里取它" },
};

const WATER = new Set(["H", "O"]);
const USED = new Set(Object.values(SECTION_ELEMENTS).map(({ symbol }) => symbol));

const boxes = (symbols: Iterable<string>) =>
  [...symbols]
    .map((symbol) => `M${PLACES.get(symbol)?.x} ${PLACES.get(symbol)?.y}h36v36h-36Z`)
    .join("");

function PeriodicTable() {
  return (
    <figure className="ch-table">
      <svg
        viewBox="-1 -1 650 341"
        role="img"
        aria-label="元素周期表，标出 118 种元素的符号，氢和氧着色最重。"
      >
        <defs>
          {/* 板块格子里的小表复用同一个轮廓 */}
          <path id="ch-outline" d="M0 0H36V36H72V108H432V36H612V0H648V252H0ZM72 266H612V338H72Z" />
        </defs>
        <path d={boxes([...USED].filter((symbol) => !WATER.has(symbol)))} className="ch-tint" />
        <path d={boxes(WATER)} className="ch-water" />
        <path d={boxes(PLACES.keys())} className="ch-grid" />
        <path d="M72 180h36v72h-36Z" className="ch-gap" />
        {TABLE.map((row, y) => (
          <text key={row.join()} y={rowY(y) + 23} textAnchor="middle">
            {row.map((symbol, x) =>
              PLACES.has(symbol) ? (
                <tspan key={symbol} x={x * CELL + 18}>
                  {symbol}
                </tspan>
              ) : null
            )}
          </text>
        ))}
      </svg>
      <figcaption>
        已知的 118 种元素都在这里。着色最重的两格是氢和氧，合起来就是水，学习主线从水开始。
      </figcaption>
    </figure>
  );
}

const H2O = (
  <>
    H<sub>2</sub>O
  </>
);
const OH = (
  <>
    OH<sup>−</sup>
  </>
);
const ELECTRON = (
  <>
    e<sup>−</sup>
  </>
);

const CELL_LABEL =
  "电解水的装置。两支倒扣的管子立在碱性水溶液里，各罩住一根电极。接电源负极的是阴极，管里收集氢气；接正极的是阳极，管里收集氧气。氢气的体积是氧气的两倍。";

function ElectrolysisCell() {
  return (
    <svg viewBox="0 0 340 262" role="img" aria-label={CELL_LABEL}>
      <path d="M40 124V216H300V124ZM88 112H132V124H88ZM208 72H252V124H208Z" className="ch-liquid" />
      <path d="M40 96V216H300V96M88 176V32H132V176M208 176V32H252V176" className="ch-glass" />
      <path d="M88 112H132M208 72H252" className="ch-line" />
      <path d="M110 150V216M230 150V216" className="ch-rod" />
      <path d="M110 216V246H164M230 216V246H176" className="ch-glass" />
      <path d="M164 239V253M176 232V260" className="ch-line" />
      <g className="ch-line">
        <circle cx="101" cy="140" r="3" />
        <circle cx="119" cy="132" r="3" />
        <circle cx="102" cy="122" r="3" />
        <circle cx="120" cy="156" r="3" />
        <circle cx="221" cy="138" r="3" />
        <circle cx="239" cy="112" r="3" />
      </g>
      <path d="M140 196H200m-7-5l7 5-7 5" className="ch-line" />
      <g textAnchor="middle">
        <text x="110" y="78">
          H₂
        </text>
        <text x="230" y="58">
          O₂
        </text>
        <text x="170" y="186">
          OH⁻
        </text>
        <text x="64" y="160">
          阴极
        </text>
        <text x="276" y="160">
          阳极
        </text>
        <text x="152" y="240">
          −
        </text>
        <text x="190" y="240">
          +
        </text>
      </g>
    </svg>
  );
}

function WaterSplitting() {
  return (
    <figure className="ch-reaction">
      <ElectrolysisCell />
      <div>
        <dl>
          <dt>阴极得电子</dt>
          <dd>
            2{H2O} + 2{ELECTRON} → H<sub>2</sub> + 2{OH} <small>乘以 2</small>
          </dd>
          <dt>阳极失电子</dt>
          <dd>
            4{OH} → O<sub>2</sub> + 2{H2O} + 4{ELECTRON}
          </dd>
          <dt>两式相加</dt>
          <dd className="ch-sum">
            2{H2O} → 2H<sub>2</sub> + O<sub>2</sub>
          </dd>
        </dl>
        <figcaption>
          碱性溶液里的电解水。相加时电子和 {OH} 正好抵消，箭头两边都是 4 个氢原子、2 个氧原子。
        </figcaption>
      </div>
    </figure>
  );
}

export const chemistryForm: LandingForm = {
  hero: <PeriodicTable />,
  spine: <WaterSplitting />,
  sectionMark: (section) => {
    const element = SECTION_ELEMENTS[section.href.split("/").pop() ?? ""];
    // 平衡实验室用的就是这个可逆反应
    if (!element) return <b>A ⇌ B</b>;
    const place = PLACES.get(element.symbol);
    return (
      <>
        <span>
          {element.number}
          <span>{element.weight}</span>
        </span>
        <b>{element.symbol}</b>
        <svg viewBox="-6 -6 660 350">
          <use href="#ch-outline" className="ch-outline" />
          <rect x={place?.x} y={place?.y} width="40" height="40" className="ch-spot" />
        </svg>
        <span className="ch-name">
          {element.name}，{element.why}
        </span>
      </>
    );
  },
};
