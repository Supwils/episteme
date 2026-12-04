"use client";

import { useId, useState } from "react";
import { SVG_LAB_BUTTON_CLASS, SvgFocusRect } from "@/components/domain/SvgLabFocusRing";

type Sector =
  | "households"
  | "firms"
  | "product-market"
  | "factor-market"
  | "government"
  | "financial";

interface SectorInfo {
  id: Sector;
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  description: string;
  details: string[];
}

const SVG_W = 700;
const SVG_H = 420;

const SECTORS: SectorInfo[] = [
  {
    id: "households",
    label: "家庭",
    x: 100,
    y: 180,
    w: 140,
    h: 100,
    color: "#6bae8a",
    description: "消费支出的来源，生产要素（劳动、资本、土地）的供给者",
    details: [
      "提供劳动、资本、土地",
      "获得工资、利润、租金",
      "消费支出 → 产品市场",
      "储蓄 → 金融市场",
      "纳税 → 政府",
    ],
  },
  {
    id: "firms",
    label: "企业",
    x: 460,
    y: 180,
    w: 140,
    h: 100,
    color: "#d47850",
    description: "产品与服务的生产者，雇佣生产要素并支付报酬",
    details: [
      "生产商品和服务",
      "雇佣劳动、使用资本",
      "产品 → 产品市场",
      "支付要素报酬 → 要素市场",
      "投资 ← 金融市场",
    ],
  },
  {
    id: "product-market",
    label: "产品市场",
    x: 280,
    y: 60,
    w: 140,
    h: 60,
    color: "#e8a840",
    description: "家庭购买商品和服务的市场，企业出售产品获得收入",
    details: ["家庭消费支出流入", "企业产品流出", "供需决定价格", "消费者剩余 + 生产者剩余"],
  },
  {
    id: "factor-market",
    label: "要素市场",
    x: 280,
    y: 340,
    w: 140,
    h: 60,
    color: "#5a9ad8",
    description: "劳动、资本、土地等生产要素的交易市场",
    details: ["企业购买生产要素", "家庭提供劳动/资本", "工资由供需决定", "边际生产力决定要素价格"],
  },
  {
    id: "government",
    label: "政府",
    x: 280,
    y: 200,
    w: 140,
    h: 60,
    color: "#a88adf",
    description: "征税、提供公共品、转移支付，调节经济运行",
    details: [
      "征收税收（家庭 + 企业）",
      "政府购买商品和服务",
      "转移支付给家庭",
      "提供公共品与基础设施",
    ],
  },
  {
    id: "financial",
    label: "金融市场",
    x: 520,
    y: 60,
    w: 140,
    h: 60,
    color: "#56b6c2",
    description: "储蓄转化为投资的中介，连接家庭储蓄与企业投资",
    details: ["家庭储蓄流入", "企业贷款/投资流出", "利率调节资金供需", "股票、债券、银行"],
  },
];

interface FlowArrow {
  from: Sector;
  to: Sector;
  label: string;
  color: string;
  offsetX?: number;
  offsetY?: number;
}

const FLOWS: FlowArrow[] = [
  { from: "households", to: "product-market", label: "消费支出", color: "#6bae8a", offsetX: -20 },
  { from: "product-market", to: "firms", label: "销售收入", color: "#e8a840", offsetX: -20 },
  { from: "firms", to: "factor-market", label: "要素成本", color: "#d47850", offsetX: 20 },
  {
    from: "factor-market",
    to: "households",
    label: "工资/租金/利润",
    color: "#5a9ad8",
    offsetX: 20,
  },
  { from: "households", to: "government", label: "税收", color: "#a88adf", offsetY: 5 },
  { from: "government", to: "product-market", label: "政府采购", color: "#a88adf" },
  { from: "households", to: "financial", label: "储蓄", color: "#56b6c2" },
  { from: "financial", to: "firms", label: "投资", color: "#56b6c2" },
  { from: "firms", to: "government", label: "企业税", color: "#a88adf", offsetX: -20 },
  { from: "government", to: "households", label: "转移支付", color: "#a88adf", offsetX: -20 },
];

const LEAKAGES = [
  { label: "储蓄 (S)", value: "家庭 → 金融市场", color: "#56b6c2" },
  { label: "税收 (T)", value: "家庭/企业 → 政府", color: "#a88adf" },
  { label: "进口 (M)", value: "国内 → 国外", color: "#d85a5a" },
];

const INJECTIONS = [
  { label: "投资 (I)", value: "金融市场 → 企业", color: "#56b6c2" },
  { label: "政府支出 (G)", value: "政府 → 产品市场", color: "#a88adf" },
  { label: "出口 (X)", value: "国外 → 国内", color: "#6bae8a" },
];

