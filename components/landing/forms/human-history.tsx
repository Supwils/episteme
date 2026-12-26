import type { CSSProperties } from "react";
import Link from "next/link";
import { EVENT_CATALOG } from "@/content/human-history/data/generated/event-catalog.js";
import { FIGURE_CATALOG } from "@/content/human-history/data/generated/figure-catalog.js";
import type { LandingForm } from "./types";

/**
 * After Joseph Priestley's Chart of Biography (1765) and New Chart of History
 * (1769): one even scale of years, one line per life or state, places stacked
 * so that reading straight down shows who lived at the same moment, and dots
 * where a date is uncertain.
 */
const FROM = -800;
const TO = 2000;
const KB = "/human-history/knowledge";

type State = {
  name: string;
  from: number;
  to: number;
  /** Knowledge-base slug; states without an article are drawn but not linked. */
  slug?: string;
  /** Which ends are approximate. */
  about?: "from" | "to" | "both";
};

const REGIONS: { place: string; lanes: State[][] }[] = [
  {
    place: "东亚",
    lanes: [
      [
        { name: "春秋战国", from: -770, to: -221, slug: "古典时期--亚洲--春秋战国" },
        { name: "秦汉", from: -221, to: 220, slug: "古典时期--亚洲--秦汉帝国" },
        { name: "唐", from: 618, to: 907, slug: "中世纪--亚洲--唐朝" },
        { name: "宋", from: 960, to: 1279, slug: "中世纪--亚洲--宋朝" },
        { name: "明", from: 1368, to: 1644 },
        { name: "清", from: 1644, to: 1912 },
      ],
      [{ name: "蒙古帝国与元", from: 1206, to: 1368, slug: "中世纪--亚洲--蒙古帝国" }],
    ],
  },
  {
    place: "南亚与东南亚",
    lanes: [
      [
        { name: "孔雀", from: -321, to: -185, about: "from" },
        { name: "笈多", from: 320, to: 550, about: "both", slug: "古典时期--亚洲--笈多王朝" },
        { name: "德里苏丹国", from: 1206, to: 1526 },
        { name: "莫卧儿", from: 1526, to: 1857, slug: "近代--亚洲--莫卧儿帝国" },
      ],
      [{ name: "吴哥", from: 802, to: 1431, about: "to", slug: "中世纪--亚洲--吴哥王朝" }],
    ],
  },
  {
    place: "西亚",
    lanes: [
      [
        { name: "波斯", from: -550, to: -330, slug: "古典时期--亚洲--波斯帝国" },
        { name: "帕提亚", from: -247, to: 224 },
        { name: "萨珊", from: 224, to: 651 },
        { name: "阿拔斯", from: 750, to: 1258, slug: "中世纪--伊斯兰黄金时代" },
        { name: "奥斯曼", from: 1299, to: 1922, slug: "近代--奥斯曼帝国" },
      ],
    ],
  },
  {
    place: "欧洲与地中海",
    lanes: [
      [
        { name: "罗马", from: -509, to: 476, slug: "古典时期--欧洲--罗马共和国与帝国" },
        { name: "神圣罗马帝国", from: 962, to: 1806 },
      ],
      [
        { name: "拜占庭", from: 330, to: 1453, slug: "中世纪--欧洲--拜占庭帝国" },
        { name: "俄罗斯帝国", from: 1721, to: 1917, slug: "近代--俄罗斯帝国" },
      ],
    ],
  },
  {
    place: "非洲",
    lanes: [
      [
        { name: "库施", from: -800, to: 350, about: "to", slug: "古典时期--非洲--库施王国" },
        { name: "大津巴布韦", from: 1200, to: 1450, about: "both", slug: "非洲--大津巴布韦" },
        { name: "桑海", from: 1464, to: 1591, about: "from", slug: "非洲--桑海帝国" },
      ],
      [
        {
          name: "阿克苏姆",
          from: 100,
          to: 940,
          about: "both",
          slug: "古典时期--非洲--阿克苏姆王国",
        },
        { name: "马里", from: 1235, to: 1600, about: "both", slug: "中世纪--非洲--马里帝国" },
      ],
    ],
  },
  {
    place: "美洲",
    lanes: [
      [
        { name: "玛雅古典期", from: 250, to: 900, about: "both", slug: "美洲--玛雅文明" },
        { name: "印加", from: 1438, to: 1533, about: "from", slug: "美洲--印加帝国" },
      ],
      [
        {
          name: "特奥蒂瓦坎",
          from: -100,
          to: 550,
          about: "both",
          slug: "古典时期--美洲--特奥蒂瓦坎",
        },
        { name: "阿兹特克", from: 1428, to: 1521, about: "from", slug: "美洲--阿兹特克帝国" },
      ],
    ],
  },
];

const year = (value: number) => (value < 0 ? `前${-value}` : `${value}`);
const at = (value: number) => ((value - FROM) / (TO - FROM)) * 100;
const place = (from: number, to: number) =>
  ({
    "--x": `${at(from).toFixed(2)}%`,
    "--w": `${(at(to) - at(from)).toFixed(2)}%`,
  }) as CSSProperties;

/**
 * A name wider than its bar at the chart's narrowest goes beside it: after the bar,
 * or before it when the right edge or the next state leaves no room.
 */
function labelSide({ name, from, to }: State, next?: State) {
  const width = name.length * 13 + 8;
  if ((to - from) * 0.27 >= width) return undefined;
  const room = next ? (next.from - to) * 0.27 : Infinity;
  return to > 1800 || room < width + 10 ? "before" : "after";
}

