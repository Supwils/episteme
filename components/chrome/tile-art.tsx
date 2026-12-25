import type { ReactNode } from "react";

/**
 * 页头面板里十个入口的小图，画的是读者点进去会见到的东西。画幅 160 × 104。
 * `a` 是着色的线，`f` 是着色的面，其余为墨线。
 */

/** Points on a circle, for spokes and rings. */
const ring = (cx: number, cy: number, r: number, count: number, turn = 0) =>
  Array.from({ length: count }, (_, i) => {
    const angle = ((i / count) * 360 + turn) * (Math.PI / 180);
    return [
      Number((cx + r * Math.cos(angle)).toFixed(1)),
      Number((cy + r * Math.sin(angle)).toFixed(1)),
    ] as const;
  });

const HEXAGON = ring(68, 52, 23, 6, 30);
const NODES = [
  [80, 50, 8],
  [44, 30, 5],
  [112, 26, 5],
  [122, 66, 6],
  [52, 78, 6],
  [88, 88, 3.5],
  [20, 52, 3.5],
  [142, 42, 3],
  [76, 14, 3],
  [24, 88, 3],
  [148, 90, 3.5],
] as const;
const TIES = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [0, 5],
  [1, 6],
  [1, 8],
  [2, 8],
  [2, 7],
  [3, 7],
  [3, 10],
  [4, 6],
  [4, 9],
  [4, 5],
] as const;