type Point = { x: number; y: number };
const CURVE_BEND = 20;
const LABEL_GAP = 12;
const ARROW_CLEARANCE = 4;

function justOutside(sector: SectorInfo, origin: Point, toward: Point): Point {
  const dx = toward.x - origin.x;
  const dy = toward.y - origin.y;
  const length = Math.hypot(dx, dy);
  const vx = dx / length;
  const vy = dy / length;
  const xEdge = vx < 0 ? sector.x : sector.x + sector.w;
  const yEdge = vy < 0 ? sector.y : sector.y + sector.h;
  const edgeDistance = Math.min(
    vx === 0 ? Infinity : (xEdge - origin.x) / vx,
    vy === 0 ? Infinity : (yEdge - origin.y) / vy
  );
  const distance = edgeDistance + ARROW_CLEARANCE;
  return { x: origin.x + distance * vx, y: origin.y + distance * vy };
}

function getFlowGeometry(from: SectorInfo, to: SectorInfo, offsetX = 0, offsetY = 0) {
  const source = { x: from.x + from.w / 2 + offsetX, y: from.y + from.h / 2 + offsetY };
  const target = { x: to.x + to.w / 2 + offsetX, y: to.y + to.h / 2 + offsetY };
  const dx = target.x - source.x;
  const dy = target.y - source.y;
  const length = Math.hypot(dx, dy);
  const nx = -dy / length;
  const ny = dx / length;
  const control = {
    x: (source.x + target.x) / 2 + nx * CURVE_BEND,
    y: (source.y + target.y) / 2 + ny * CURVE_BEND,
  };
  const start = justOutside(from, source, control);
  const end = justOutside(to, target, control);
  const labelX = (start.x + 2 * control.x + end.x) / 4 + nx * LABEL_GAP;
  const labelY = (start.y + 2 * control.y + end.y) / 4 + ny * LABEL_GAP;
  return {
    path: `M ${start.x} ${start.y} Q ${control.x} ${control.y} ${end.x} ${end.y}`,
    labelX,
    labelY,
  };
}

