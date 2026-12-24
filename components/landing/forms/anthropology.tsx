import type { ReactNode } from "react";
import Link from "next/link";
import type { LandingForm } from "./types";

/* Each branch of the subject records people and things with drawings of its own: the
   section and its Harris matrix, the kinship chart, the pot profile, the catalogue card. */

const MATRIX = ["F", "D", "C", "A", "生土"];

/** The teaching case of the stratigraphy article: floor A, pit C, fill D, floor F. */
function SectionAndMatrix() {
  return (
    <figure className="record">
      <svg
        viewBox="0 0 460 256"
        role="img"
        aria-label="左边是一幅教学剖面：坑 C 挖穿旧地面 A，进入生土；填土 D 填在坑里，底部有一枚钱币；新地面 F 盖在最上面。右边是对应的哈里斯矩阵，从上到下依次为 F、D、C、A、生土，越靠上越晚。"
      >
        <defs>
          <pattern id="soil-floor" width="9" height="7" patternUnits="userSpaceOnUse">
            <path d="M0 7 9 0" />
          </pattern>
          <pattern id="soil-old" width="16" height="9" patternUnits="userSpaceOnUse">
            <path d="M1 2h8M9 7h6" />
          </pattern>
          <pattern id="soil-fill" width="58" height="50" patternUnits="userSpaceOnUse">
            <path d="M7 9l7-3 5 4-2 5-8 1zM39 22l5-2 3 4-5 3zM18 35l4-4 7 2-1 6-7 1zM45 43l3-2 2 3zM28 8h4M50 8h3M6 27h4M30 24h3M8 45h3M36 40h2M52 32h4" />
          </pattern>
          <pattern id="soil-natural" width="18" height="16" patternUnits="userSpaceOnUse">
            <path d="M4 4h.1M13 11h.1" />
          </pattern>
        </defs>
        <text x="8" y="20">
          剖面
        </text>
        <text x="372" y="20" textAnchor="middle">
          哈里斯矩阵
        </text>
        <path fill="url(#soil-floor)" d="M8 38C60 34 110 40 160 37S250 40 300 36V60H8Z" />
        <path fill="url(#soil-old)" d="M8 60H96L101 100H8ZM208 60H300V100H203Z" />
        <path
          fill="url(#soil-natural)"
          d="M8 100H101C106 140 114 176 122 192C140 204 170 203 186 192C194 170 200 130 203 100H300V246H8Z"
        />
        <path
          className="record__fill"
          d="M96 60C100 110 112 170 122 192C140 204 170 203 186 192C196 162 202 110 208 60Z"
        />
        <path
          fill="url(#soil-fill)"
          d="M96 60C100 110 112 170 122 192C140 204 170 203 186 192C196 162 202 110 208 60Z"
        />
        <path
          className="record__line"
          d="M8 38C60 34 110 40 160 37S250 40 300 36M8 60H300M8 100H101M203 100H300"
        />
        <path
          className="record__cut"
          d="M96 60C100 110 112 170 122 192C140 204 170 203 186 192C196 162 202 110 208 60"
        />
        <path className="record__limit" d="M8 246H300M8 38V246M300 36V246" />
        <ellipse className="record__coin" cx="150" cy="191" rx="8" ry="3" />
        <path className="record__line" d="M150 196V212M199 148H214" />
        <text x="232" y="53">
          F 新地面
        </text>
        <text x="20" y="85">
          A 旧地面
        </text>
        <text x="152" y="122" textAnchor="middle">
          D 填土
        </text>
        <text x="217" y="153">
          C 坑的边界
        </text>
        <text x="150" y="227" textAnchor="middle">
          钱币
        </text>
        <text x="20" y="180">
          生土
        </text>
        {MATRIX.map((unit, index) => (
          <g key={unit}>
            {index > 0 ? <path className="record__line" d={`M372 ${index * 45 + 19}v17`} /> : null}
            <rect className="record__box" x="346" y={36 + index * 45} width="52" height="28" />
            <text x="372" y={55 + index * 45} textAnchor="middle">
              {unit}
            </text>
          </g>
        ))}
        <path className="record__line" d="M430 70V216M425 78l5-8 5 8" />
        <text x="430" y="55" textAnchor="middle">
          较晚
        </text>
        <text x="430" y="236" textAnchor="middle">
          较早
        </text>
      </svg>
      <figcaption>
        钱币埋得比旧地面 A 深，却比 A 晚进入土里：先有 A，再挖坑，再填土。教学示意，不按比例。
        <Link
          href="/anthropology/prehistory-and-archaeology/stratigraphy-and-context"
          prefetch={false}
        >
          读「地层与出土情境」
        </Link>
      </figcaption>
    </figure>
  );
}

const man = (x: number, y: number, r = 14) => `M${x} ${y - r}l${r} ${r * 2}h${-r * 2}z`;

