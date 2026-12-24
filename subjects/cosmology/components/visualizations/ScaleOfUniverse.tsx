"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

type ScaleObjectSpec = {
  id: string;
  /** The length quoted in `size` and `description`, in metres. */
  meters: number;
  nameCn: string;
  nameEn: string;
  size: string;
  description: string;
  icon: string;
  color: string;
};

type ScaleObject = ScaleObjectSpec & { exponent: number };

const SCALE_OBJECT_SPECS: ScaleObjectSpec[] = [
  {
    id: "planck",
    meters: 1.616e-35,
    nameCn: "普朗克长度",
    nameEn: "Planck Length",
    size: "1.6 × 10⁻³⁵ m",
    description:
      "由基本常数构成的量子引力特征长度，尚非实验确立的最小可测长度。时空在这一尺度如何表现，仍需量子引力理论与检验。",
    icon: "✦",
    color: "#a78bfa",
  },
  {
    id: "proton",
    meters: 1.7e-15,
    nameCn: "质子",
    nameEn: "Proton",
    size: "1.7 × 10⁻¹⁵ m",
    description:
      "原子核的组成部分，含有三个价夸克，以及胶子和夸克海。这里以约两倍电荷半径示意其大小，原子核尺度还取决于核子数量。",
    icon: "●",
    color: "#818cf8",
  },
  {
    id: "atom",
    meters: 1e-10,
    nameCn: "原子",
    nameEn: "Atom",
    size: "1 × 10⁻¹⁰ m",
    description: "物质的基本单位，由原子核和电子云组成。原子的大小约为一亿分之一厘米。",
    icon: "◎",
    color: "#60a5fa",
  },
  {
    id: "dna",
    meters: 2e-9,
    nameCn: "DNA 分子",
    nameEn: "DNA Molecule",
    size: "2 × 10⁻⁹ m",
    description:
      "常见 B 型 DNA 双螺旋的直径约 2 纳米；分子的总长度随碱基对数而变。DNA 是细胞生物的主要遗传物质。",
    icon: "🧬",
    color: "#34d399",
  },
  {
    id: "cell",
    meters: 1e-5,
    nameCn: "细胞",
    nameEn: "Cell",
    size: "1 × 10⁻⁵ m",
    description: "生命的基本单位。典型的人类细胞直径约为 10 微米，包含复杂的分子机器。",
    icon: "⬡",
    color: "#2dd4bf",
  },
  {
    id: "sand",
    meters: 1e-3,
    nameCn: "沙粒",
    nameEn: "Grain of Sand",
    size: "1 × 10⁻³ m",
    description: "以一粒直径约 1 毫米的沙粒为例，由矿物碎片组成，是岩石风化的产物。",
    icon: "·",
    color: "#fbbf24",
  },
  {
    id: "human",
    meters: 1.7,
    nameCn: "人体",
    nameEn: "Human",
    size: "1.7 m",
    description: "成年人的身高约 1.7 米，是日常生活中最熟悉的尺度参考。",
    icon: "☉",
    color: "#f97316",
  },
  {
    id: "mountain",
    meters: 1e4,
    nameCn: "山脉",
    nameEn: "Mountain",
    size: "1 × 10⁴ m",
    description: "地球上的大型山脉高度可达万米级别。珠穆朗玛峰的海拔约 8.8 千米。",
    icon: "▲",
    color: "#ef4444",
  },
  {
    id: "earth",
    meters: 1.2742e7,
    nameCn: "地球",
    nameEn: "Earth",
    size: "1.3 × 10⁷ m",
    description: "地球的直径约 12742 公里，是太阳系中第三颗行星，已知唯一孕育生命的天体。",
    icon: "⊕",
    color: "#3b82f6",
  },
  {
    id: "solar-system",
    meters: 8.98e12,
    nameCn: "太阳系",
    nameEn: "Solar System",
    size: "9 × 10¹² m",
    description:
      "这里选取海王星轨道直径约 60 AU（天文单位）。太阳到海王星约 30 AU，太阳系的小天体和引力影响则延伸得远得多。",
    icon: "◉",
    color: "#f59e0b",
  },
  {
    id: "milky-way",
    meters: 9.46e20,
    nameCn: "银河系",
    nameEn: "Milky Way",
    size: "1 × 10²¹ m",
    description:
      "我们的银河系直径约 10 万光年，包含上千亿颗恒星，具体计数依赖普查与模型，是一个棒旋星系。",
    icon: "✧",
    color: "#8b5cf6",
  },
  {
    id: "observable-universe",
    meters: 8.8e26,
    nameCn: "可观测宇宙",
    nameEn: "Observable Universe",
    size: "8.8 × 10²⁶ m",
    description:
      "由于宇宙在光传播途中持续膨胀，可观测宇宙的共动直径约 930 亿光年——远大于「光速 × 宇宙年龄」给出的值。",
    icon: "◯",
    color: "#ec4899",
  },
];

// Exponents come from the quoted lengths: whole-number exponents put the observable
// universe a full order of magnitude short, so its ratio to the Milky Way read
// 10^5 while the two descriptions (93 billion against 100,000 light-years) give 10^6.
const SCALE_OBJECTS: ScaleObject[] = SCALE_OBJECT_SPECS.map((spec) => ({
  ...spec,
  exponent: Math.log10(spec.meters),
}));

