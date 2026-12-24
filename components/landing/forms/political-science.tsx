import Link from "next/link";
import type { LandingForm } from "./types";

const CENTER = 576;
const BASE = 604;
const ROWS = [
  { radius: 461, seats: 34 },
  { radius: 495, seats: 37 },
  { radius: 529, seats: 39 },
  { radius: 563, seats: 41 },
];

/** Seats ordered from the left end of the arc to the right, as seating plans count them. */
const SEATS = ROWS.flatMap(({ radius, seats }) =>
  Array.from({ length: seats }, (_, index) => ({ radius, angle: (Math.PI * index) / (seats - 1) }))
).sort((a, b) => a.angle - b.angle || b.radius - a.radius);

const TOTAL = SEATS.length;
const MAJORITY = Math.floor(TOTAL / 2) + 1;
const TWO_THIRDS = Math.ceil((TOTAL * 2) / 3);

function at(radius: number, angle: number): [string, string] {
  return [
    (CENTER - radius * Math.cos(angle)).toFixed(),
    (BASE - radius * Math.sin(angle)).toFixed(),
  ];
}

/** A tick on the outer rim, after the seat that reaches the threshold. */
function Threshold({ seats, name }: { seats: number; name: string }) {
  const last = SEATS[seats - 1];
  const next = SEATS[seats];
  if (!last || !next) throw new Error(`No seat ${seats}`);
  const angle = (last.angle + next.angle) / 2;
  const [x1, y1] = at(579, angle);
  const [x2, y2] = at(598, angle);
  return (
    <>
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      <text x={x2} y={y2} dx={8} dy={6}>{`${name} ${seats} 席`}</text>
    </>
  );
}

const SEAT_GROUPS = [
  { className: "poli-aye", seats: SEATS.slice(0, MAJORITY) },
  { className: "poli-more", seats: SEATS.slice(MAJORITY, TWO_THIRDS) },
  { className: "poli-rest", seats: SEATS.slice(TWO_THIRDS) },
];

function Hemicycle() {
  return (
    <svg
      className="poli-hemicycle"
      viewBox={`0 0 ${CENTER * 2} ${BASE + 16}`}
      role="img"
      aria-label={`半圆形议场的席位图，共 ${TOTAL} 席。从左边数起，${MAJORITY} 席涂成深色，刚好过半；再加上浅色的座位，就是三分之二，共 ${TWO_THIRDS} 席。`}
    >
      {SEAT_GROUPS.map(({ className, seats }) => (
        <g key={className} className={className}>
          {seats.map(({ radius, angle }) => {
            const [cx, cy] = at(radius, angle);
            return <circle key={`${cx},${cy}`} cx={cx} cy={cy} />;
          })}
        </g>
      ))}
      <Threshold seats={MAJORITY} name="过半" />
      <Threshold seats={TWO_THIRDS} name="三分之二" />
    </svg>
  );
}

const THRESHOLDS = [
  { name: "过半", ayes: MAJORITY },
  { name: "三分之二", ayes: TWO_THIRDS },
];

function ThresholdTable() {
  return (
    <div>
      <table>
        <caption>假想的 {TOTAL} 席议会，按全体席位计票</caption>
        <thead>
          <tr>
            <th scope="col">规则</th>
            <th scope="col">多少席赞成才能通过</th>
            <th scope="col">多少席不赞成就能拦下</th>
          </tr>
        </thead>
        <tbody>
          {THRESHOLDS.map(({ name, ayes }) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              <td>{ayes}</td>
              <td>{TOTAL - ayes + 1}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        门槛越高，少数人越容易拦下一项决定，多数人也越难改变现状。
        <Link href="/political-science/seat-threshold-lab" prefetch={false}>
          自己改一改票数
        </Link>
      </p>
    </div>
  );
}

const CHECKS: { path: string; x: number; y: number; anchor?: "end" | "middle"; text: string }[] = [
  { path: "M228 58L68 214", x: 150, y: 118, anchor: "end", text: "拨款、弹劾" },
  { path: "M102 214L262 58", x: 178, y: 156, text: "否决法案" },
  { path: "M344 58L504 214", x: 422, y: 118, text: "同意任命、弹劾" },
  { path: "M470 214L310 58", x: 394, y: 156, anchor: "end", text: "审查法律" },
  { path: "M128 232H442", x: 286, y: 222, anchor: "middle", text: "提名法官" },
  { path: "M444 256H130", x: 286, y: 280, anchor: "middle", text: "审查命令" },
];

const BRANCHES = [
  { name: "国会", x: 226, y: 8 },
  { name: "总统", x: 6, y: 218 },
  { name: "法院", x: 446, y: 218 },
];

/** Each arrow points from the branch that acts to the branch it checks. */
function ChecksDiagram() {
  return (
    <figure className="poli-checks">
      <svg
        viewBox="0 0 584 290"
        role="img"
        aria-label="国会、总统、法院互相制约。国会对总统：拨款、弹劾；总统对国会：否决法案；国会对法院：同意任命、弹劾；法院对国会：审查法律；总统对法院：提名法官；法院对总统：审查命令。"
      >
        <defs>
          <marker id="poli-arrow" viewBox="0 0 8 8" refX={7} refY={4} orient="auto">
            <path d="M0 0L8 4L0 8Z" />
          </marker>
        </defs>
        {CHECKS.map(({ path, text, x, y, anchor }) => (
          <g key={text}>
            <path d={path} markerEnd="url(#poli-arrow)" />
            <text x={x} y={y} textAnchor={anchor}>
              {text}
            </text>
          </g>
        ))}
        {BRANCHES.map(({ name, x, y }) => (
          <g key={name}>
            <rect x={x} y={y} width={120} height={48} />
            <text x={x + 60} y={y + 31} textAnchor="middle">
              {name}
            </text>
          </g>
        ))}
      </svg>
      <figcaption>
        以美国宪法的安排为例，箭头从制约的一方指向被制约的一方。
        <Link
          href="/political-science/institutions/constitutionalism-separation-of-powers"
          prefetch={false}
        >
          读《宪政与分权》
        </Link>
      </figcaption>
    </figure>
  );
}

const BUDGET_STAGES = [
  { stage: "编制", who: "政府", work: "提出明年收多少、花多少" },
  { stage: "审批", who: "议会", work: "讨论、修改，批准后才能花", check: true },
  { stage: "执行", who: "政府", work: "按批准的项目收钱、付钱" },
  { stage: "审计", who: "审计机关", work: "查账，结果要向议会报告", check: true },
];

function BudgetCycle() {
  return (
    <figure className="poli-budget">
      <ol>
        {BUDGET_STAGES.map(({ stage, who, work, check }) => (
          <li key={stage} data-check={check}>
            <strong>{stage}</strong>
            <span>{who}</span>
            <p>{work}</p>
          </li>
        ))}
      </ol>
      <figcaption>
        一份预算每年走一圈，审计的结果带进下一年。涂色的两步约束花钱的人。审计机关在有的国家独立于政府，在有的国家设在政府里。
      </figcaption>
    </figure>
  );
}

export const politicalScienceForm: LandingForm = {
  hero: (
    <>
      <Hemicycle />
      <div className="poli-limits">
        <ThresholdTable />
        <ChecksDiagram />
      </div>
    </>
  ),
  spine: <BudgetCycle />,
  /* 选票上的空格，指到哪一行就在哪一行画记号 */
  sectionMark: () => (
    <svg viewBox="0 0 40 40">
      <rect x={2} y={2} width={36} height={36} />
      <path d="M10 10L30 30M30 10L10 30" />
    </svg>
  ),
};