export function CircularFlowDiagram() {
  const [selected, setSelected] = useState<Sector | null>(null);
  const diagramId = useId();
  const detailId = `${diagramId}-detail`;
  const glowId = `${diagramId}-glow`;

  function handleSectorClick(id: Sector) {
    setSelected((prev) => (prev === id ? null : id));
  }

  const selectedSector = SECTORS.find((s) => s.id === selected);

  return (
    <div className="w-full">
      <svg
        viewBox={`0 0 ${SVG_W} ${SVG_H}`}
        className="h-auto w-full select-none"
        role="group"
        aria-label="经济循环流动图"
      >
        <defs>
          {FLOWS.map((f, i) => (
            <marker
              key={`marker-${i}`}
              id={`${diagramId}-arrow-${i}`}
              markerWidth="8"
              markerHeight="6"
              refX="7"
              refY="3"
              orient="auto"
            >
              <polygon points="0 0, 8 3, 0 6" fill={f.color} opacity={0.7} />
            </marker>
          ))}
          <filter id={glowId}>
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <rect x={0} y={0} width={SVG_W} height={SVG_H} fill="transparent" rx={8} />

        {FLOWS.map((flow, i) => {
          const fromSector = SECTORS.find((s) => s.id === flow.from);
          const toSector = SECTORS.find((s) => s.id === flow.to);
          if (!fromSector || !toSector) return null;
          const geometry = getFlowGeometry(fromSector, toSector, flow.offsetX, flow.offsetY);
          const related = selected === null || flow.from === selected || flow.to === selected;

          return (
            <g key={`flow-${i}`} opacity={related ? 1 : 0.28}>
              <path
                d={geometry.path}
                fill="none"
                stroke={flow.color}
                strokeWidth={1.5}
                strokeOpacity={0.7}
                markerEnd={`url(#${diagramId}-arrow-${i})`}
              />
              <text
                x={geometry.labelX}
                y={geometry.labelY}
                textAnchor="middle"
                fill={flow.color}
                fontSize={9}
                fontFamily="var(--font-mono)"
                opacity={0.7}
                fontWeight={500}
              >
                {flow.label}
              </text>
            </g>
          );
        })}

        {SECTORS.map((sector) => {
          const isSelected = selected === sector.id;
          return (
            <g
              key={sector.id}
              onClick={() => handleSectorClick(sector.id)}
              className={SVG_LAB_BUTTON_CLASS}
              role="button"
              aria-label={`${sector.label}详情`}
              aria-expanded={isSelected}
              aria-controls={detailId}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleSectorClick(sector.id);
                }
              }}
            >
              <rect
                x={sector.x}
                y={sector.y}
                width={sector.w}
                height={sector.h}
                rx={8}
                fill={isSelected ? `${sector.color}25` : `${sector.color}12`}
                stroke={isSelected ? sector.color : `${sector.color}40`}
                strokeWidth={isSelected ? 2 : 1}
                className="motion-safe:transition-colors"
              />
              {isSelected && (
                <rect
                  x={sector.x - 2}
                  y={sector.y - 2}
                  width={sector.w + 4}
                  height={sector.h + 4}
                  rx={10}
                  fill="none"
                  stroke={sector.color}
                  strokeWidth={1}
                  strokeOpacity={0.3}
                  filter={`url(#${glowId})`}
                />
              )}
              <SvgFocusRect
                x={sector.x - 3}
                y={sector.y - 3}
                width={sector.w + 6}
                height={sector.h + 6}
              />
              <text
                x={sector.x + sector.w / 2}
                y={sector.y + sector.h / 2 - 6}
                textAnchor="middle"
                fill={sector.color}
                fontSize={13}
                fontWeight={600}
                fontFamily="var(--font-display)"
              >
                {sector.label}
              </text>
              <text
                x={sector.x + sector.w / 2}
                y={sector.y + sector.h / 2 + 12}
                textAnchor="middle"
                fill="var(--color-fg-muted)"
                fontSize={8}
                fontFamily="var(--font-mono)"
                letterSpacing="0.06em"
              >
                {sector.id === "households"
                  ? "HOUSEHOLDS"
                  : sector.id === "firms"
                    ? "FIRMS"
                    : sector.id === "product-market"
                      ? "PRODUCT MARKET"
                      : sector.id === "factor-market"
                        ? "FACTOR MARKET"
                        : sector.id === "government"
                          ? "GOVERNMENT"
                          : "FINANCIAL"}
              </text>
            </g>
          );
        })}
      </svg>

      <p className="text-fg-muted mt-2 text-sm">
        选择图中的部门查看资金流向。均衡时，漏出 S + T + M 等于注入 I + G + X。
      </p>

      <div id={detailId} aria-live="polite">
        {selectedSector && (
          <div
            className="data-panel mt-4"
            style={{
              borderLeftColor: selectedSector.color,
              borderLeftWidth: 3,
            }}
            role="region"
            aria-label={`${selectedSector.label}详细信息`}
          >
            <div className="mb-2 flex items-center gap-2">
              <span
                className="inline-block h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: selectedSector.color }}
              />
              <span
                className="font-mono text-xs tracking-wider uppercase"
                style={{ color: selectedSector.color }}
              >
                {selectedSector.label}
              </span>
            </div>
            <p className="text-fg-secondary mb-3 text-sm leading-relaxed">
              {selectedSector.description}
            </p>
            <ul aria-label="图中的资金流向" className="text-fg-secondary mb-3 space-y-1 text-sm">
              {FLOWS.filter((flow) => flow.from === selected || flow.to === selected).map(
                (flow) => (
                  <li key={flow.label}>
                    {SECTORS.find((sector) => sector.id === flow.from)?.label} →{" "}
                    {SECTORS.find((sector) => sector.id === flow.to)?.label} · {flow.label}
                  </li>
                )
              )}
            </ul>
            <ul className="space-y-1">
              {selectedSector.details.map((detail, i) => (
                <li key={i} className="text-fg-muted flex items-start gap-2 font-mono text-[11px]">
                  <span style={{ color: selectedSector.color }} className="mt-0.5">
                    ›
                  </span>
                  {detail}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div
          className="border-border-faint bg-bg-elevated rounded-lg border p-4"
          style={{ borderLeftWidth: 3, borderLeftColor: "#d85a5a" }}
        >
          <p
            className="text-fg-muted mb-2 font-mono text-[10px] tracking-[0.2em] uppercase"
            style={{ color: "#d85a5a" }}
          >
            漏出 Leakages
          </p>
          <div className="space-y-2">
            {LEAKAGES.map((l) => (
              <div key={l.label} className="flex items-center justify-between">
                <span className="font-mono text-[11px]" style={{ color: l.color }}>
                  {l.label}
                </span>
                <span className="text-fg-muted font-mono text-[10px]">{l.value}</span>
              </div>
            ))}
          </div>
        </div>
        <div
          className="border-border-faint bg-bg-elevated rounded-lg border p-4"
          style={{ borderLeftWidth: 3, borderLeftColor: "#6bae8a" }}
        >
          <p
            className="text-fg-muted mb-2 font-mono text-[10px] tracking-[0.2em] uppercase"
            style={{ color: "#6bae8a" }}
          >
            注入 Injections
          </p>
          <div className="space-y-2">
            {INJECTIONS.map((l) => (
              <div key={l.label} className="flex items-center justify-between">
                <span className="font-mono text-[11px]" style={{ color: l.color }}>
                  {l.label}
                </span>
                <span className="text-fg-muted font-mono text-[10px]">{l.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