const MIN_EXPONENT = Math.floor(Math.min(...SCALE_OBJECTS.map((obj) => obj.exponent)));
const MAX_EXPONENT = Math.ceil(Math.max(...SCALE_OBJECTS.map((obj) => obj.exponent)));
const EXPONENT_RANGE = MAX_EXPONENT - MIN_EXPONENT;

function formatExponent(exp: number): string {
  const superscripts: Record<string, string> = {
    "0": "⁰",
    "1": "¹",
    "2": "²",
    "3": "³",
    "4": "⁴",
    "5": "⁵",
    "6": "⁶",
    "7": "⁷",
    "8": "⁸",
    "9": "⁹",
  };
  const absExp = Math.abs(exp);
  const digits = String(absExp)
    .split("")
    .map((d) => superscripts[d] ?? d)
    .join("");
  const sign = exp < 0 ? "⁻" : "";
  return `10${sign}${digits} m`;
}

function findClosestObject(exp: number): ScaleObject {
  let closest = SCALE_OBJECTS[0]!;
  let minDist = Infinity;
  for (const obj of SCALE_OBJECTS) {
    const dist = Math.abs(obj.exponent - exp);
    if (dist < minDist) {
      minDist = dist;
      closest = obj;
    }
  }
  return closest;
}

function getVisualSize(exponent: number): number {
  const normalized = (exponent - MIN_EXPONENT) / EXPONENT_RANGE;
  return 32 + normalized * 144;
}

type SliderTrackProps = {
  value: number;
  onChange: (value: number) => void;
};

function SliderTrack({ value, onChange }: SliderTrackProps) {
  const tickList = useId();
  const closest = findClosestObject(value);
  const label = formatExponent(Math.round(value));

  return (
    <div className="w-full">
      <input
        type="range"
        list={tickList}
        min={MIN_EXPONENT}
        max={MAX_EXPONENT}
        step={0.1}
        value={value}
        aria-label="宇宙尺度滑块"
        aria-valuetext={`${label}，接近${closest.nameCn}`}
        className="block h-11 w-full cursor-pointer"
        style={{ accentColor: closest.color }}
        onChange={(event) => onChange(event.currentTarget.valueAsNumber)}
        onKeyDown={(event) => {
          if (event.altKey || event.ctrlKey || event.metaKey) return;
          const step = event.shiftKey ? 5 : 1;
          if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
            event.preventDefault();
            onChange(Math.max(MIN_EXPONENT, value - step));
          } else if (event.key === "ArrowRight" || event.key === "ArrowUp") {
            event.preventDefault();
            onChange(Math.min(MAX_EXPONENT, value + step));
          }
        }}
      />
      <datalist id={tickList}>
        {SCALE_OBJECTS.map((obj) => (
          <option key={obj.id} value={obj.exponent} />
        ))}
      </datalist>
      <div
        aria-hidden="true"
        className="text-fg-muted flex items-baseline justify-between gap-2 text-xs"
      >
        <span>普朗克长度</span>
        <span className="text-fg-primary font-mono">{label}</span>
        <span>可观测宇宙</span>
      </div>
    </div>
  );
}

type DetailCardProps = {
  obj: ScaleObject;
  onClose: () => void;
};

function DetailCard({ obj, onClose }: DetailCardProps) {
  const reduce = usePrefersReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
      transition={{ duration: reduce ? 0 : 0.25 }}
      className="border-border-faint bg-bg-elevated/90 relative mx-auto max-w-md rounded-xl border p-6 backdrop-blur-xl"
    >
      <button
        onClick={onClose}
        className="hover:text-fg-primary text-fg-muted absolute top-1 right-1 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--input-bg)] text-sm transition-colors hover:bg-[var(--hover-bg)]"
        aria-label="关闭"
      >
        ✕
      </button>
      <div className="flex items-start gap-4">
        <div
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl text-2xl"
          style={{ backgroundColor: `${obj.color}20`, color: obj.color }}
        >
          {obj.icon}
        </div>
        <div className="min-w-0">
          <h3 className="text-fg-primary mb-0.5 text-lg font-semibold">{obj.nameCn}</h3>
          <p className="text-fg-muted mb-2 text-xs">{obj.nameEn}</p>
          <p className="mb-3 font-mono text-sm font-medium" style={{ color: obj.color }}>
            {obj.size}
          </p>
          <p className="text-fg-secondary text-sm leading-relaxed">{obj.description}</p>
        </div>
      </div>
    </motion.div>
  );
}

