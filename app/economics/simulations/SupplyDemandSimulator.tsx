"use client";

import { useId, useState } from "react";
import "@/subjects/economics/components/visualizations/lab-controls.css";

const WIDTH = 500;
const HEIGHT = 340;
const PLOT = { left: 44, top: 22, right: 480, bottom: 291 };

// The sliders can produce an equilibrium of 300 units and demand up to 150.
const QUANTITY_TICKS = [0, 50, 100, 150, 200, 250, 300, 350];
const PRICE_TICKS = [0, 40, 80, 120, 160];
const MAX_QUANTITY = QUANTITY_TICKS.at(-1)!;
const MAX_PRICE = PRICE_TICKS.at(-1)!;

const DEMAND_COLOR = "var(--color-accent-copper)";
const SUPPLY_COLOR = "var(--color-accent-green)";
const EQUILIBRIUM_COLOR = "var(--color-accent-gold)";

function toX(quantity: number): number {
  return PLOT.left + (quantity / MAX_QUANTITY) * (PLOT.right - PLOT.left);
}

function toY(price: number): number {
  return PLOT.bottom - (price / MAX_PRICE) * (PLOT.bottom - PLOT.top);
}

export function SupplyDemandSimulator() {
  const [demandIntercept, setDemandIntercept] = useState(100);
  const [demandSlope, setDemandSlope] = useState(1);
  const [supplyIntercept, setSupplyIntercept] = useState(10);
  const [supplySlope, setSupplySlope] = useState(0.8);
  const resultId = useId();

  const equilibriumQuantity = (demandIntercept - supplyIntercept) / (demandSlope + supplySlope);
  const equilibriumPrice = supplyIntercept + supplySlope * equilibriumQuantity;
  const demandEnd = Math.min(MAX_QUANTITY, demandIntercept / demandSlope);
  const supplyEnd = Math.min(MAX_QUANTITY, (MAX_PRICE - supplyIntercept) / supplySlope);
  const equilibriumX = toX(equilibriumQuantity);
  const equilibriumY = toY(equilibriumPrice);

  return (
    <div className="chart-container">
      <h3 className="font-display text-fg-primary mb-2 text-lg font-semibold">供需模拟器</h3>
      <div className="text-fg-secondary mb-1 flex flex-wrap gap-4 text-xs">
        <span className="flex items-center gap-2">
          <span className="bg-accent-copper h-0.5 w-4" aria-hidden="true" />
          需求
        </span>
        <span className="flex items-center gap-2">
          <span className="bg-accent-green h-0.5 w-4" aria-hidden="true" />
          供给
        </span>
      </div>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="h-auto w-full max-w-[500px]"
        role="img"
        aria-label="供需曲线图"
        aria-describedby={resultId}
      >
        <g className="fill-fg-muted stroke-border-faint font-mono text-[14px]">
          {QUANTITY_TICKS.map((quantity) => (
            <g key={quantity}>
              <line x1={toX(quantity)} y1={PLOT.top} x2={toX(quantity)} y2={PLOT.bottom} />
              <text x={toX(quantity)} y={PLOT.bottom + 19} stroke="none" textAnchor="middle">
                {quantity}
              </text>
            </g>
          ))}
          {PRICE_TICKS.map((price) => (
            <g key={price}>
              <line x1={PLOT.left} y1={toY(price)} x2={PLOT.right} y2={toY(price)} />
              <text x={PLOT.left - 7} y={toY(price) + 4} stroke="none" textAnchor="end">
                {price}
              </text>
            </g>
          ))}
        </g>
        <path
          d={`M ${PLOT.left} ${PLOT.top} V ${PLOT.bottom} H ${PLOT.right}`}
          fill="none"
          className="stroke-border-strong"
        />
        <text x={PLOT.left} y={14} className="fill-fg-muted text-sm">
          价格
        </text>
        <text x={PLOT.right} y={HEIGHT - 6} textAnchor="end" className="fill-fg-muted text-sm">
          交易量
        </text>
        <line
          x1={PLOT.left}
          y1={toY(demandIntercept)}
          x2={toX(demandEnd)}
          y2={toY(demandIntercept - demandSlope * demandEnd)}
          stroke={DEMAND_COLOR}
          strokeWidth={2.5}
        />
        <line
          x1={PLOT.left}
          y1={toY(supplyIntercept)}
          x2={toX(supplyEnd)}
          y2={toY(supplyIntercept + supplySlope * supplyEnd)}
          stroke={SUPPLY_COLOR}
          strokeWidth={2.5}
        />
        {equilibriumQuantity > 0 && (
          <g stroke={EQUILIBRIUM_COLOR}>
            <line
              x1={PLOT.left}
              y1={equilibriumY}
              x2={equilibriumX}
              y2={equilibriumY}
              strokeDasharray="4 4"
              opacity={0.55}
            />
            <line
              x1={equilibriumX}
              y1={equilibriumY}
              x2={equilibriumX}
              y2={PLOT.bottom}
              strokeDasharray="4 4"
              opacity={0.55}
            />
            <circle cx={equilibriumX} cy={equilibriumY} r={5} fill={EQUILIBRIUM_COLOR} />
          </g>
        )}
      </svg>
      <p id={resultId} role="status" className="text-fg-secondary mt-2 text-sm tabular-nums">
        {equilibriumQuantity > 0
          ? `均衡交易量 ${equilibriumQuantity.toFixed(1)}，价格 ${equilibriumPrice.toFixed(1)}`
          : "当前参数下没有正交易量的均衡。"}
      </p>
      <div className="mt-4 grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="sd-demand-intercept" className="data-label">
            需求截距: {demandIntercept}
          </label>
          <input
            id="sd-demand-intercept"
            type="range"
            min="40"
            max="150"
            value={demandIntercept}
            onChange={(e) => setDemandIntercept(Number(e.target.value))}
            className="sim-slider"
          />
        </div>
        <div>
          <label htmlFor="sd-demand-slope" className="data-label">
            需求斜率: {demandSlope.toFixed(1)}
          </label>
          <input
            id="sd-demand-slope"
            type="range"
            min="0.3"
            max="2"
            step="0.1"
            value={demandSlope}
            onChange={(e) => setDemandSlope(Number(e.target.value))}
            className="sim-slider"
          />
        </div>
        <div>
          <label htmlFor="sd-supply-intercept" className="data-label">
            供给截距: {supplyIntercept}
          </label>
          <input
            id="sd-supply-intercept"
            type="range"
            min="0"
            max="50"
            value={supplyIntercept}
            onChange={(e) => setSupplyIntercept(Number(e.target.value))}
            className="sim-slider"
          />
        </div>
        <div>
          <label htmlFor="sd-supply-slope" className="data-label">
            供给斜率: {supplySlope.toFixed(1)}
          </label>
          <input
            id="sd-supply-slope"
            type="range"
            min="0.2"
            max="2"
            step="0.1"
            value={supplySlope}
            onChange={(e) => setSupplySlope(Number(e.target.value))}
            className="sim-slider"
          />
        </div>
      </div>
    </div>
  );
}
