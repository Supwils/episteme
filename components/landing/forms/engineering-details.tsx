import type { ReactNode } from "react";

/** Arrowheads, drawn from their tips. */
export const DOWN = "l-4 -10h8z";
export const UP = "l-4 10h8z";

/** One detail per step. Numbers come from the article each step links to. */
const DETAILS: { label: string; drawing: ReactNode }[] = [
  {
    label: "杠杆：手离支点远五倍，用 200 牛顿的力就能抬起 1000 牛顿的重物，支点要托住两者之和。",
    drawing: (
      <>
        <path d="M30 54H290V60H30ZM73 60L62 80H84ZM56 80H90M30 90V118M73 90V118M290 66V118M30 112H290M30 8V44M290 26V44M73 112V84" />
        <path
          className="eng-solid"
          d={`M30 53${DOWN}M290 53${DOWN}M30 112l10 -3v6zM73 112l-10 -3v6zM73 112l10 -3v6zM290 112l-10 -3v6z`}
        />
        <text x="68" y="22">
          1000 N
        </text>
        <text x="262" y="22">
          200 N
        </text>
        <text x="122" y="86">
          1200 N
        </text>
        <text x="51" y="106">
          0.1 m
        </text>
        <text x="182" y="106">
          0.5 m
        </text>
      </>
    ),
  },
  {
    label: "低碳钢拉伸曲线示意：先按比例伸长，到屈服点后留下永久变形，继续拉伸直到断裂。",
    drawing: (
      <>
        <path d="M40 8V112H300M36 16L40 8L44 16M292 108L300 112L292 116" />
        <path
          className="eng-bold"
          d="M40 112L62 58L66 62H96C130 34 176 22 206 24S250 36 262 48M257 43L267 53M267 43L257 53"
        />
        <text x="24" y="18">
          力
        </text>
        <text x="278" y="104">
          伸长
        </text>
        <text x="86" y="50">
          屈服
        </text>
        <text x="292" y="40">
          断裂
        </text>
      </>
    ),
  },
  {
    label: "高楼像一根插在地里的梁：风越往上越大，弯矩越往下越大。",
    drawing: (
      <>
        <path className="eng-bold" d="M104 12H128V112H104Z" />
        <path d="M84 112H148M90 112l-7 7M106 112l-7 7M122 112l-7 7M138 112l-7 7M46 18H94M55 42H94M64 66H94M72 90H94M190 12V112H280L264 102L250 92L237 82L225 72L215 62L206 52L199 42L194 32L191 22L190 12" />
        <path
          className="eng-solid"
          d="M103 18l-10 -4v8zM103 42l-10 -4v8zM103 66l-10 -4v8zM103 90l-10 -4v8z"
        />
        <text x="28" y="24">
          风
        </text>
        <text x="244" y="66">
          弯矩
        </text>
      </>
    ),
  },
  {
    label: "恢复曲线：灾害使服务水平骤降，之后逐步恢复；斜线部分越小，韧性越好。",
    drawing: (
      <>
        <path d="M40 8V112H300M36 16L40 8L44 16M292 108L300 112L292 116M100 32H236" />
        <path d="M100 48L116 32M100 68L136 32M100 88L156 32M124 84L176 32M154 74L196 32M184 64L216 32" />
        <path className="eng-bold" d="M40 32H100V90L236 32H292" />
        <text x="70" y="24">
          灾害前
        </text>
        <text x="264" y="24">
          恢复
        </text>
        <text x="278" y="104">
          时间
        </text>
      </>
    ),
  },
  {
    label: "悉尼歌剧院：估价 700 万澳元，实际 1.02 亿澳元；计划 1963 年完工，实际 1973 年。",
    drawing: (
      <>
        <path className="eng-solid" d="M60 14h14v16h-14z" />
        <path className="eng-solid" d="M60 38h204v16h-204z" />
        <path d="M60 8V118M60 78H120V92H60M60 100H220V114H60" />
        <text x="30" y="28">
          估价
        </text>
        <text x="30" y="52">
          实际
        </text>
        <text x="104" y="28">
          700 万
        </text>
        <text x="292" y="52">
          1.02 亿
        </text>
        <text x="30" y="91">
          计划
        </text>
        <text x="30" y="113">
          实际
        </text>
        <text x="144" y="91">
          1963
        </text>
        <text x="246" y="113">
          1973
        </text>
      </>
    ),
  },
];

export function Details() {
  return (
    <div className="eng-details">
      {DETAILS.map(({ label, drawing }) => (
        <svg key={label} viewBox="0 0 330 124" role="img" aria-label={label}>
          {drawing}
        </svg>
      ))}
    </div>
  );
}

/** Small part drawings for the parts list, drawn by the usual shop conventions. */
export const PARTS: Record<string, string> = {
  // A pulley with its rope.
  foundations: "M14 24a18 18 0 1 0 36 0a18 18 0 1 0 -36 0M28 24h8M32 20v8M14 24V46M50 24V38M45 38h10v8h-10z",
  // The one-line symbol of an alternating-current generator.
  energy: "M16 24a16 16 0 1 0 32 0a16 16 0 1 0 -32 0M4 24H16M48 24H60M23 24C26 14 30 14 32 24S38 34 41 24",
  // An I-section, hatched where it is cut.
  materials: "M12 6H52V13H36V35H52V42H12V35H28V13H12ZM16 13l7 -7M28 13l7 -7M40 13l7 -7M28 24l8 -8M28 33l8 -8M16 42l7 -7M28 42l7 -7M40 42l7 -7",
  // A gear: tip circle and bore; its pitch circle is drawn dashed below.
  machines: "M12 24a20 20 0 1 0 40 0a20 20 0 1 0 -40 0M26 24a6 6 0 1 0 12 0a6 6 0 1 0 -12 0M8 24H56M32 0V48",
  civil: "M2 12H62M6 42A26 26 0 0 1 58 42M2 42H10M54 42H62M14 12V24M23 12V18M41 12V18M50 12V24",
  // A plate pulled at both ends, with a crack in the middle.
  frontiers: "M12 12H52V36H12ZM28 24H36M4 24H12M52 24H60M7 21L4 24L7 27M57 21L60 24L57 27",
  "grid-flow": "M10 6V22M54 6V22M32 28V44M10 14H54M10 18L32 34L54 18",
  "structure-lab": "M6 20H58M6 20l-4 7h8zM58 20l-4 7h8zM32 4V19M29 14L32 19L35 14M6 34L32 46L58 34Z",
  "materials-profile": "M8 4V44H60M16 44V10H22V44M30 44V24H36V44M44 44V32H50V44",
  // A wafer with its flat and the grid of dies.
  "chip-process": "M20 42A21 21 0 1 1 44 42ZM18 12H46M12 22H52M13 32H51M22 7V42M32 3V42M42 7V42",
}; // prettier-ignore