export function ScaleOfUniverse() {
  const reduceMotion = usePrefersReducedMotion();
  const [exponent, setExponent] = useState(0);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const closest = useMemo(() => findClosestObject(exponent), [exponent]);
  const visualSize = useMemo(() => getVisualSize(exponent), [exponent]);

  const nearbyObjects = useMemo(() => {
    const range = 6;
    return SCALE_OBJECTS.filter((obj) => Math.abs(obj.exponent - exponent) <= range).sort(
      (a, b) => Math.abs(a.exponent - exponent) - Math.abs(b.exponent - exponent)
    );
  }, [exponent]);

  const comparisonObjects = SCALE_OBJECTS.filter(
    (obj) => exponent > obj.exponent && exponent - obj.exponent <= 12
  )
    .slice(-4)
    .reverse();

  return (
    <section className="landing-block w-full" aria-labelledby="scale-of-universe-title">
      <h2 id="scale-of-universe-title" className="landing-block__title">
        宇宙尺度
      </h2>
      <p className="landing-block__note">
        拖动滑块，从普朗克长度漫游到可观测宇宙。滑块显示十进数量级，图标大小仅作示意；对象采用各自选定的典型长度。
      </p>

      {/* Visual representation */}
      <div className="relative mb-8 flex h-64 items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.button
            type="button"
            key={closest.id}
            initial={false}
            animate={{ scale: 1, opacity: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { scale: 1.2, opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.35, ease: "easeOut" }}
            className="flex cursor-pointer flex-col items-center gap-3"
            aria-label={`查看${closest.nameCn}详情`}
            onClick={() => setDetailsOpen(true)}
          >
            <span
              className="flex items-center justify-center rounded-full transition-all duration-300 motion-reduce:transition-none"
              style={{
                width: visualSize,
                aspectRatio: "1",
                backgroundColor: `${closest.color}15`,
                border: `2px solid ${closest.color}40`,
                color: closest.color,
                fontSize: `${Math.max(14, visualSize * 0.24)}px`,
              }}
            >
              {closest.icon}
            </span>
            <span className="text-center">
              <span className="text-fg-primary block text-lg font-semibold">{closest.nameCn}</span>
              <span className="block font-mono text-sm" style={{ color: closest.color }}>
                {closest.size}
              </span>
            </span>
          </motion.button>
        </AnimatePresence>
      </div>

      {/* Slider */}
      <div className="mb-8 px-4">
        <SliderTrack value={exponent} onChange={setExponent} />
      </div>

      {/* Nearby objects */}
      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {nearbyObjects.map((obj) => (
          <button
            key={obj.id}
            onClick={() => {
              setDetailsOpen(true);
              setExponent(obj.exponent);
            }}
            className="min-h-11 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors"
            style={{
              borderColor: obj.id === closest.id ? `${obj.color}60` : "var(--color-border-faint)",
              backgroundColor: obj.id === closest.id ? `${obj.color}15` : "var(--color-bg-near)",
              color: obj.id === closest.id ? obj.color : "var(--color-fg-muted)",
            }}
          >
            {obj.icon} {obj.nameCn}
          </button>
        ))}
      </div>

      {/* Size comparison */}
      {comparisonObjects.length > 0 && (
        <div className="border-border-faint bg-bg-near mx-auto mb-8 max-w-lg rounded-xl border p-4">
          <p className="text-fg-muted mb-3 text-xs">数量级对比</p>
          <div className="space-y-2">
            {comparisonObjects.map((obj) => {
              const ratio = exponent - obj.exponent;
              return (
                <div key={obj.id} className="flex items-center gap-3 text-sm">
                  <span className="text-fg-muted w-20 shrink-0 text-right">{obj.nameCn}</span>
                  <div className="bg-bg-elevated h-2 flex-1 overflow-hidden rounded-full">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: obj.color }}
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.max(2, 100 - ratio * 8)}%` }}
                      transition={{ duration: reduceMotion ? 0 : 0.4 }}
                    />
                  </div>
                  <span className="text-fg-muted w-24 font-mono text-xs">
                    约 10<sup>{ratio.toFixed(1)}</sup> 倍（尺度）
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Detail card */}
      <AnimatePresence>
        {detailsOpen && <DetailCard obj={closest} onClose={() => setDetailsOpen(false)} />}
      </AnimatePresence>

      <p className="text-fg-muted mt-4 text-xs leading-relaxed">
        尺度参考：
        <a
          className="underline"
          href="https://www.nigms.nih.gov/biobeat/2023/12/science-snippet-zooming-in-on-nanoparticles"
          target="_blank"
          rel="noopener noreferrer"
        >
          NIH：DNA 直径
        </a>
        ；
        <Link
          className="underline"
          href="/cosmology/knowledge-base/宇宙学基础--共动距离与宇宙学红移"
        >
          宇宙距离定义
        </Link>
        。
      </p>
      {/* Legend */}
      <div className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {SCALE_OBJECTS.map((obj) => (
          <button
            key={obj.id}
            onClick={() => {
              setExponent(obj.exponent);
              setDetailsOpen(true);
            }}
            className="border-border-faint bg-bg-near hover:border-border-strong rounded-lg border p-2 text-left transition-colors"
          >
            <div className="flex items-center gap-2">
              <span style={{ color: obj.color }}>{obj.icon}</span>
              <span className="text-fg-secondary truncate text-xs">{obj.nameCn}</span>
            </div>
            <p className="text-fg-muted mt-1 text-xs">{obj.size}</p>
          </button>
        ))}
      </div>
    </section>
  );
}
