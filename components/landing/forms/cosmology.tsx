import type { CSSProperties, ReactNode } from "react";
import type { LandingForm } from "./types";

/**
 * 宇宙学的一把尺：光走到地球用了多久，对数刻度。首屏是距离阶梯，学习主线把真实天体
 * 标回同一条尺上，板块标记是天文学家量距离、量膨胀时画的示意图。
 */

const YEAR = 3.156e7;
const NOW = 13.8e9 * YEAR;

/** Light-travel time in seconds → position on a log axis from 1 second to 13.8 billion years. */
const at = (seconds: number) => `${((Math.log10(seconds) / Math.log10(NOW)) * 100).toFixed(1)}%`;

type Rung = { name: string; note: string; from: number; to: number };

/** Nearest first; each method is calibrated where it overlaps the one before. */
const RUNGS: Rung[] = [
  { name: "雷达回波", note: "量太阳系，定出日地距离", from: 1.3, to: 4700 },
  { name: "恒星视差", note: "以地球公转轨道为基线", from: 4.2 * YEAR, to: 1e4 * YEAR },
  { name: "造父变星", note: "变亮变暗越慢，本身越亮", from: 450 * YEAR, to: 1e8 * YEAR },
  { name: "Ia 型超新星", note: "爆发时的亮度可以校准", from: 2.1e7 * YEAR, to: 1.05e10 * YEAR },
  { name: "红移", note: "宇宙膨胀把光拉长", from: 1.4e8 * YEAR, to: 1.34e10 * YEAR },
];

const LANDMARKS = [
  { name: "月球", time: "1.3 秒", seconds: 1.3 },
  { name: "太阳", time: "8.3 分", seconds: 499 },
  { name: "比邻星", time: "4.2 年", seconds: 4.2 * YEAR },
  { name: "银河系中心", time: "2.7 万年", seconds: 2.7e4 * YEAR },
  { name: "仙女座星系", time: "250 万年", seconds: 2.5e6 * YEAR },
  { name: "最早的光", time: "138 亿年", seconds: NOW },
];

/** One hairline per power of ten seconds, as on logarithmic graph paper. */
const DECADES = Array.from(
  { length: 18 },
  (_, power) => `M${((power / Math.log10(NOW)) * 100).toFixed(2)} 0V1`
).join("");

