import Link from "next/link";
import { DOMAIN_SHORT_NAME } from "@/lib/domain-short-name";
import { SearchQueryInput } from "@/components/search/SearchQueryInput";
import { SITE_TOTALS } from "@/lib/site-stats";
import { SITE_DOMAIN_COUNT_TEXT } from "@/lib/site-copy";
import { formatChineseCount } from "@/lib/format-count";
import { pigmentVar } from "@/lib/design/palette";
import { DOMAINS } from "@/lib/data";
import {
  CLUSTER_ARCS,
  CORE_RADIUS,
  DOMAIN_WEDGES,
  annularSectorPath,
  domainWedge,
  levelBand,
  levelRadius,
  polarToXY,
} from "@/lib/knowledge-geometry";
import type { KnowledgeLevel } from "@/lib/knowledge-levels";
import {
  astrolabeConfluences,
  astrolabeReadout,
  type AstrolabeReadout,
  type AstrolabeConfluence,
} from "@/lib/astrolabe";
import { AstrolabeController } from "./AstrolabeController";

/** Normalized geometry × SCALE = SVG user units; the ring's rim sits at 100. */
const SCALE = 100;
const VIEW = 124;
const ARC = { inner: 1.045, outer: 1.065 };
const NAME_RADIUS = 1.145;
const fmt = (value: number) => Number((value * SCALE).toFixed(2));
const TITLE_BY_DOMAIN = new Map<string, string>(DOMAINS.map((d) => [d.id, d.title]));

const OPENING_QUESTIONS = [
  {
    question: "硬币会记住上次的结果吗？",
    path: "/mathematics/concepts/probability",
    section: "连续五次正面-究竟告诉了我们什么",
  },
  {
    question: "为什么更相信支持自己的证据？",
    path: "/psychology/phenomena/confirmation-bias",
    section: "心理机制",
  },
  {
    question: "知道自己不知道，有什么用？",
    path: "/philosophy/thinkers/socrates",
    section: "3-我知道我什么都不知道",
  },
];

function tickPath(): string {
  const parts: string[] = [];
  for (let deg = 0; deg < 360; deg += 5) {
    const a = polarToXY(deg, 1);
    const b = polarToXY(deg, deg % 15 === 0 ? 1.03 : 1.015);
    parts.push(`M${fmt(a.x)} ${fmt(a.y)}L${fmt(b.x)} ${fmt(b.y)}`);
  }
  return parts.join("");
}

const LEVELS: readonly KnowledgeLevel[] = [1, 2, 3, 4, 5];

function bandMiddle(level: KnowledgeLevel): number {
  const band = levelBand(level);
  return (band.inner + band.outer) / 2;
}

