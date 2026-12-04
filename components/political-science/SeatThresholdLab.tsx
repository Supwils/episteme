"use client";

import { useId, useState } from "react";
import {
  compareBallot,
  SEAT_RANGE,
  VETO_RANGE,
  vetoGate,
} from "@/lib/political-science/seat-threshold";

const SAMPLE_BALLOTS = [
  { label: "缺席与弃权", ballot: { seats: 100, present: 75, abstained: 15, yes: 40 } },
  { label: "全员投票", ballot: { seats: 100, present: 100, abstained: 0, yes: 66 } },
  { label: "出席不足", ballot: { seats: 100, present: 45, abstained: 5, yes: 37 } },
] as const;

type Ballot = Parameters<typeof compareBallot>[0];
const GROUPS = [
  { id: "yes", label: "赞成", color: "var(--color-accent-cyan)" },
  { id: "no", label: "反对", color: "var(--color-accent-gold)" },
  { id: "abstained", label: "弃权", color: "var(--color-fg-muted)" },
  { id: "absent", label: "缺席", color: "var(--color-border-strong)" },
] as const;

function ScaleRange({
  label,
  value,
  min,
  max,
  step,
  unit = "人",
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit?: string;
  onChange: (value: number) => void;
}) {
  const id = useId();

  return (
    <div>
      <label
        htmlFor={id}
        className="text-fg-secondary flex items-center justify-between gap-2 text-sm"
      >
        <span>{label}</span>
        <span className="text-fg-primary font-mono" aria-hidden="true">
          {value}
        </span>
      </label>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={max === min}
        aria-valuetext={`${value} ${unit}`}
        onChange={(event) => onChange(event.currentTarget.valueAsNumber)}
        className="accent-accent-gold h-9 w-full disabled:opacity-45"
      />
    </div>
  );
}

