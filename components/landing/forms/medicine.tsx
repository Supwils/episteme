import Link from "next/link";
import type { LandingForm } from "./types";

/**
 * Fatal attacks by day of onset, 19 August to 30 September 1854, from the table in
 * John Snow, "On the Mode of Communication of Cholera" (2nd ed., 1855). A further
 * 45 attacks have no recorded date; together they make his 616 deaths.
 */
const ATTACKS = [
  1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 8, 56, 143, 116, 54, 46, 36, 20, 28, 12, 11, 5, 5, 1, 3, 0, 1, 4,
  2, 3, 0, 0, 2, 1, 1, 1, 1, 1, 1, 0, 0, 0,
];
const TOP = 150;
const PUMP_HANDLE_DAY = 20;

const column = (day: number) => `${(day / ATTACKS.length) * 100}%`;
const height = (count: number) => `${(count / TOP) * 100}%`;

/** Bars touch, as in every epidemic curve: the horizontal axis is continuous time. */
const bars = ATTACKS.map((count, day) =>
  count ? `M${day} ${TOP}V${TOP - count}H${day + 1}V${TOP}` : ""
).join("");

const DATES = [
  { day: 0, label: "8 月 19 日" },
  { day: 13, label: "9 月 1 日" },
  { day: 20, label: "9 月 8 日" },
  { day: 27, label: "15 日" },
  { day: 34, label: "22 日" },
  { day: 41, label: "29 日" },
];

const epidemicCurve = (
  <figure className="epi-curve">
    <div
      className="epi-curve__plot"
      role="img"
      aria-label="1854 年伦敦宽街霍乱的流行曲线。8 月 31 日起病例骤增，9 月 1 日有 143 名后来死亡的人发病，9 月 2 日 116 名，此后逐日减少。9 月 8 日取下水泵手柄时，每天发病的人数已降到 12 名。"
    >
      {[50, 100, 150].map((count) => (
        <span key={count} className="epi-curve__grid" style={{ bottom: height(count) }}>
          {count === 150 ? "150 人" : count}
        </span>
      ))}
      <svg viewBox={`0 0 ${ATTACKS.length} ${TOP}`} preserveAspectRatio="none">
        <path d={bars} />
      </svg>
      <span className="epi-curve__peak" style={{ left: column(14), bottom: height(143) }}>
        9 月 1 日，143 人发病
      </span>
      <span className="epi-curve__event" style={{ left: column(PUMP_HANDLE_DAY + 0.5) }}>
        9 月 8 日，水泵手柄被取下
      </span>
      {DATES.map(({ day, label }) => (
        <span key={day} className="epi-curve__date" style={{ left: column(day) }}>
          {label}
        </span>
      ))}
    </div>
    <figcaption>
      <Link href="/medicine/events/snow-cholera-broad-street" prefetch={false}>
        图 1　1854 年伦敦宽街霍乱，按发病日期统计后来死亡的人
      </Link>
      <small>数据取自约翰·斯诺 1855 年的报告，共 616 人，其中 45 人发病日期不详，没有画入。</small>
    </figcaption>
  </figure>
);

export const medicineForm: LandingForm = { hero: epidemicCurve };
