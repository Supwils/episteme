import type { ReactNode } from "react";
import type { LandingForm } from "./types";

type Point = readonly [number, number];
const fixed = (value: number) => Number(value.toFixed(2));
const at = ([cx, cy]: Point, radius: number, degrees: number): Point => {
  const angle = (degrees * Math.PI) / 180;
  return [fixed(cx + radius * Math.cos(angle)), fixed(cy + radius * Math.sin(angle))];
};
const line = (...points: Point[]) => `M${points.map((point) => point.join(" ")).join("L")}`;

/** Fins at each end of a shaft: they flare away from it (`out`) or fold back along it. */
const fins = (x1: number, x2: number, y: number, out: boolean) => {
  const reach = out ? -20 : 20;
  return `M${x1 + reach} ${y - 20}L${x1} ${y}L${x1 + reach} ${y + 20}M${x2 - reach} ${y - 20}L${x2} ${y}L${x2 - reach} ${y + 20}`;
};

const ring = (center: Point, distance: number, radius: number, count: number) =>
  Array.from({ length: count }, (_, i) => {
    const [cx, cy] = at(center, distance, (360 / count) * i);
    return <circle key={i} className="percept__context" cx={cx} cy={cy} r={radius} />;
  });

/** Kanizsa's triangle: three 60° notches and three interrupted corners, no edge drawn between them. */
const CENTRE: Point = [160, 126];
const REACH = 86;
const corners = [-90, 30, 150].map((angle) => ({ angle, point: at(CENTRE, REACH, angle) }));
const notched = corners
  .map(({ angle, point }) => {
    const start = at(point, 30, angle + 210);
    const end = at(point, 30, angle + 150);
    return `M${point.join(" ")}L${start.join(" ")}A30 30 0 1 1 ${end.join(" ")}Z`;
  })
  .join("");
/** Each inducing corner is one third of the hidden triangle's side, so it stops exactly at the illusory edge. */
const third = (REACH * Math.sqrt(3)) / 3;
const brokenCorners = [90, 210, 330]
  .map((angle) => {
    const tip = at(CENTRE, REACH, angle);
    return line(at(tip, third, angle + 150), tip, at(tip, third, angle + 210));
  })
  .join("");

const DEMOS: { question: string; answer: string; label: string; drawing: ReactNode }[] = [
  {
    question: "哪一条横线更长？",
    answer: "一样长。虚线对齐了两端，可是上面那条看着仍然长一些。",
    label: "缪勒-莱尔错觉：两条等长的横线，上面一条两端的短线向外张开，下面一条两端的短线向内收。",
    drawing: (
      <>
        <path d={`M60 66H260${fins(60, 260, 66, true)}`} />
        <path d={`M60 156H260${fins(60, 260, 156, false)}`} />
        <path className="percept__guide" d="M60 20V204M260 20V204" />
      </>
    ),
  },
  {
    question: "哪一个实心圆更大？",
    answer: "一样大。周围的圆变了，看到的大小也跟着变。",
    label: "艾宾浩斯错觉：两个同样大的实心圆，左边一个被六个大圆围住，右边一个被八个小圆围住。",
    drawing: (
      <>
        {ring([98, 112], 62, 27, 6)}
        {ring([252, 112], 33, 7, 8)}
        <circle className="percept__solid" cx={98} cy={112} r={20} />
        <circle className="percept__solid" cx={252} cy={112} r={20} />
        <path className="percept__guide" d="M20 92H300M20 132H300" />
      </>
    ),
  },
  {
    question: "中间有一个三角形吗？",
    answer: "三条边都没有画出来。虚线标出的，是你自己补上的轮廓。",
    label: "卡尼萨三角：三个缺角的圆和三段折线，让人看见一个没有画出的三角形。",
    drawing: (
      <>
        <path d={brokenCorners} />
        <path className="percept__solid" d={notched} />
        <path className="percept__guide" d={`${line(...corners.map(({ point }) => point))}Z`} />
      </>
    ),
  },
];

const demonstrations = (
  <div className="percepts">
    {DEMOS.map(({ question, answer, label, drawing }) => (
      <figure key={question} className="percept">
        <svg viewBox="0 0 320 224" role="img" aria-label={label}>
          {drawing}
        </svg>
        <figcaption>
          <strong>{question}</strong>
          <details>
            <summary>量一量</summary>
            <p>{answer}</p>
          </details>
        </figcaption>
      </figure>
    ))}
  </div>
);

/**
 * One row per step, on the axis of a forest plot: a single observation, two kinds of
 * memory, one study with its interval, a study and its weaker repeat, a pooled result.
 * Positions are schematic and carry no scale.
 */