/** Standard kinship notation: triangle, circle, = for marriage, line down for descent, bar above for siblings. */
function KinshipChart() {
  return (
    <figure className="kin">
      <svg
        viewBox="0 0 420 212"
        role="img"
        aria-label="谱系图。父亲和他的兄弟由上方横线相连，母亲和她的兄弟也由上方横线相连，父母之间用等号，等号下的竖线连到自己。汉语称父亲的兄弟为伯父或叔父，称母亲的兄弟为舅父；英语两边都用 uncle。"
      >
        <path
          className="kin__line"
          d="M60 42V22H150V42M270 42V22H360V42M172 53H248M172 61H248M210 61V146"
        />
        <path className="kin__same" d={man(60, 57) + man(360, 57)} />
        <path className="kin__person" d={man(150, 57)} />
        <circle className="kin__person" cx="270" cy="57" r="14.5" />
        <rect className="kin__ego" x="196" y="146" width="28" height="28" />
        {[
          [60, "伯父、叔父", "uncle"],
          [150, "父亲", "father"],
          [270, "母亲", "mother"],
          [360, "舅父", "uncle"],
        ].map(([x, chinese, english]) => (
          <text key={x} x={x} y="94" textAnchor="middle">
            {chinese}
            <tspan x={x} dy="19">
              {english}
            </tspan>
          </text>
        ))}
        <text x="210" y="196" textAnchor="middle">
          自己（Ego）
        </text>
      </svg>
      <figcaption>
        三角是男性，圆是女性，等号是婚姻，竖线连着子女，上方横线连着同胞。汉语把两边的叔伯和舅舅分开叫，英语都可以叫
        uncle。
      </figcaption>
    </figure>
  );
}

/** One recording convention per section, by the last part of its address. */
const MARKS: Record<string, ReactNode> = {
  // One observer inside the circle of a community, one outside it.
  "culture-and-method": (
    <>
      <circle cx="54" cy="32" r="24" />
      <path d="M12 32H28M24 28l5 4-5 4" />
      <path
        className="solid"
        d="M8 32a3.5 3.5 0 1 0 .1 0M54 20a3.5 3.5 0 1 0 .1 0M44 38a3.5 3.5 0 1 0 .1 0M64 38a3.5 3.5 0 1 0 .1 0"
      />
    </>
  ),
  "kinship-and-exchange": (
    <path
      d={`${man(24, 16, 8)}M64 16a8 8 0 1 0 16 0a8 8 0 1 0-16 0M38 14H58M38 18H58M48 18V34M24 44V34H72V44${man(24, 52, 8)}M64 52a8 8 0 1 0 16 0a8 8 0 1 0-16 0`}
    />
  ),
  // Pot drawing: wall in section on the left of the axis, outside surface on the right.
  "material-culture": (
    <>
      <path d="M20 8H76M48 8V58M76 8C70 15 84 25 82 36C80 50 66 57 60 58H48M48 25H79M48 30H81" />
      <path
        className="solid"
        d="M20 8C26 15 12 25 14 36C16 50 30 57 36 58H48V54H37C31 52 20 47 18.5 36C17 26 30 16 24 8Z"
      />
    </>
  ),
  "prehistory-and-archaeology": (
    <path d="M38 4h20v11h-20zM14 26h20v11h-20zM62 26h20v11h-20zM38 48h20v11h-20zM48 15v6M24 26v-5h48v5M24 37v5h48v-5M48 42v6" />
  ),
  "comparison-and-ethics": (
    <path d="M18 4H78V60H18ZM32 4V60M38 16H72M38 25H66M38 34H72M38 43H58M23 16h4M23 34h4" />
  ),
  // Collection label on a string.
  "urban-and-heritage": (
    <path d="M30 14H88V52H30L18 40V26ZM25 33a3 3 0 1 0 6 0a3 3 0 1 0-6 0M25 33C12 30 12 14 4 12M42 26H78M42 34H78M42 42H62" />
  ),
  "kinship-diagram": (
    <path d={`${man(48, 14, 8)}M48 22V34M24 42V34H72V42${man(24, 50, 8)}M64 42h16v16h-16z`} />
  ),
  "material-map": (
    <>
      <path d="M10 30C14 8 44 4 56 18S50 54 32 54S8 44 10 30ZM44 34C46 18 74 12 84 26S80 58 64 58S42 48 44 34Z" />
      <path
        className="solid"
        d="M26 24a3 3 0 1 0 .1 0M34 40a3 3 0 1 0 .1 0M66 40a3 3 0 1 0 .1 0M74 26a3 3 0 1 0 .1 0"
      />
    </>
  ),
  // Dated samples as ranges beside the order of the layers.
  "chronology-scale": (
    <path d="M12 4V60M8 14H16M8 32H16M8 50H16M34 14H64M34 10V18M64 10V18M44 32H78M44 28V36M78 28V36M52 50H88M52 46V54M88 46V54" />
  ),
  "reciprocity-lab": <path d="M20 22H74M66 15l9 7-9 7M76 44H22M30 37l-9 7 9 7" />,
};

export const anthropologyForm: LandingForm = {
  hero: <SectionAndMatrix />,
  spine: <KinshipChart />,
  sectionMark: ({ href }) => {
    const mark = MARKS[href.split("/").pop() ?? ""];
    return mark ? <svg viewBox="0 0 96 64">{mark}</svg> : null;
  },
};
