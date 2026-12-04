"use client";

import { useId, useState } from "react";
import {
  balancedAccuracy,
  clampCriterion,
  clampSeparation,
  detectionRates,
  expectedOutcomes,
  formatPercent,
  formatSigned,
  recoveredCriterion,
  recoveredSeparation,
  type DetectionRates,
} from "@/lib/psychology/signal-detection";
import { EvidencePlot, RocPlot } from "./SignalDetectionPlot";

const PLOTS = [
  { id: "evidence", label: "证据分布" },
  { id: "roc", label: "ROC 曲线" },
] as const;

type Plot = (typeof PLOTS)[number]["id"];

function toggleClass(active: boolean) {
  return `min-h-10 rounded-full border px-3 py-1.5 text-sm ${
    active
      ? "border-fg-secondary text-fg-primary bg-bg-elevated"
      : "border-border-faint text-fg-secondary hover:border-border-subtle"
  }`;
}

export function SignalDetectionLab() {
  const [separation, setSeparation] = useState(1);
  const [criterion, setCriterion] = useState(0);
  const [signalPercent, setSignalPercent] = useState(50);
  const [plot, setPlot] = useState<Plot>("evidence");
  const rates = detectionRates(separation, criterion);
  const recoveredD = recoveredSeparation(rates.hit, rates.falseAlarm);
  const recoveredC = recoveredCriterion(rates.hit, rates.falseAlarm);
  const balanced = balancedAccuracy(rates.hit, rates.falseAlarm);
  const outcomes = expectedOutcomes(rates, signalPercent / 100);

  return (
    <div className="border-border-faint bg-bg-near space-y-5 rounded-2xl border p-4 sm:p-6">
      <div className="flex flex-wrap gap-2" role="group" aria-label="显示的图形">
        {PLOTS.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            className={toggleClass(plot === id)}
            aria-pressed={plot === id}
            onClick={() => setPlot(id)}
          >
            {label}
          </button>
        ))}
      </div>

      {plot === "evidence" ? <EvidencePlot rates={rates} /> : <RocPlot rates={rates} />}

      <div className="grid gap-4 sm:grid-cols-2">
        <RangeControl
          label="分布距离 d′"
          min={0}
          max={3}
          step={0.1}
          value={separation}
          hint="拉开两条分布，改变信号与噪声的可分辨程度。"
          onChange={(value) => setSeparation(clampSeparation(value))}
        />
        <RangeControl
          label="判断标准 c"
          min={-1.5}
          max={1.5}
          step={0.1}
          value={criterion}
          hint="向右提高标准，报「有」的判断变少。"
          onChange={(value) => setCriterion(clampCriterion(value))}
        />
      </div>
      <p className="text-fg-secondary text-[14.5px] leading-relaxed">
        由击中率与虚报率算回的 d′ 是 {formatSigned(recoveredD)}，判断标准 c 是{" "}
        {formatSigned(recoveredC)}。信号和噪声各半时，正确率是 {formatPercent(balanced)}。
        {separation === 0 ? "两条分布重合，正确率始终为 50%。" : "移动判断标准时，正确率可能变化。"}
      </p>

      <section className="border-border-faint space-y-3 border-t pt-4">
        <h2 className="text-fg-primary text-base font-semibold">报「有」之后，信号真的在吗？</h2>
        <RangeControl
          label="信号占比"
          min={0}
          max={100}
          step={1}
          value={signalPercent}
          unit="%"
          hint="只改变试验中信号出现的比例，判断标准和两条曲线保持原位。"
          onChange={setSignalPercent}
        />
        <div className="flex flex-wrap gap-2" role="group" aria-label="信号占比预设">
          {[1, 10, 50].map((share) => (
            <button
              key={share}
              type="button"
              className={toggleClass(share === signalPercent)}
              aria-pressed={share === signalPercent}
              onClick={() => setSignalPercent(share)}
            >
              {share}%
            </button>
          ))}
        </div>
        <OutcomeTable rates={rates} outcomes={outcomes} />
        <p
          role="status"
          className="bg-bg-elevated text-fg-primary rounded-lg px-3 py-3 text-sm leading-relaxed"
        >
          {outcomes.signalGivenYes === null ? (
            "这组设置下没有报「有」的结果。"
          ) : (
            <>
              报「有」的结果中，<strong>{formatPercent(outcomes.signalGivenYes)}</strong>{" "}
              确实出现了信号。
            </>
          )}{" "}
          按当前信号占比，整体正确率为 {formatPercent(outcomes.accuracy)}。
        </p>
      </section>
    </div>
  );
}

function RangeControl({
  label,
  min,
  max,
  step,
  value,
  unit = "",
  hint,
  onChange,
}: {
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  unit?: string;
  hint: string;
  onChange: (value: number) => void;
}) {
  const id = useId();

  return (
    <div>
      <label htmlFor={id} className="text-fg-secondary flex items-center justify-between text-sm">
        <span>{label}</span>
        <span className="text-fg-primary font-mono" aria-hidden="true">
          {formatSigned(value)}
          {unit}
        </span>
      </label>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={unit ? `${formatSigned(value)}${unit}` : undefined}
        aria-describedby={`${id}-hint`}
        onChange={(event) => onChange(event.currentTarget.valueAsNumber)}
        className="accent-accent-gold h-8 w-full"
      />
      <p id={`${id}-hint`} className="text-fg-muted text-xs leading-relaxed">
        {hint}
      </p>
    </div>
  );
}

function OutcomeTable({
  rates,
  outcomes,
}: {
  rates: DetectionRates;
  outcomes: ReturnType<typeof expectedOutcomes>;
}) {
  const rows = [
    {
      state: "有信号",
      outcomes: [
        { id: "hit", label: "击中" },
        { id: "miss", label: "漏报" },
      ],
    },
    {
      state: "无信号",
      outcomes: [
        { id: "falseAlarm", label: "虚报" },
        { id: "correctRejection", label: "正确否定" },
      ],
    },
  ] as const;

  return (
    <table className="border-border-faint text-fg-secondary w-full table-fixed rounded-lg border text-left text-xs sm:text-sm">
      <caption className="text-fg-secondary mb-2 text-left text-xs">
        同一行的比率使用同一真实状态作分母。次数按每 1,000 次判断折算。
      </caption>
      <thead className="text-fg-primary bg-bg-elevated">
        <tr>
          <th scope="col" className="p-2.5">
            真实状态
          </th>
          <th scope="col" className="p-2.5">
            报「有」
          </th>
          <th scope="col" className="p-2.5">
            报「无」
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.state} className="border-border-faint border-t align-top">
            <th scope="row" className="text-fg-primary p-2.5 font-medium">
              {row.state}
            </th>
            {row.outcomes.map(({ id, label }) => (
              <td key={id} className="border-border-faint border-l p-2.5">
                <span className="block">{label}</span>
                <strong className="text-fg-primary block font-mono tabular-nums">
                  {formatPercent(rates[id])}
                </strong>
                <span className="text-fg-muted mt-1 block">
                  约 {(outcomes[id] * 1000).toFixed(1)} 次
                </span>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