export function SeatThresholdLab() {
  const [config, setConfig] = useState<Ballot>(SAMPLE_BALLOTS[0].ballot);
  const [players, setPlayers] = useState(3);
  const [agreed, setAgreed] = useState(2);
  const ballot = compareBallot(config);
  const veto = vetoGate(players, agreed);
  const controls = [
    {
      id: "seats",
      label: "全体席位",
      min: SEAT_RANGE.min,
      max: SEAT_RANGE.max,
      step: SEAT_RANGE.step,
    },
    { id: "present", label: "出席人数", min: 0, max: ballot.seats, step: 1 },
    { id: "abstained", label: "弃权人数", min: 0, max: ballot.present, step: 1 },
    { id: "yes", label: "赞成票", min: 0, max: ballot.present - ballot.abstained, step: 1 },
  ] as const;
  const sampled = (preset: Ballot) =>
    preset.seats === ballot.seats &&
    preset.present === ballot.present &&
    preset.abstained === ballot.abstained &&
    preset.yes === ballot.yes;

  return (
    <div className="border-border-faint bg-bg-near space-y-6 rounded-2xl border p-4 sm:p-6">
      <section className="space-y-4" aria-labelledby="ballot-lab-title">
        <h2 className="text-fg-primary text-base font-semibold" id="ballot-lab-title">
          同一场表决，三种分母
        </h2>
        <div className="flex flex-wrap gap-2" role="group" aria-label="表决示例">
          {SAMPLE_BALLOTS.map((sample) => (
            <button
              key={sample.label}
              type="button"
              aria-pressed={sampled(sample.ballot)}
              onClick={() => setConfig(sample.ballot)}
              className="border-border-faint text-fg-secondary aria-pressed:border-fg-secondary aria-pressed:bg-bg-elevated aria-pressed:text-fg-primary min-h-10 rounded-lg border px-3 text-sm"
            >
              {sample.label}
            </button>
          ))}
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {controls.map(({ id, label, min, max, step }) => (
            <ScaleRange
              key={id}
              label={label}
              value={ballot[id]}
              min={min}
              max={max}
              step={step}
              unit={id === "seats" ? "席" : id === "yes" ? "票" : "人"}
              onChange={(value) => {
                const next = compareBallot({ ...ballot, [id]: value });
                setConfig({
                  seats: next.seats,
                  present: next.present,
                  abstained: next.abstained,
                  yes: next.yes,
                });
              }}
            />
          ))}
        </div>
        <figure>
          <div
            aria-hidden="true"
            className="border-border-subtle flex h-4 overflow-hidden rounded-md border"
          >
            {GROUPS.map(({ id, color }) => (
              <div
                key={id}
                style={{ width: `${(ballot[id] / ballot.seats) * 100}%`, background: color }}
              />
            ))}
          </div>
          <figcaption className="text-fg-secondary mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs">
            {GROUPS.map(({ id, label, color }) => (
              <span key={id} className="flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 rounded-sm"
                  style={{ background: color }}
                />
                {label} {ballot[id]}
              </span>
            ))}
          </figcaption>
        </figure>
        <p
          role="status"
          className="bg-bg-elevated text-fg-primary rounded-lg px-3 py-2.5 text-sm leading-relaxed"
        >
          示例要求至少 {ballot.quorum} 人出席，当前出席 {ballot.present} 人。
          {ballot.hasQuorum ? "达到开会人数要求。" : "未达到开会人数要求，下面仅比较票数。"}
        </p>
        <table className="border-border-faint text-fg-secondary w-full table-fixed border text-left text-xs sm:text-sm">
          <caption className="text-fg-primary mb-2 text-left text-sm font-medium">
            同样的 {ballot.yes} 张赞成票
          </caption>
          <thead className="bg-bg-elevated text-fg-primary">
            <tr>
              <th scope="col" className="p-2">
                计算口径
              </th>
              <th scope="col" className="p-2">
                分母
              </th>
              <th scope="col" className="p-2">
                过半
              </th>
              <th scope="col" className="p-2">
                三分之二
              </th>
            </tr>
          </thead>
          <tbody>
            {ballot.bases.map(({ id, label, count, lines }) => (
              <tr key={id} className="border-border-faint border-t">
                <th scope="row" className="text-fg-primary p-2 font-medium">
                  {label}
                </th>
                <td className="p-2 font-mono">{count}</td>
                {lines ? (
                  <>
                    <td className="p-2">
                      <span className="block">{lines.simpleLine} 票</span>
                      {lines.simplePasses ? "达到" : "未达到"}
                    </td>
                    <td className="p-2">
                      <span className="block">{lines.twoThirdsLine} 票</span>
                      {lines.twoThirdsPasses ? "达到" : "未达到"}
                    </td>
                  </>
                ) : (
                  <td colSpan={2} className="p-2">
                    分母为零
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="text-fg-muted text-xs leading-relaxed">
          本例把弃权者计入出席人数。实投票数只加总赞成与反对。
        </p>
      </section>
      <section
        className="border-border-faint space-y-3 border-t pt-4"
        aria-labelledby="veto-lab-title"
      >
        <h2 className="text-fg-primary text-base font-semibold" id="veto-lab-title">
          每个否决者都要同意
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <ScaleRange
            label="否决者人数"
            value={veto.players}
            {...VETO_RANGE}
            onChange={(value) => {
              const next = vetoGate(value, agreed);
              setPlayers(next.players);
              setAgreed(next.agreed);
            }}
          />
          <ScaleRange
            label="同意人数"
            value={veto.agreed}
            min={0}
            max={veto.players}
            step={1}
            onChange={(value) => setAgreed(vetoGate(players, value).agreed)}
          />
        </div>
        <p className="text-fg-primary text-sm" aria-live="polite">
          {veto.agreed} / {veto.players} 人同意。议案{veto.passes ? "通过。" : "被否决。"}
        </p>
      </section>
    </div>
  );
}
