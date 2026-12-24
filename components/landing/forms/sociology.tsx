import Link from "next/link";
import type { ReactNode } from "react";
import { SourceFigure } from "./SourceFigure";
import type { LandingForm } from "./types";

type Point = readonly [x: number, y: number];

/** The invented six-person network worked through in the article 社会网络分析. */
const PEOPLE: Record<string, Point> = {
  甲: [84, 84],
  乙: [116, 318],
  丙: [226, 196],
  丁: [356, 216],
  戊: [446, 338],
  己: [492, 104],
};
const TIES = ["甲乙", "甲丙", "乙丙", "丁戊", "丁己", "戊己"];

function Tie({ from, to, className }: { from: Point; to: Point; className?: string }) {
  return <line className={className} x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} />;
}

function person(name: string): Point {
  const point = PEOPLE[name];
  if (!point) throw new Error(`Unknown person "${name}"`);
  return point;
}

function Network() {
  return (
    <figure className="soc-network">
      <svg
        viewBox="40 36 500 350"
        role="img"
        aria-label="六个人的关系图：甲、乙、丙互相认识，丁、戊、己互相认识，两组之间只有丙和丁相连。乙和戊之间画着一条虚线，表示可能新增的关系。"
      >
        {["甲乙丙", "丁戊己"].map((group) => (
          <polygon
            key={group}
            className="soc-group"
            points={[...group].map((name) => person(name).join(",")).join(" ")}
          />
        ))}
        {TIES.map((tie) => (
          <Tie key={tie} from={person(tie.slice(0, 1))} to={person(tie.slice(1))} />
        ))}
        <Tie className="soc-bridge" from={person("丙")} to={person("丁")} />
        <Tie className="soc-new" from={person("乙")} to={person("戊")} />
        {Object.entries(PEOPLE).map(([name, [x, y]]) => (
          <g key={name}>
            <circle className="soc-person" cx={x} cy={y} r={25} />
            <text x={x} y={y + 8}>
              {name}
            </text>
          </g>
        ))}
        <text x="291" y="176">
          桥
        </text>
        <text x="281" y="368">
          假如乙认识了戊
        </text>
      </svg>
      <figcaption>
        六个虚构的人。丙和丁一断联系，两边就再也传不到话；乙若认识了戊，就多出一条路。
        <Link href="/sociology/concepts/social-network-analysis" prefetch={false}>
          读《社会网络分析》
        </Link>
      </figcaption>
    </figure>
  );
}

/** Dots are people, squares are platforms or programs, lines are relations. */
function Pattern({
  dots,
  ties,
  hub,
  children,
}: {
  dots: Point[];
  ties: [Point, Point][];
  hub?: Point;
  children?: ReactNode;
}) {
  return (
    <svg viewBox="0 0 200 100">
      {ties.map(([from, to]) => (
        <Tie key={`${from}-${to}`} from={from} to={to} />
      ))}
      {children}
      {dots.map(([x, y]) => (
        <circle key={`${x}-${y}`} className="soc-person" cx={x} cy={y} r={7} />
      ))}
      {hub ? (
        <rect className="soc-hub" x={hub[0] - 11} y={hub[1] - 11} width={22} height={22} />
      ) : null}
    </svg>
  );
}

const TOP: Point = [100, 16];
const WORKERS: Point[] = [40, 80, 120, 160].map((x) => [x, 78]);
const MANAGERS: Point[] = [
  [60, 48],
  [140, 48],
];
const CLERKS: Point[] = [36, 84, 116, 164].map((x) => [x, 84]);
const COURIERS: Point[] = [18, 50, 82].map((y) => [30, y]);
const CUSTOMERS: Point[] = [18, 50, 82].map((y) => [170, y]);
const HUB: Point = [100, 50];
const TREATED: Point[] = [24, 48, 72].flatMap((x) => [32, 68].map((y): Point => [x, y]));
const CONTROL: Point[] = [128, 152, 176].flatMap((x) => [32, 68].map((y): Point => [x, y]));

const fan = (from: Point, to: Point[]) => to.map((point): [Point, Point] => [from, point]);
const chain = (points: Point[]) =>
  points.slice(1).map((point, index): [Point, Point] => [points[index] as Point, point]);

