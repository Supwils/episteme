import type { ReactNode } from "react";
import type { LandingForm } from "./types";

/**
 * Pythagoras by rearrangement, drawn for legs a = 3 and b = 5 on a unit grid.
 * Both large squares have side a + b. Triangles 1–4 keep their numbers and
 * their orientation, so the reader can check that each one only slides.
 */
const UNIT = 40;
const at = (points: [number, number][], dx: number) =>
  points.map(([x, y]) => `${(x + dx) * UNIT},${(y + 1) * UNIT}`).join(" ");

type Piece = { points: [number, number][]; label: [number, number] };
const TILTED: Piece[] = [
  { points: [[0, 0], [5, 0], [0, 3]], label: [1.55, 1.1] },
  { points: [[8, 0], [8, 5], [5, 0]], label: [7.05, 1.75] },
  { points: [[8, 8], [3, 8], [8, 5]], label: [6.45, 7.2] },
  { points: [[0, 8], [0, 3], [3, 8]], label: [0.95, 6.5] },
]; // prettier-ignore
const PACKED: Piece[] = [
  { points: [[3, 0], [8, 0], [3, 3]], label: [4.55, 1.1] },
  { points: [[3, 3], [3, 8], [0, 3]], label: [2.05, 4.75] },
  { points: [[8, 3], [3, 3], [8, 0]], label: [6.45, 2.2] },
  { points: [[0, 8], [0, 3], [3, 8]], label: [0.95, 6.5] },
]; // prettier-ignore

function Pieces({ pieces, dx }: { pieces: Piece[]; dx: number }) {
  return pieces.map((piece, index) => (
    <g key={index}>
      <polygon points={at(piece.points, dx)} />
      <text x={(piece.label[0] + dx) * UNIT} y={(piece.label[1] + 1) * UNIT + 6} fontSize="20">
        {index + 1}
      </text>
    </g>
  ));
}

const STEPS: [string, string][] = [
  ["两个大正方形一样大。", "边长都是 a + b。"],
  ["各去掉四块三角形，剩下的面积相等。", "四块三角形只滑动了位置，大小没有变。"],
  [
    "左边剩下的是边长为 c 的正方形。",
    "四条边都是斜边；三角形的两个锐角合起来是直角，所以它的每个角也是直角。",
  ],
  ["右边剩下边长为 a、b 的两个正方形。", "看图中的边长。"],
  ["所以 a² + b² = c²。", "a、b 取多长，前面每一步都照样成立。证毕。"],
];