function DistanceLadder() {
  return (
    <figure className="co-ladder">
      <figcaption>
        <strong>光走到这里用了多久</strong>
        每往右一格，时间是前一格的十倍。没有哪种方法可以从最近一直测到最远，所以要用近处的方法校准远处的方法。
      </figcaption>
      <div className="co-scale">
        <svg viewBox="0 0 100 1" preserveAspectRatio="none" aria-hidden="true">
          <path d={DECADES} vectorEffect="non-scaling-stroke" />
        </svg>
        <ol className="co-rungs">
          {RUNGS.map(({ name, note, from, to }) => (
            <li key={name} style={{ "--from": at(from), "--to": at(to) } as CSSProperties}>
              <span>
                <strong>{name}</strong> {note}
              </span>
            </li>
          ))}
        </ol>
        <ul className="co-axis">
          {LANDMARKS.map(({ name, time, seconds }) => (
            <li key={name} style={{ "--from": at(seconds) } as CSSProperties}>
              {name}
              <span>{time}</span>
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}

/** One observed object per step, by light-travel time in years. Nothing has been seen for the last. */
const OBJECTS = [
  { name: "天鹅座 X-1", what: "黑洞和一颗恒星互相绕转", years: 7200, time: "约 7200 年" },
  { name: "GW170817", what: "两颗中子星并合", years: 1.3e8, time: "约 1.3 亿年" },
  { name: "GW150914", what: "第一次测到的引力波", years: 1.3e9, time: "约 13 亿年" },
  { name: "类星体 0957+561", what: "被引力透镜分成两个像", years: 9.3e9, time: "约 90 亿年" },
  { name: "霍金辐射", what: "只有理论推算", years: null, time: "还没有观测到" },
];

const AXIS_FROM = 3;
const AXIS_SPAN = Math.log10(13.8e9) - AXIS_FROM;
const axisX = (years: number) => ((Math.log10(years) - AXIS_FROM) / AXIS_SPAN) * 1000;
/** Column i of five starts here, for the 1.5rem gap of the step list on a 72rem frame. */
const columnX = (index: number) => index * 204.2;

function ObjectsOnTheRuler() {
  return (
    <div className="co-objects">
      <p>光从这些天体走到地球用了多久</p>
      <div className="co-ruler">
        {[
          { years: 1e3, label: "一千年" },
          { years: 1e6, label: "一百万年" },
          { years: 13.8e9, label: "138 亿年" },
        ].map(({ years, label }) => (
          <span key={label} style={{ left: `${axisX(years) / 10}%` }}>
            {label}
          </span>
        ))}
        <svg viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
          <path
            d={`M0 10H1000${Array.from({ length: 8 }, (_, i) => `M${axisX(10 ** (i + 3)).toFixed(1)} 2V18`).join("")}`}
            className="co-ink"
          />
          {OBJECTS.map(({ name, years }, index) =>
            years ? (
              <path
                key={name}
                d={`M${axisX(years).toFixed(1)} 10V26L${columnX(index)} 84V100`}
                className="co-line"
              />
            ) : null
          )}
        </svg>
      </div>
      <ul>
        {OBJECTS.map(({ name, what, years, time }) => (
          <li key={name} data-unseen={years ? undefined : true}>
            <strong>{name}</strong>
            <span>{what}</span>
            <span>{time}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const MARKS: Record<string, ReactNode> = {
  // 引力透镜：远处光源、中间星系、观测者，两条弯折的光路
  "knowledge-base": (
    <>
      <path d="M8 48L70 14 132 48 70 82Z" className="co-line" />
      <path d="M132 48L30-6M132 48L30 102" className="co-dash" />
      <circle cx="70" cy="48" r="11" className="co-fill" />
      <circle cx="8" cy="48" r="4" className="co-dot" />
      <path d="M126 42L134 48 126 54" className="co-ink" />
    </>
  ),
  // 哈勃–勒梅特定律：离得越远，退行越快，箭头与距离成正比
  dialogues: (
    <>
      <circle cx="8" cy="76" r="4" className="co-dot" />
      <path d="M12 76H136" className="co-dash" />
      {[24, 44, 64].map((distance, index) => (
        <g key={distance} transform={`translate(${8 + distance} ${60 - index * 21})`}>
          <ellipse rx="7" ry="3" transform="rotate(-25)" className="co-fill" />
          <path d={`M10 0h${distance * 0.8}m-5-4l5 4-5 4`} className="co-line" />
        </g>
      ))}
    </>
  ),
  // 逐级放大的视野
  universe: (
    <>
      <path d="M4 12H60V84H4ZM76 26H112V70H76ZM126 38H144V58H126Z" className="co-line" />
      <path
        d="M27 42H37V54H27ZM37 42L76 26M37 54L76 70M91 45H97V51H91ZM97 45L126 38M97 51L126 58"
        className="co-ink"
      />
      <circle cx="135" cy="48" r="3" className="co-dot" />
    </>
  ),
  // 宇宙膨胀的轮廓：起初极快，随后减速，近几十亿年又加速
  timeline: (
    <>
      <path
        d="M4 48C6 30 14 27 30 25 70 21 100 20 138 8M4 48C6 66 14 69 30 71 70 75 100 76 138 88"
        className="co-line"
      />
      <ellipse cx="138" cy="48" rx="8" ry="40" className="co-fill" />
      <path d="M34 25A5 23 0 0 1 34 71M84 21A6 27 0 0 1 84 75" className="co-dash" />
      <circle cx="4" cy="48" r="3" className="co-dot" />
    </>
  ),
  // 赫罗图：左热右冷，上亮下暗；主序带、右上巨星、左下白矮星
  "stellar-evolution": (
    <>
      <path d="M8 4V90H142" className="co-ink" />
      <path
        d="M20 10C40 34 60 44 82 54S118 72 132 84L126 88C108 76 92 68 74 60S34 42 16 16Z"
        className="co-fill"
      />
      <ellipse
        cx="108"
        cy="26"
        rx="20"
        ry="10"
        transform="rotate(-20 108 26)"
        className="co-line"
      />
      <ellipse cx="42" cy="76" rx="16" ry="4" transform="rotate(14 42 76)" className="co-line" />
      <circle cx="80" cy="57" r="3.5" className="co-dot" />
    </>
  ),
  // 恒星视差：公转轨道两端看同一颗近星，在远方背景上错开
  "distance-ladder": (
    <>
      <ellipse cx="14" cy="48" rx="8" ry="30" className="co-ink" />
      <path d="M14 18L138 80M14 78L138 16" className="co-line" />
      <circle cx="14" cy="48" r="4" className="co-dot" />
      <circle cx="14" cy="18" r="3" className="co-fill" />
      <circle cx="14" cy="78" r="3" className="co-fill" />
      <circle cx="74" cy="48" r="5" className="co-dot" />
      <path d="M138 8V88" className="co-dash" />
    </>
  ),
};

export const cosmologyForm: LandingForm = {
  hero: <DistanceLadder />,
  spine: <ObjectsOnTheRuler />,
  sectionMark: (section) => (
    <svg viewBox="0 0 146 96">{MARKS[section.href.split("/").pop() ?? ""]}</svg>
  ),
};
