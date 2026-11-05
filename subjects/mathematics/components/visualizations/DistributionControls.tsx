import type { DistributionType, DistributionParams } from "./distribution-model";

function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  color,
  unit,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  color: string;
  unit?: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-fg-muted w-16 text-right font-mono text-[11px] tracking-wider">
        {label}
      </span>
      <input
        type="range"
        aria-label={label}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full"
        style={{
          background: `linear-gradient(to right, ${color} 0%, ${color} ${((value - min) / (max - min)) * 100}%, #1a1a30 ${((value - min) / (max - min)) * 100}%, #1a1a30 100%)`,
          accentColor: color,
        }}
      />
      <span className="text-fg-primary w-14 text-right font-mono text-[12px] tabular-nums">
        {step < 1 ? value.toFixed(step < 0.1 ? 2 : 1) : value}
        {unit}
      </span>
    </div>
  );
}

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
    <div>
      <p className="text-fg-disabled mb-3 font-mono text-[9px] tracking-[0.22em] uppercase">
        分布参数
      </p>
      <div className="space-y-3">
        {activeType === "normal" && (
          <>
            <Slider
              label="μ"
              value={params.mu}
              min={-5}
              max={5}
              step={0.1}
              onChange={(v) => updateParam("mu", v)}
              color={color}
            />
            <Slider
              label="σ"
              value={params.sigma}
              min={0.1}
              max={3}
              step={0.1}
              onChange={(v) => updateParam("sigma", v)}
              color={color}
            />
          </>
        )}
        {activeType === "uniform" && (
          <>
            <Slider
              label="a"
              value={params.a}
              min={-5}
              max={4}
              step={0.1}
              onChange={(v) => updateParam("a", v)}
              color={color}
            />
            <Slider
              label="b"
              value={params.b}
              min={params.a + 0.1}
              max={5}
              step={0.1}
              onChange={(v) => updateParam("b", v)}
              color={color}
            />
          </>
        )}
        {activeType === "exponential" && (
          <Slider
            label="λ"
            value={params.lambda}
            min={0.1}
            max={5}
            step={0.1}
            onChange={(v) => updateParam("lambda", v)}
            color={color}
          />
        )}
        {activeType === "binomial" && (
          <>
            <Slider
              label="n"
              value={params.n}
              min={1}
              max={50}
              step={1}
              onChange={(v) => updateParam("n", v)}
              color={color}
            />
            <Slider
              label="p"
              value={params.p}
              min={0.01}
              max={0.99}
              step={0.01}
              onChange={(v) => updateParam("p", v)}
              color={color}
            />
          </>
        )}
      </div>
    </div>
  );
}