function Dial({ selected, confluences }: { selected: string; confluences: AstrolabeConfluence[] }) {
  return (
    <svg
      viewBox={`${-VIEW} ${-VIEW} ${VIEW * 2} ${VIEW * 2}`}
      className="astrolabe__svg"
      role="group"
      aria-label={`格致仪：${SITE_DOMAIN_COUNT_TEXT}个学科按${formatChineseCount(CLUSTER_ARCS.length)}簇排成一圈，半径是认知层级，外圈 L1 直觉启蒙，靠近圆心 L5 综合前沿`}
    >
      <g className="astrolabe__disc">
        <g className="astrolabe__rings" aria-hidden="true">
          {LEVELS.map((level, i) => (
            <circle
              key={level}
              r={fmt(levelRadius(level))}
              pathLength={1}
              style={{ ["--i" as string]: i }}
            />
          ))}
          <circle r={fmt(CORE_RADIUS)} pathLength={1} style={{ ["--i" as string]: 5 }} />
          {LEVELS.map((level) => (
            <text key={level} y={-fmt(bandMiddle(level))} className="astrolabe__level">
              L{level}
            </text>
          ))}
        </g>
        <path d={tickPath()} className="astrolabe__ticks" aria-hidden="true" />

        {CLUSTER_ARCS.map((arc) => (
          <path
            key={arc.cluster}
            d={annularSectorPath(arc.startDeg, arc.endDeg, ARC.inner, ARC.outer, SCALE)}
            fill={pigmentVar(arc.cluster)}
            aria-hidden="true"
          />
        ))}

        {DOMAIN_WEDGES.map((wedge) => {
          const title = TITLE_BY_DOMAIN.get(wedge.domain) ?? wedge.domain;
          const isSelected = wedge.domain === selected;
          return (
            <a
              key={wedge.domain}
              href={`/${wedge.domain}`}
              className={isSelected ? "astrolabe__wedge is-selected" : "astrolabe__wedge"}
              data-wedge={wedge.domain}
              aria-label={title}
              style={{ ["--wedge-pigment" as string]: pigmentVar(wedge.cluster) }}
            >
              <title>{title}</title>
              <path d={annularSectorPath(wedge.startDeg, wedge.endDeg, CORE_RADIUS, 1, SCALE)} />
            </a>
          );
        })}

        <g aria-hidden="true">
          {DOMAIN_WEDGES.map((wedge) => (
            <g
              key={wedge.domain}
              className={
                wedge.domain === selected ? "astrolabe__spine is-selected" : "astrolabe__spine"
              }
              data-spine={wedge.domain}
              style={{ ["--wedge-pigment" as string]: pigmentVar(wedge.cluster) }}
            >
              {LEVELS.map((level) => {
                const point = polarToXY(wedge.centerDeg, bandMiddle(level));
                return <circle key={level} cx={fmt(point.x)} cy={fmt(point.y)} r={1.3} />;
              })}
            </g>
          ))}
        </g>

        <g aria-hidden="true">
          {DOMAIN_WEDGES.map((wedge) => {
            const point = polarToXY(wedge.centerDeg, NAME_RADIUS);
            return (
              <text
                key={wedge.domain}
                x={fmt(point.x)}
                y={fmt(point.y)}
                className={
                  wedge.domain === selected ? "astrolabe__name is-selected" : "astrolabe__name"
                }
                data-spine={wedge.domain}
                style={{ ["--wedge-ink" as string]: pigmentVar(wedge.cluster, "ink") }}
              >
                {DOMAIN_SHORT_NAME[wedge.domain]}
              </text>
            );
          })}
        </g>

        {confluences.map((confluence) => {
          const point = polarToXY(confluence.angleDeg, CORE_RADIUS * 0.55);
          return (
            <a
              key={confluence.id}
              href={`/knowledge-confluence/${confluence.id}`}
              className="astrolabe__confluence"
              aria-label={`知识汇流：${confluence.title}`}
              tabIndex={-1}
            >
              <title>{`知识汇流：${confluence.title}`}</title>
              <circle cx={fmt(point.x)} cy={fmt(point.y)} r={2.4} />
            </a>
          );
        })}
      </g>

      <g className="astrolabe__rule" aria-hidden="true">
        <line x1={0} y1={-4} x2={0} y2={-fmt(1.04)} />
        <path d={`M0 ${-fmt(1.075)}L-2.4 ${-fmt(1.035)}L2.4 ${-fmt(1.035)}Z`} />
        <circle cy={-fmt(0.62)} r={3.4} className="astrolabe__handle" />
      </g>
      <circle r={2} className="astrolabe__pivot" aria-hidden="true" />
    </svg>
  );
}

/**
 * 首页格致仪（E4）。星盘在服务端从 DOMAINS 与知识几何画出来：无 JS 时是一张
 * 可读的图，22 个扇区都是学科链接，读数面板显示默认学科。水合后
 * `AstrolabeController` 只接管选择状态（照准规角度、面板内容），不重画 SVG。
 */
export function Astrolabe({ selected }: { selected: string }) {
  const confluences = astrolabeConfluences();
  const initial: AstrolabeReadout = astrolabeReadout(selected);
  const domains = DOMAIN_WEDGES.map((wedge) => ({
    id: wedge.domain,
    title: TITLE_BY_DOMAIN.get(wedge.domain) ?? wedge.domain,
  }));

  return (
    <section className="astrolabe" aria-labelledby="home-title">
      <div className="astrolabe__body">
        <div className="astrolabe__copy">
          <header className="astrolabe__intro">
            <h1 id="home-title" className="astrolabe__title">
              读懂这个世界
            </h1>
            <p className="astrolabe__lead">
              从 {SITE_TOTALS.domains} 个学科、{SITE_TOTALS.articles.toLocaleString("en-US")}{" "}
              篇文章里找答案。
            </p>
            <form
              role="search"
              aria-label="搜索知识图册"
              action="/search"
              className="astrolabe-search"
            >
              <label htmlFor="home-query" className="sr-only">
                搜索概念或文章原文
              </label>
              <SearchQueryInput
                type="search"
                name="q"
                id="home-query"
                placeholder="搜索概念或文章原文"
                enterKeyHint="search"
              />
              <button type="submit">搜索</button>
            </form>
            <nav className="astrolabe__questions" aria-label="从一个问题开始">
              <p>没想好？从一个问题开始：</p>
              <ul>
                {OPENING_QUESTIONS.map(({ question, path, section }) => (
                  <li key={path}>
                    <Link href={`${path}#${section}`}>{question}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          </header>
        </div>
        <AstrolabeController
          initial={initial}
          initialAim={domainWedge(selected).centerDeg}
          domains={domains}
          dial={<Dial selected={selected} confluences={confluences} />}
        />
      </div>
    </section>
  );
}