export const TILE_ART: Record<string, ReactNode> = {
  // 一排书，路线从第一本走到第五本。
  "/read": (
    <>
      <path d="M22 96V58H40V96M44 96V46H60V96M64 96V54H84V96M88 96V38H106V96M110 96V28H132V96M10 96H150" />
      <path d="M22 66H40M44 54H60M64 62H84M88 46H106M110 38H132" />
      <path className="a" d="M31 48C36 34 46 32 52 36S66 48 74 44 88 22 97 28 112 24 121 14" />
      <path
        className="f"
        d="M28 48a3 3 0 1 0 6 0a3 3 0 1 0-6 0M49 36a3 3 0 1 0 6 0a3 3 0 1 0-6 0M71 44a3 3 0 1 0 6 0a3 3 0 1 0-6 0M94 28a3 3 0 1 0 6 0a3 3 0 1 0-6 0M117 14a4 4 0 1 0 8 0a4 4 0 1 0-8 0"
      />
    </>
  ),
  // 章鱼：三颗心脏、蓝色的血，是最常被讲起的冷知识。
  "/curiosities": (
    <>
      <path
        className="f"
        d="M80 10C58 10 50 26 52 42C53 50 58 54 60 60C66 67 94 67 100 60C102 54 107 50 108 42C110 26 102 10 80 10Z"
      />
      <path d="M80 10C58 10 50 26 52 42C53 50 58 54 60 60M80 10C102 10 110 26 108 42C107 50 102 54 100 60" />
      <path d="M60 60C54 74 40 70 30 80S22 98 34 94M68 62C66 78 54 82 50 90S58 102 64 94M76 63C76 78 74 84 76 98M84 63C84 78 86 84 84 98M92 62C94 78 106 82 110 90S102 102 96 94M100 60C106 74 120 70 130 80S138 98 126 94" />
      <path d="M64 44a5 5 0 1 0 10 0a5 5 0 1 0-10 0M86 44a5 5 0 1 0 10 0a5 5 0 1 0-10 0M66 44H72M88 44H94" />
    </>
  ),
  // 一碗面。
  "/world-cuisine": (
    <>
      <path className="f" d="M30 50H130C130 74 114 90 98 92H62C46 90 30 74 30 50Z" />
      <path d="M24 50H136M30 50C30 74 46 90 62 92H98C114 90 130 74 130 50M64 92V98H96V92" />
      <path
        className="a"
        d="M42 50C46 38 56 38 60 50M56 50C60 34 74 34 78 50M74 50C78 38 90 38 94 50"
      />
      <path d="M92 50L142 12M100 50L150 20M52 28C46 22 58 16 52 8M72 24C66 18 78 12 72 4" />
    </>
  ),
  // 一叠牌里抽出来的一张。
  "/random": (
    <>
      <path d="M44 36L78 30 88 88 54 94ZM62 28H98V88H62Z" className="paper" />
      <path className="paper" d="M82 22L118 29 106 90 70 83Z" />
      <path className="f" d="M98 6L134 20 112 78 76 64Z" />
      <path d="M98 6L134 20 112 78 76 64ZM101 18L124 27M97 28L120 37M93 38L108 44" />
    </>
  ),
  "/knowledge-graph": (
    <>
      <path
        d={TIES.map(
          ([from, to]) => `M${NODES[from][0]} ${NODES[from][1]}L${NODES[to][0]} ${NODES[to][1]}`
        ).join("")}
      />
      {NODES.map(([cx, cy, r], index) => (
        <circle key={cx} cx={cx} cy={cy} r={r} className={index % 3 ? "paper" : "f solid"} />
      ))}
    </>
  ),
  // 等高线从平面图升成一座山。
  "/knowledge-summit": (
    <>
      <path className="f" d="M60 64L86 14 104 44 112 36C117 47 123 55.5 129.7 63.5Z" />
      <path d="M10 88C30 70 44 72 60 64L86 14 104 44 112 36C122 58 136 70 152 88" />
      <path d="M22 96C50 82 110 82 140 96M40 86C58 74 104 74 124 86M58 72C70 64 100 64 114 72M70 56C78 50 92 50 100 56M78 40C83 36 90 36 94 40" />
      <path className="a" d="M86 14V4L97 8 86 11" />
    </>
  ),
  // 单摆：拉开的角度可以改，看它怎样摆。
  "/labs": (
    <>
      <path d="M44 8H116M50 8L44 2M64 8L58 2M78 8L72 2M92 8L86 2M106 8L100 2" />
      <path d="M80 8L42 73M80 8V83M80 8L118 73" className="dash" />
      <path className="a" d="M42 73A75 75 0 0 0 118 73M108 74l10-1 1 10" />
      <path d="M80 8L42 73" />
      <circle className="f solid" cx="42" cy="73" r="8" />
      <circle className="paper" cx="118" cy="73" r="8" />
      <path d="M52 98H108M66 94V102" />
    </>
  ),
  // 一张图和一只放大镜。
  "/visual-reading": (
    <>
      <path d="M20 12H112V84H20ZM28 20H104V68H28ZM28 76H70" />
      <path className="f" d="M28 68V54L48 36 66 54 78 44 104 64V68Z" />
      <path d="M28 54L48 36 66 54 78 44 104 64M88 26a5 5 0 1 0 .1 0" />
      <circle cx="110" cy="62" r="22" className="paper" />
      <path className="a" d="M94 58L104 50 118 66 126 60M125 78L144 98" />
    </>
  ),
  // 苯环，六个碳六个氢。
  "/molecules": (
    <>
      <path
        d={`${HEXAGON.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join("")}Z${ring(
          68,
          52,
          42,
          6,
          30
        )
          .map(([x, y], i) => `M${HEXAGON[i]![0]} ${HEXAGON[i]![1]}L${x} ${y}`)
          .join("")}`}
        transform="translate(12 0)"
      />
      <circle cx="80" cy="52" r="13" className="a" />
      {HEXAGON.map(([x, y]) => (
        <circle key={`${x},${y}`} cx={x + 12} cy={y} r="6.5" className="f solid" />
      ))}
      {ring(80, 52, 42, 6, 30).map(([x, y]) => (
        <circle key={`${x},${y}`} cx={x} cy={y} r="4" className="paper" />
      ))}
    </>
  ),
  // 并排的年代条，下面一把尺。
  "/human-history/timeline": (
    <>
      <path className="f" d="M14 14H62V24H14ZM48 32H104V42H48ZM30 50H78V60H30ZM92 50H140V60H92Z" />
      <path d="M14 14H62V24H14ZM48 32H104V42H48ZM30 50H78V60H30ZM92 50H140V60H92ZM86 14H122V24H86Z" />
      <path d="M8 84H152M8 78V90M26 81V87M44 81V87M62 78V90M80 81V87M98 81V87M116 78V90M134 81V87M152 78V90" />
      <path className="a" d="M98 6V94" />
    </>
  ),
};
