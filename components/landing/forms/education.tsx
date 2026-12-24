import Link from "next/link";
import type { LandingSection } from "../SectionIndex";
import type { LandingForm } from "./types";

/** 学 in the standard order: 点、点、撇、点、横钩、横撇、弯钩、横. */
const STROKES = [
  { name: "点", path: "M27 15L34 27" },
  { name: "点", path: "M47 11L53 24" },
  { name: "撇", path: "M75 12Q71 21 63 29" },
  { name: "点", path: "M20 35Q20 42 14 51" },
  { name: "横钩", path: "M20 39L84 37Q80 43 74 49" },
  { name: "横撇", path: "M33 54L66 53Q60 62 50 68" },
  { name: "弯钩", path: "M50 68Q58 79 53 91L43 86" },
  { name: "横", path: "M13 74L88 72" },
];

const guides = <path className="tian-guide" d="M0 50H100M50 0V100" />;

const strokeOrder = (
  <figure className="stroke-order">
    <ol aria-label="“学”字的笔顺">
      {STROKES.map(({ name }, step) => (
        <li key={step}>
          <svg className="tian" viewBox="0 0 100 100" aria-hidden="true">
            {guides}
            {STROKES.slice(0, step + 1).map(({ path }, index) => (
              <path key={index} className={index === step ? "tian-now" : "tian-done"} d={path} />
            ))}
          </svg>
          <span>{name}</span>
        </li>
      ))}
    </ol>
    <figcaption>“学”字八笔，一笔一笔写成。会照着描，和隔几天还能自己写出来，是两回事。</figcaption>
  </figure>
);

/** Ebbinghaus (1885), ch. 7: mean savings when relearning after each interval. */
const SAVINGS = [
  { minutes: 19, label: "19 分钟", saved: 58.2 },
  { minutes: 63, label: "63 分钟", saved: 44.2 },
  { minutes: 525, label: "525 分钟", saved: 35.8 },
  { minutes: 1440, label: "1 天", saved: 33.7 },
  { minutes: 2880, label: "2 天", saved: 27.8 },
  { minutes: 8640, label: "6 天", saved: 25.4 },
  { minutes: 44640, label: "31 天", saved: 21.1 },
];
const FIRST = Math.log10(12);
const LAST = Math.log10(70000);
const TOP = 70;
const points = SAVINGS.map(({ minutes, label, saved }) => ({
  label,
  saved,
  x: Number((((Math.log10(minutes) - FIRST) / (LAST - FIRST)) * 100).toFixed(2)),
  y: Number((100 - (saved / TOP) * 100).toFixed(2)),
}));

const forgetting = (
  <figure className="forgetting">
    <div
      className="forgetting__plot"
      role="img"
      aria-label={`艾宾浩斯 1885 年的实测：${SAVINGS.map(({ label, saved }) => `隔 ${label}重学，省下 ${saved}% 的时间`).join("；")}。`}
    >
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d={`M${points.map(({ x, y }) => `${x} ${y}`).join("L")}`} />
      </svg>
      {points.map(({ label, saved, x, y }) => (
        <span key={label} className="forgetting__point" style={{ left: `${x}%`, top: `${y}%` }}>
          {saved}%
        </span>
      ))}
      {points.map(({ label, x }) => (
        <span key={label} className="forgetting__time" style={{ left: `${x}%` }}>
          {label}
        </span>
      ))}
    </div>
    <figcaption>
      <Link href="/psychology/experiments/ebbinghaus-1885" prefetch={false}>
        学会以后隔一段时间再学，还能省下多少时间
      </Link>
      <small>艾宾浩斯 1885 年的实测，受试者只有他自己。横轴为对数刻度。</small>
    </figcaption>
  </figure>
);

/** One character from each section's own name, with its reading, as in a primer's word list. */
const CHARACTERS: Record<string, [string, string]> = {
  学习基础: ["学", "xué"],
  认知与记忆: ["记", "jì"],
  课程与教学: ["课", "kè"],
  评估与公平: ["评", "píng"],
  教育技术: ["技", "jì"],
  比较与政策: ["比", "bǐ"],
  遗忘与间隔练习示意: ["忘", "wàng"],
  课堂互动结构图: ["互", "hù"],
  测验分数分解器: ["测", "cè"],
  自适应路径示意: ["自", "zì"],
};

function primerMark({ label }: LandingSection) {
  const [character, pinyin] = CHARACTERS[label] ?? [label.slice(0, 1), ""];
  return (
    <>
      <span lang="zh-Latn">{pinyin}</span>
      <span className="tian tian-character">
        <svg viewBox="0 0 100 100">{guides}</svg>
        <b>{character}</b>
      </span>
    </>
  );
}

export const educationForm: LandingForm = {
  hero: strokeOrder,
  spine: forgetting,
  sectionMark: primerMark,
};
