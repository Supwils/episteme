"use client";

import { useState } from "react";
import Link from "next/link";
import { cosmologicalDistances, EXAMPLE_REDSHIFT, MEGAPARSEC_KM } from "./cosmological-distance";

interface DistanceRung {
  id: string;
  name: string;
  nameEn: string;
  method: string;
  range: string;
  rangeKm: number;
  description: string;
  example: string;
}

const DISTANCE_RUNGS: DistanceRung[] = [
  {
    id: "radar",
    name: "雷达测距",
    nameEn: "Radar Ranging",
    method: "发射雷达信号，测量反射时间",
    range: "太阳系内（示例约 10 AU）",
    rangeKm: 1.5e9,
    description: "向行星或小行星发射雷达脉冲，测量信号往返时间。已知光速 c，距离 d = ct/2。",
    example: "金星最近距离: ~0.28 AU",
  },
  {
    id: "parallax",
    name: "视差法",
    nameEn: "Stellar Parallax",
    method: "地球公转产生的基线三角测量",
    range: "银河系内（示例 1 万光年）",
    rangeKm: 9.46e16,
    description:
      "比较地球轨道两端、相隔约 2 AU 的观测。年周视差 p 是总摆动的一半，对应 1 AU；距离 d（pc）= 1/p（角秒），1 pc 约合 3.26 光年。",
    example: '比邻星: 1.3 pc (视差 0.77")',
  },
  {
    id: "cepheid",
    name: "造父变星",
    nameEn: "Cepheid Variables",
    method: "周光关系——脉动周期→绝对星等",
    range: "近邻星系（示例 1 亿光年）",
    rangeKm: 9.46e20,
    description:
      "造父变星具有可校准的周光关系。测量周期，并处理金属丰度、尘埃和拥挤效应后，可由本征与表观亮度估计距离。",
    example: "仙女座星系中的造父变星",
  },
  {
    id: "trgb",
    name: "TRGB 法",
    nameEn: "Tip of RGB",
    method: "红巨星支顶端——标准烛光",
    range: "近邻星系（示例 1 亿光年）",
    rangeKm: 9.46e20,
    description:
      "选定波段和恒星族群后，红巨星支顶端的光度函数截断边缘可作标准烛光；仍需校准零点、颜色与金属丰度，不能假设所有星系完全相同。",
    example: "用于校准哈勃常数",
  },
  {
    id: "tully-fisher",
    name: "塔利-费舍尔",
    nameEn: "Tully-Fisher",
    method: "星系旋转速度→光度",
    range: "星系团等（示例 3 亿光年）",
    rangeKm: 2.84e21,
    description: "螺旋星系的旋转速度与其本征光度存在相关性。测量旋转速度可推算距离。",
    example: "适用于螺旋星系",
  },
  {
    id: "ia-supernova",
    name: "Ia 型超新星",
    nameEn: "Type Ia Supernovae",
    method: "光变形状与颜色等校正后的标准烛光",
    range: "远方星系（示例光度距离 100 亿光年）",
    rangeKm: 9.46e22,
    description:
      "Ia 型超新星来自白矮星的热核爆炸，前身通道不唯一，也非全部达到同一质量。峰值亮度经过光变形状、颜色等标准化后，才适合统计测距。",
    example: "1998年发现宇宙加速膨胀",
  },
  {
    id: "redshift",
    name: "红移",
    nameEn: "Cosmological Redshift",
    method: "结合宇宙学模型，由 z 计算距离",
    range: `宇宙学尺度（示例 z = ${EXAMPLE_REDSHIFT} 的光度距离）`,
    rangeKm: cosmologicalDistances(EXAMPLE_REDSHIFT).luminosityMpc * MEGAPARSEC_KM,
    description:
      "低红移下可近似用 cz ≈ H₀d，但要考虑本动速度。高红移距离需要宇宙膨胀史 H(z) 及距离定义，不能直接套用 d = cz/H₀。",
    example: "同一 z 的光度距离与共动距离不同",
  },
];

function formatDistance(km: number): string {
  if (km < 1e12) return `${(km / 1e8).toFixed(0)} 亿公里`;
  const tenThousands = Math.round(km / 9.461e12 / 1e4);
  // 9.46e20 km is written as a hundred million light-years, not 9,999 万.
  return tenThousands < 9500
    ? `${tenThousands} 万光年`
    : `${Math.round(tenThousands / 1e4)} 亿光年`;
}