function StateBar({ state, next }: { state: State; next?: State }) {
  const { name, from, to, about, slug } = state;
  const approx = (end: "from" | "to") => (about === end || about === "both" ? "约" : "");
  const start = from === FROM ? "更早" : `${approx("from")}${year(from)}`;
  const label = `${name}，${start}—${approx("to")}${year(to)}年`;
  const bar = { className: "chart__bar", "data-about": about, title: label };
  return (
    <li style={place(from, to)} data-label={labelSide(state, next)}>
      {slug ? (
        <Link
          {...bar}
          href={`${KB}/${encodeURIComponent(slug)}`}
          prefetch={false}
          aria-label={label}
        >
          <span>{name}</span>
        </Link>
      ) : (
        <span {...bar}>
          <span>{name}</span>
        </span>
      )}
    </li>
  );
}

const CENTURY_LABELS = [-500, 1, 500, 1000, 1500, 2000];

function ChartOfHistory() {
  return (
    <figure className="chart">
      <div className="chart__scroll" role="group" aria-label="同一把年尺上的各地政权" tabIndex={0}>
        <div className="chart__sheet">
          <div className="chart__axis" aria-hidden="true">
            {CENTURY_LABELS.map((value) => (
              <span key={value} style={place(value, value)}>
                {value === 1 ? "公元元年" : year(value)}
              </span>
            ))}
          </div>
          {REGIONS.map((region) => (
            <div key={region.place} className="chart__region">
              <span className="chart__place">{region.place}</span>
              <div className="chart__lanes">
                {region.lanes.map((lane, index) => (
                  <ul key={index} aria-label={region.place}>
                    {lane.map((state, position) => (
                      <StateBar key={state.name} state={state} next={lane[position + 1]} />
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <figcaption>
        横看是一个政权的起止，竖看是同一时刻的各地。圆点表示年代只有约数。画法取自普里斯特利 1769
        年的《新历史年表》。
      </figcaption>
    </figure>
  );
}

/* The learning spine on one linear ruler, 42000 BCE to 2000 CE. Dates follow the five articles. */
const RULER = { from: -42000, to: 2000 };
const TOPICS: [number, number][] = [
  [-40000, -40000],
  [-10000, -4500],
  [-200, 1450],
  [1501, 1866],
  [1945, 1975],
];
const onRuler = (value: number) =>
  Math.round(((value - RULER.from) / (RULER.to - RULER.from)) * 10000) / 10;

function LongRuler() {
  return (
    <div className="ruler">
      <p className="ruler__note">
        这把尺每一段都一样长。后三题挤在最右边的两千多年里，上面的年表也只画了这一小段。
      </p>
      <div className="ruler__labels" aria-hidden="true">
        {[-40000, -30000, -20000, -10000].map((value) => (
          <span key={value} style={{ insetInlineStart: `${onRuler(value) / 10}%` }}>
            前{-value / 10000}万年
          </span>
        ))}
        <span data-end="">今天</span>
      </div>
      <svg viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
        <path
          className="ruler__ticks"
          d={Array.from(
            { length: 45 },
            (_, i) => `M${onRuler(-42000 + i * 1000)} 0v${i % 10 === 2 ? 14 : 7}`
          ).join("")}
        />
        <path className="ruler__near" d={`M${onRuler(FROM)} 0H1000`} />
        {TOPICS.map(([from, to], index) => (
          <path
            key={from}
            className="ruler__lead"
            d={`M${onRuler(from)} 20H${onRuler(to)}M${(onRuler(from) + onRuler(to)) / 2} 20L${index * 200} 100`}
          />
        ))}
      </svg>
    </div>
  );
}

/** Each life takes the first free lane, so the crowding shows as height. */
function lifelines() {
  const lives = (FIGURE_CATALOG as { birth: number; death: number | null }[])
    .filter((life) => life.birth >= FROM)
    .sort((a, b) => a.birth - b.birth);
  const ends: number[] = [];
  let path = "";
  for (const { birth, death } of lives) {
    const end = Math.min(death ?? TO, TO);
    if (end <= birth) continue;
    const free = ends.findIndex((last) => last + 12 < birth);
    const lane = free < 0 ? ends.length : free;
    ends[lane] = end;
    path += `M${birth - FROM} ${lane * 4 + 2}h${end - birth}`;
  }
  return { path, lanes: ends.length };
}

function eventTicks(): string {
  return (EVENT_CATALOG as { year: number }[])
    .filter((event) => event.year >= FROM && event.year <= TO)
    .map((event) => `M${event.year - FROM} 0v100`)
    .join("");
}

function Strip({ path, height, note }: { path: string; height: number; note: string }) {
  return (
    <>
      <span className="strip__key">{note}</span>
      <svg className="strip" viewBox={`0 0 ${TO - FROM} ${height}`} preserveAspectRatio="none">
        <path d={path} />
      </svg>
      <span className="strip__axis">
        {["前800", "公元元年", "1000", "2000"].map((label) => (
          <span key={label}>{label}</span>
        ))}
      </span>
    </>
  );
}

export const humanHistoryForm: LandingForm = {
  hero: <ChartOfHistory />,
  spine: <LongRuler />,
  sectionMark: (section) => {
    if (section.href.endsWith("/timeline")) {
      return <Strip path={eventTicks()} height={100} note="一条竖线是一件事" />;
    }
    if (section.href.endsWith("/figures")) {
      const { path, lanes } = lifelines();
      return <Strip path={path} height={lanes * 4} note="一条横线是一个人的一生" />;
    }
    return null;
  },
};