function SpinePatterns() {
  return (
    <>
      <p className="soc-key">圆点是人，方块是平台或算法，线是关系。</p>
      <div
        className="soc-patterns"
        role="img"
        aria-label="五种关系图，依次对应主线五步：层级组织、一人管理多名劳动者、平台连接两类人、比较受规则影响与未受影响的两组人、算法管理彼此联合的劳动者。"
      >
        <Pattern
          dots={[TOP, ...MANAGERS, ...CLERKS]}
          ties={[
            ...fan(TOP, MANAGERS),
            ...fan(MANAGERS[0] as Point, CLERKS.slice(0, 2)),
            ...fan(MANAGERS[1] as Point, CLERKS.slice(2)),
          ]}
        />
        <Pattern dots={[TOP, ...WORKERS]} ties={fan(TOP, WORKERS)} />
        <Pattern
          dots={[...COURIERS, ...CUSTOMERS]}
          ties={fan(HUB, [...COURIERS, ...CUSTOMERS])}
          hub={HUB}
        />
        <Pattern dots={[...TREATED, ...CONTROL]} ties={[]}>
          <rect className="soc-group" x={8} y={14} width={80} height={72} />
          <line className="soc-new" x1={100} y1={8} x2={100} y2={92} />
        </Pattern>
        <Pattern dots={WORKERS} ties={[...fan(TOP, WORKERS), ...chain(WORKERS)]} hub={TOP} />
      </div>
    </>
  );
}

const STAR: Point[] = [
  [20, 16],
  [76, 16],
  [12, 48],
  [84, 48],
  [48, 64],
];

const MARKS: Record<string, ReactNode> = {
  /* 一个人和他看见的关系 */
  thinkers: (
    <>
      {STAR.map((point) => (
        <Tie key={point[0]} from={[48, 32]} to={point} />
      ))}
      {STAR.map(([x, y]) => (
        <circle key={x} className="soc-person" cx={x} cy={y} r={5} />
      ))}
      <circle className="soc-hub" cx={48} cy={32} r={9} />
    </>
  ),
  /* 分层：越往上人越少 */
  concepts: [1, 2, 3, 4].flatMap((count, row) =>
    Array.from({ length: count }, (_, index) => (
      <circle
        key={`${row}-${index}`}
        className="soc-person"
        cx={48 + (index - (count - 1) / 2) * 18}
        cy={12 + row * 18}
        r={5}
      />
    ))
  ),
  /* 小圈子在大圈子里 */
  institutions: (
    <>
      <ellipse className="soc-group" cx={48} cy={38} rx={44} ry={34} />
      <circle cx={32} cy={38} r={17} />
      <circle cx={66} cy={38} r={13} />
      {[
        [26, 34],
        [38, 34],
        [32, 46],
        [61, 38],
        [71, 38],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} className="soc-person" cx={x} cy={y} r={4} />
      ))}
    </>
  ),
  /* 从总体里抽出几个人 */
  methods: Array.from({ length: 24 }, (_, index) => (
    <circle
      key={index}
      className={[1, 9, 12, 16, 23].includes(index) ? "soc-hub" : "soc-person"}
      cx={10 + (index % 6) * 15}
      cy={14 + Math.floor(index / 6) * 16}
      r={5}
    />
  )),
  /* 上一代与下一代的位置 */
  "mobility-lab": [14, 38, 62].map((y, index) => (
    <g key={y}>
      <Tie from={[16, y]} to={[80, [38, 14, 62][index] ?? y]} />
      <circle className="soc-person" cx={16} cy={y} r={6} />
      <circle className="soc-person" cx={80} cy={y} r={6} />
    </g>
  )),
};

export const sociologyForm: LandingForm = {
  hero: (
    <>
      <Network />
      <SourceFigure
        image="sociology-dubois-georgia-occupations"
        alt="1900 年的手绘彩色统计图。上下两把相对的扇形分别表示佐治亚州黑人和白人的职业构成，两边是五种颜色的图例。"
        caption="杜波依斯怎样用一张图说明职业的差别？"
        href="/sociology/thinkers/w-e-b-du-bois"
        sizes="17rem"
      />
    </>
  ),
  spine: <SpinePatterns />,
  sectionMark: ({ href }) => {
    const mark = MARKS[href.split("/").at(-1) ?? ""];
    return mark ? <svg viewBox="0 0 96 76">{mark}</svg> : null;
  },
};