function Proof() {
  return (
    <figure className="math-proof">
      <svg
        viewBox="0 0 720 400"
        role="img"
        aria-label="勾股定理的拼图证明。两个边长为 a 加 b 的大正方形里各放四块同样的直角三角形：左图中间空出边长为 c 的斜放正方形，右图空出边长为 a 和边长为 b 的两个正方形。"
      >
        <defs>
          <pattern id="math-grid" width={UNIT} height={UNIT} patternUnits="userSpaceOnUse">
            <path className="math-grid" d="M0 0H40M0 0V40" />
          </pattern>
        </defs>
        <rect width="720" height="400" fill="url(#math-grid)" />
        <Pieces pieces={TILTED} dx={0.5} />
        <Pieces pieces={PACKED} dx={9.5} />
        <rect className="math-outline" x="20" y="40" width="320" height="320" />
        <rect className="math-outline" x="380" y="40" width="320" height="320" />
        <g className="math-letters">
          <text x="180" y="212">
            c²
          </text>
          <text x="440" y="112">
            a²
          </text>
          <text x="600" y="272">
            b²
          </text>
          <g fontSize="22">
            <text x="120" y="30">
              b
            </text>
            <text x="280" y="30">
              a
            </text>
            <text x="440" y="30">
              a
            </text>
            <text x="600" y="30">
              b
            </text>
            <text x="10" y="106">
              a
            </text>
            <text x="10" y="266">
              b
            </text>
            <text x="710" y="106">
              a
            </text>
            <text x="710" y="266">
              b
            </text>
            <text x="134" y="122">
              c
            </text>
          </g>
        </g>
      </svg>
      <ol>
        {STEPS.map(([statement, reason]) => (
          <li key={statement}>
            <span>{statement}</span>
            <span>{reason}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

const PRIMES = [2, 3, 5, 7, 11, 13, 17, 19];
/** Imaginary parts of the first five non-trivial zeros of ζ(s), to one decimal. */
const ZEROS = [14.1, 21, 25, 30.4, 32.9];
/** Halving [1, 2] around √2; every pair satisfies low² < 2 < high². */
const BRACKETS = [
  [1, 2],
  [1, 1.5],
  [1.25, 1.5],
  [1.375, 1.5],
  [1.375, 1.4375],
];
const onUnit = (value: number) => 25 + 180 * (value - 1);

/** One panel per step, 230 wide, so each stands over its own column of the list. */
function NumberLines() {
  return (
    <svg
      className="math-lines"
      viewBox="0 0 1150 220"
      role="img"
      aria-label="同一条数轴用在五步里：量出负一到二的距离是三；标出二十以内的素数；添上第二个方向，乘两次 i 就从一转到负一；用一次次对半的区间夹住根号二；黎曼函数前五个非平凡零点都落在实部为二分之一的竖线上。"
    >
      <g>
        <path d="M10 150H220M212 145L220 150L212 155" />
        {[-3, -2, -1, 0, 1, 2, 3].map((n) => (
          <g key={n}>
            <path d={`M${115 + n * 30} 145V155`} />
            <text x={115 + n * 30} y="178">
              {n < 0 ? `−${-n}` : n}
            </text>
          </g>
        ))}
        <path className="math-strong" d="M85 118V130M85 124H175M175 118V130" />
        <text x="130" y="110">
          距离 3
        </text>
      </g>
      <g transform="translate(230)">
        <path d="M10 150H222M214 145L222 150L214 155" />
        {Array.from({ length: 21 }, (_, n) => (
          <path key={n} d={`M${15 + n * 10} 147V153`} />
        ))}
        {PRIMES.map((p) => (
          <g key={p}>
            <circle cx={15 + p * 10} cy="150" r="4" />
            <text x={15 + p * 10} y={p === 3 || p === 13 || p === 19 ? 132 : 178}>
              {p}
            </text>
          </g>
        ))}
        <text x="115" y="92">
          20 以内的素数
        </text>
      </g>
      <g transform="translate(460)">
        <path d="M15 150H217M209 145L217 150L209 155M115 172V50M110 58L115 50L120 58" />
        <path className="math-strong" d="M185 150A70 70 0 0 0 45 150" strokeDasharray="5 4" />
        <path className="math-strong" d="M122 86L115 80L122 74M52 137L45 150L38 137" />
        <circle cx="185" cy="150" r="4" />
        <circle cx="115" cy="80" r="4" />
        <circle cx="45" cy="150" r="4" />
        <text x="185" y="178">
          1
        </text>
        <text x="45" y="178">
          −1
        </text>
        <text x="129" y="72">
          i
        </text>
        <text x="182" y="92">
          ×i
        </text>
        <text x="46" y="92">
          ×i
        </text>
      </g>
      <g transform="translate(690)">
        <path d="M10 150H220M212 145L220 150L212 155M25 145V155M205 145V155" />
        {BRACKETS.map(([low = 1, high = 2], index) => (
          <path
            key={index}
            className="math-strong"
            d={`M${onUnit(low)} ${62 + index * 17}H${onUnit(high)}m0 -4v8M${onUnit(low)} ${58 + index * 17}v8`}
          />
        ))}
        <path d={`M${onUnit(Math.SQRT2)} 50V155`} strokeDasharray="3 4" />
        <text x="25" y="178">
          1
        </text>
        <text x="205" y="178">
          2
        </text>
        <text x={onUnit(Math.SQRT2)} y="178">
          √2
        </text>
      </g>
      <g transform="translate(920)">
        <path d="M30 172H200M65 167V177M165 167V177" />
        <path className="math-strong" d="M115 177V25" />
        <text x="65" y="197">
          0
        </text>
        <text x="115" y="197">
          ½
        </text>
        <text x="165" y="197">
          1
        </text>
        {ZEROS.map((zero, index) => (
          <g key={zero}>
            <circle cx="115" cy={172 - zero * 4} r="4" />
            {index < 3 ? (
              <text x={index === 1 ? 88 : 144} y={178 - zero * 4}>
                {zero.toFixed(1)}
              </text>
            ) : null}
          </g>
        ))}
      </g>
    </svg>
  );
}

/** A margin figure for each section, in the manner of a geometry textbook. */
const MARKS: Record<string, ReactNode> = {
  // Euclid I.1: an equilateral triangle from two circles.
  mathematicians: <path d="M2 40a20 20 0 1 0 40 0a20 20 0 1 0 -40 0M22 40a20 20 0 1 0 40 0a20 20 0 1 0 -40 0M22 40H42L32 22.7Z" />,
  // Thales: an angle in a semicircle is right.
  theorems: <path d="M6 48A26 26 0 0 1 58 48ZM6 48L45 25.5L58 48M39.8 28.5L42.8 33.7L48 30.7" />,
  concepts: <path d="M4 32a18 18 0 1 0 36 0a18 18 0 1 0 -36 0M24 32a18 18 0 1 0 36 0a18 18 0 1 0 -36 0" />,
  // Zeno: half, then half of what is left, and so on.
  paradoxes: <path d="M4 44H60M4 38V50M60 38V50M4 44A14 14 0 0 1 32 44A7 7 0 0 1 46 44A3.5 3.5 0 0 1 53 44A1.75 1.75 0 0 1 56.5 44" />,
  // A line crossing two others: the figure of the fifth postulate.
  dialogues: <path d="M4 20L60 26M4 50L60 42M22 6L42 60" />,
  // Each square joins the midpoints of the one outside it.
  "knowledge-base": <path d="M6 6H58V58H6ZM32 6L58 32L32 58L6 32ZM19 19H45V45H19ZM32 19L45 32L32 45L19 32Z" />,
  distributions: <path d="M2 54H62M4 51.2L8 49.8L12 46.6L16 40.9L20 32.5L24 23L28 15.1L32 12L36 15.1L40 23L44 32.5L48 40.9L52 46.6L56 49.8L60 51.2M32 12V54" />,
  timeline: <path d="M2 34H62M56 29L62 34L56 39M10 28V40M22 28V40M34 28V40M46 28V40" />,
}; // prettier-ignore

export const mathematicsForm: LandingForm = {
  hero: <Proof />,
  spine: <NumberLines />,
  sectionMark: (section) => (
    <svg viewBox="0 0 64 64" width="64" height="64">
      {MARKS[section.href.split("/").at(-1) ?? ""]}
    </svg>
  ),
};
