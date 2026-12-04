import { roundTenth, type DistributionType, type DistributionParams } from "./distribution-model";

type Parameter = {
  key: keyof DistributionParams;
  label: string;
  meaning: string;
  min: number;
  max: number;
  step: number;
};

const CONTROLS = {
  normal: [
    { key: "mu", label: "μ", meaning: "均值", min: -5, max: 5, step: 0.1 },
    { key: "sigma", label: "σ", meaning: "标准差", min: 0.1, max: 3, step: 0.1 },
  ],
  uniform: [
    { key: "a", label: "a", meaning: "起点", min: -5, max: 4, step: 0.1 },
    { key: "b", label: "b", meaning: "终点", min: -4.9, max: 5, step: 0.1 },
  ],
  exponential: [{ key: "lambda", label: "λ", meaning: "发生率", min: 0.1, max: 5, step: 0.1 }],
  binomial: [
    { key: "n", label: "n", meaning: "试验次数", min: 1, max: 50, step: 1 },
    { key: "p", label: "p", meaning: "单次成功概率", min: 0, max: 1, step: 0.01 },
  ],
} as const satisfies Record<DistributionType, readonly Parameter[]>;

export function DistributionControls({
  activeType,
  params,
  color,
  updateParam,
}: {
  activeType: DistributionType;
  params: DistributionParams;
  color: string;
  updateParam: <K extends keyof DistributionParams>(key: K, value: DistributionParams[K]) => void;
}) {
  return (
    <fieldset className="border-border-faint space-y-2 rounded-xl border p-3">
      <legend className="text-fg-primary px-1 text-sm font-medium">分布参数</legend>
      {CONTROLS[activeType].map(({ key, label, meaning, min, max, step }) => (
        <label key={key} className="text-fg-secondary grid gap-0.5 text-sm">
          <span className="flex items-baseline justify-between gap-3">
            <span>
              {meaning} <span className="font-mono">{label}</span>
            </span>
            <span className="text-fg-primary font-mono tabular-nums">
              {key === "p" ? params[key].toFixed(2) : params[key]}
            </span>
          </span>
          <input
            type="range"
            aria-label={label}
            min={key === "b" ? roundTenth(params.a + 0.1) : min}
            max={max}
            step={step}
            value={params[key]}
            onChange={(event) => updateParam(key, event.currentTarget.valueAsNumber)}
            className="h-7 w-full"
            style={{ accentColor: color }}
          />
        </label>
      ))}
    </fieldset>
  );
}
