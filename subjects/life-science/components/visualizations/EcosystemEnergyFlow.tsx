"use client";

import Link from "next/link";
import { useId, useState } from "react";
import {
  ENERGY_CHAINS,
  energyBudget,
  EXAMPLE_DETRITUS,
  EXAMPLE_TRANSFER,
  PRIMARY_PRODUCTION,
} from "../../lib/trophic-energy";

const FORMAT = new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 2 });
const TRANSFER_LABELS = ["第一段传递效率", "第二段传递效率"] as const;
const CONTROL =
  "border-border-faint bg-bg-deep text-fg-secondary hover:text-fg-primary focus-visible:outline-accent-green min-h-11 border px-3 text-sm focus-visible:outline-2 focus-visible:outline-offset-2";
const LINK =
  "text-accent-green focus-visible:outline-accent-green inline-flex min-h-11 items-center text-sm underline underline-offset-4 focus-visible:outline-2";

function RateSlider({
  label,
  detail,
  value,
  max,
  onChange,
}: {
  label: string;
  detail?: string;
  value: number;
  max: number;
  onChange: (value: number) => void;
}) {
  const detailId = useId();
  return (
    <label className="text-fg-secondary grid min-w-0 gap-1 text-sm">
      <span className="flex flex-wrap items-baseline justify-between gap-x-3">
        <span className="text-fg-primary">{label}</span>
        <span aria-hidden="true" className="font-mono tabular-nums">
          {value}%
        </span>
      </span>
      {detail ? (
        <span id={detailId} className="text-fg-muted text-xs">
          {detail}
        </span>
      ) : null}
      <input
        type="range"
        aria-label={label}
        aria-describedby={detail ? detailId : undefined}
        aria-valuetext={`${value}%`}
        min={0}
        max={max}
        value={value}
        onChange={(event) => onChange(event.currentTarget.valueAsNumber)}
        className="accent-accent-green focus-visible:outline-accent-green m-0 h-11 w-full focus-visible:outline-2"
      />
    </label>
  );
}

export function EcosystemEnergyFlow({
  className,
  showFoodWebLink = true,
}: {
  className?: string;
  showFoodWebLink?: boolean;
}) {
  const [chain, setChain] = useState(ENERGY_CHAINS[0]!);
  const [transfer, setTransfer] = useState<readonly [number, number]>(EXAMPLE_TRANSFER);
  const [detritusFraction, setDetritusFraction] = useState(EXAMPLE_DETRITUS);
  const budget = energyBudget(transfer, detritusFraction);

  return (
    <div className={className}>
      <div className="border-border-faint bg-bg-near min-w-0 border p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div role="group" aria-label="能量算例生态系统" className="flex flex-wrap gap-2">
            {ENERGY_CHAINS.map((option) => (
              <button
                key={option.id}
                type="button"
                className={
                  CONTROL +
                  (option.id === chain.id
                    ? " border-accent-green/50 bg-accent-green/10 text-fg-primary"
                    : "")
                }
                aria-pressed={option.id === chain.id}
                onClick={() => setChain(option)}
              >
                {option.name}
              </button>
            ))}
          </div>
          <button
            type="button"
            className={CONTROL}
            onClick={() => {
              setTransfer(EXAMPLE_TRANSFER);
              setDetritusFraction(EXAMPLE_DETRITUS);
            }}
          >
            恢复示例参数
          </button>
        </div>
        <p className="text-fg-secondary my-4 max-w-3xl text-sm leading-relaxed">
          从每年每平方米 {FORMAT.format(PRIMARY_PRODUCTION)}{" "}
          千焦初级生产开始。两段传递效率可以分别调节，切换食物链保留参数。各数值为算例设定。
        </p>

        <div className="border-border-faint grid gap-x-6 gap-y-1 border-y py-3 sm:grid-cols-2">
          {TRANSFER_LABELS.map((label, index) => (
            <RateSlider
              key={label}
              label={label}
              detail={`${chain.nodes[index]!.name} → ${chain.nodes[index + 1]!.name}`}
              value={transfer[index]!}
              max={35}
              onChange={(value) =>
                setTransfer(index === 0 ? [value, transfer[1]] : [transfer[0], value])
              }
            />
          ))}
          <div className="sm:col-span-2 sm:max-w-sm">
            <RateSlider
              label="未传递部分流入残体的比例"
              detail="两段均使用此比例，其余按热耗散计。"
              value={detritusFraction}
              max={100}
              onChange={setDetritusFraction}
            />
          </div>
        </div>

        <p className="text-fg-muted mt-4 text-xs">
          各营养级生产量（每年每平方米的千焦数），条形统一以初级生产为尺度。
        </p>
        <ol role="list" aria-label="各营养级的生产量" className="my-3 space-y-3">
          {chain.nodes.map(({ id, name }, index) => {
            const stage = budget.stages[index];
            const production = stage?.production ?? budget.finalProduction;
            return (
              <li key={id} className="border-border-faint bg-bg-deep border p-3">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <h3 className="text-fg-primary text-sm font-semibold">{name}</h3>
                  <span className="text-fg-primary font-mono text-sm tabular-nums">
                    {FORMAT.format(production)}
                  </span>
                </div>
                <div aria-hidden="true" className="bg-bg-elevated mt-2 h-2">
                  <div
                    className="bg-accent-green h-full"
                    style={{ width: `${(production / PRIMARY_PRODUCTION) * 100}%` }}
                  />
                </div>
                {stage ? (
                  <p className="text-fg-secondary mt-2 text-xs leading-relaxed">
                    传至下一层 {FORMAT.format(stage.forwarded)} · 流入有机残体{" "}
                    {FORMAT.format(stage.detritus)} · 热耗散 {FORMAT.format(stage.heat)}
                  </p>
                ) : (
                  <p className="text-fg-secondary mt-2 text-xs">
                    这条链以这一层的生产量为计算终点。
                  </p>
                )}
              </li>
            );
          })}
        </ol>

        <dl className="border-border-faint grid gap-3 border-t pt-4 min-[460px]:grid-cols-3">
          {[
            { label: "流入有机残体", value: budget.detritus },
            { label: "热耗散", value: budget.heat },
            { label: "末级生产", value: budget.finalProduction },
          ].map(({ label, value }) => (
            <div
              key={label}
              className="flex items-baseline justify-between gap-3 min-[460px]:block"
            >
              <dt className="text-fg-secondary text-sm">{label}</dt>
              <dd className="text-fg-primary font-mono text-base tabular-nums">
                {FORMAT.format(value)}
              </dd>
            </div>
          ))}
        </dl>
        <p className="text-fg-muted mt-3 text-xs leading-relaxed">
          三项合计为 {FORMAT.format(PRIMARY_PRODUCTION)}
          。残体还可以成为分解者的能源，本算例到达残体时停止计入后续去向。
        </p>

        <div className="mt-3 flex flex-wrap gap-x-4">
          <a className={LINK} href="https://doi.org/10.1126/sciadv.aeg4002">
            营养传递效率的跨生态系统研究
          </a>
          {showFoodWebLink ? (
            <Link
              className={LINK}
              href={`/life-science/food-web?ecosystem=${chain.id}&organism=${chain.nodes[1]!.id}#food-web-simulation`}
            >
              在食物网中查看{chain.nodes[1]!.name}
            </Link>
          ) : null}
        </div>
      </div>
    </div>
  );
}