const evidence = (
  <figure className="evidence">
    <svg viewBox="0 0 320 560" aria-hidden="true">
      <path className="evidence__null" d="M80 0V560" />
      <circle cx="196" cy="56" r="7" />
      <path
        className="evidence__dots"
        d="M128 160h0M144 172h0M138 150h0M156 162h0M150 180h0M228 160h0M244 172h0M238 150h0M256 164h0M250 182h0"
      />
      <path d="M110 280H282M110 272V288M282 272V288" />
      <path className="evidence__fill" d="M187 271h18v18h-18z" />
      <path d="M150 376H282M150 368V384M282 368V384M44 408H168M44 400V416M168 400V416" />
      <path className="evidence__fill" d="M207 367h18v18h-18z" />
      <path className="evidence__open" d="M97 399h18v18h-18z" />
      <path d="M96 470H252M62 488H188M108 506H214" />
      <path
        className="evidence__fill"
        d="M169 465h10v10h-10zM120 483h10v10h-10zM156 501h10v10h-10z"
      />
      <path className="evidence__fill" d="M118 532L148 521L178 532L148 543Z" />
    </svg>
    <figcaption>
      示意图：圆点是一次观察，方块是一次研究的结果，横线是误差范围，菱形是几项研究的合并结果，竖虚线表示没有效应。
    </figcaption>
  </figure>
);

/** Half of Rubin's vase; the mirror image completes it and leaves two faces. */
const PROFILE =
  "M60 4H88C88 12 82 17 82 24C82 28 85 29 84 32C82 37 75 41 74 45C75 47 79 47 79 49C78 51 75 52 76 54C79 55 79 56 79 57C76 58 76 61 79 63C80 65 76 68 77 72C79 77 90 78 94 86V92H60Z";

/** Seconds that Thorndike's cat 12 needed to leave box A, trials 1 to 24 (1911, p. 38). */
const ESCAPES = [
  160, 30, 90, 60, 15, 28, 20, 30, 22, 11, 15, 20, 12, 10, 14, 10, 8, 8, 5, 10, 8, 6, 6, 7,
];
const learningCurve = line(...ESCAPES.map((s, i): Point => [12 + i * 4.4, fixed(88 - s / 2)]));

const grid = (xs: number[], ys: number[], mark: (x: number, y: number) => string) =>
  ys.flatMap((y) => xs.map((x) => mark(x, y))).join("");

const MARKS: Record<string, ReactNode> = {
  心理学家: <path d={`M10 4V88H116${learningCurve}`} />,
  经典实验: <path d="M6 8H38V88H6ZM46 8H114V88H46ZM22 24V80M62 31V80M80 24V80M98 35.2V80" />,
  心理现象: <path d="M20 84L52 8M100 84L68 8M42 28H78M42 66H78" />,
  // Equal dots, closer together vertically: they are seen as columns.
  学派: (
    <path
      className="psych-dots"
      d={grid([12, 36, 60, 84, 108], [9, 22, 35, 48, 61, 74, 87], (x, y) => `M${x} ${y}h0`)}
    />
  ),
  // A blank symptom scale: statements on the left, four answers for each.
  心理障碍: (
    <path
      d={`${grid([4], [14, 37, 60, 83], (x, y) => `M${x} ${y}h36`)}${grid(
        [50, 68, 86, 104],
        [14, 37, 60, 83],
        (x, y) => `M${x} ${y}a5 5 0 1 0 10 0a5 5 0 1 0 -10 0`
      )}`}
    />
  ),
  // Necker's cube: every edge drawn, so either face can be the front.
  大争论: (
    <path d="M24 32H76V84H24ZM46 12H98V64H46ZM24 32L46 12M76 32L98 12M76 84L98 64M24 84L46 64" />
  ),
  对话: (
    <>
      <path className="psych-solid" d={PROFILE} />
      <path className="psych-solid" d={PROFILE} transform="matrix(-1 0 0 1 120 0)" />
    </>
  ),
  // Thoughts, feelings and behaviour, each acting on the others.
  知识库: (
    <path d="M50 16a10 10 0 1 0 20 0a10 10 0 1 0 -20 0M12 78a10 10 0 1 0 20 0a10 10 0 1 0 -20 0M88 78a10 10 0 1 0 20 0a10 10 0 1 0 -20 0M52 28L30 66M30 56V66L39 61M68 28L90 66M81 61L90 66V56M36 78H84M43 73L36 78L43 83M77 73L84 78L77 83" />
  ),
  研究方法: <path d="M6 84H114M60 84V10M8 82C34 80 40 12 60 12S86 80 112 82M37 84V56M83 84V56" />,
};

export const psychologyForm: LandingForm = {
  hero: demonstrations,
  spine: evidence,
  sectionMark: (section) => <svg viewBox="0 0 120 96">{MARKS[section.label]}</svg>,
};