interface CosmicDistanceLadderProps {
  className?: string;
  calculatorLink?: string;
}

const LOG_MIN = Math.log10(DISTANCE_RUNGS[0]!.rangeKm);
const LOG_MAX = Math.log10(DISTANCE_RUNGS.at(-1)!.rangeKm);

/** Share of the track, on a log scale. The nearest rung keeps a visible stub. */
function barWidth(km: number): string {
  const share = (Math.log10(km) - LOG_MIN) / (LOG_MAX - LOG_MIN);
  return `${(4 + share * 96).toFixed(1)}%`;
}

const SOURCES = [
  { href: "https://arxiv.org/abs/2112.04510", label: "Riess 等（2022）" },
  { href: "https://arxiv.org/abs/1907.05922", label: "Freedman 等（2019）" },
  { href: "https://arxiv.org/abs/astro-ph/9905116", label: "Hogg（距离定义）" },
];

export function CosmicDistanceLadder({ className, calculatorLink }: CosmicDistanceLadderProps) {
  const [selectedId, setSelectedId] = useState(DISTANCE_RUNGS[0]!.id);
  const selected = DISTANCE_RUNGS.find((rung) => rung.id === selectedId)!;

  return (
    <div className={className}>
      <p className="text-fg-secondary mb-4 max-w-3xl text-sm leading-relaxed">
        横条越长，示例距离越远。刻度取对数，每长一截就远了许多倍。各方法的有效范围随目标、仪器与精度要求变化，这里只选一个示例尺度。
      </p>
      {calculatorLink && (
        <Link
          href={calculatorLink}
          className="text-fg-primary mb-4 inline-flex min-h-11 items-center text-sm underline underline-offset-4"
        >
          用同一个红移比较三种距离 →
        </Link>
      )}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-10">
        <div role="group" aria-label="测距方法" className="border-border-subtle border-t">
          {DISTANCE_RUNGS.map((rung) => (
            <button
              key={rung.id}
              type="button"
              aria-pressed={rung.id === selectedId}
              onClick={() => setSelectedId(rung.id)}
              className="group border-border-subtle aria-pressed:bg-bg-elevated hover:bg-bg-elevated grid w-full grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 border-b px-3 py-3 text-left transition-colors sm:grid-cols-[7rem_minmax(0,1fr)_9rem]"
            >
              <span className="text-fg-primary text-base font-medium">{rung.name}</span>
              <span
                aria-hidden="true"
                className="bg-border-faint order-last col-span-2 h-1.5 sm:order-none sm:col-span-1"
              >
                <span
                  className="bg-fg-muted group-aria-pressed:bg-brass block h-full transition-colors"
                  style={{ width: barWidth(rung.rangeKm) }}
                />
              </span>
              <span className="text-fg-secondary text-right text-sm tabular-nums">
                {formatDistance(rung.rangeKm)}
              </span>
            </button>
          ))}
        </div>

        <div aria-live="polite">
          <h3 className="font-display text-fg-primary text-xl font-semibold">{selected.name}</h3>
          <p lang="en" className="text-fg-muted text-sm">
            {selected.nameEn}
          </p>
          <p className="text-fg-secondary mt-3 text-base leading-relaxed">{selected.description}</p>
          <dl className="mt-4 space-y-3 text-sm">
            {[
              { term: "怎样测量", value: selected.method },
              { term: "用在哪里", value: selected.range },
              { term: "例子", value: selected.example },
            ].map(({ term, value }) => (
              <div key={term}>
                <dt className="text-fg-muted">{term}</dt>
                <dd className="text-fg-primary mt-0.5">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <p className="text-fg-muted mt-6 max-w-3xl text-sm leading-relaxed">
        造父变星与 TRGB 可并行校准超新星。高红移处标注光度距离，不能把它当作光行时间乘光速。来源：
        {SOURCES.map(({ href, label }, index) => (
          <span key={href}>
            {index > 0 && "、"}
            <a className="underline" href={href} target="_blank" rel="noopener noreferrer">
              {label}
            </a>
          </span>
        ))}
        。
      </p>
    </div>
  );
}
