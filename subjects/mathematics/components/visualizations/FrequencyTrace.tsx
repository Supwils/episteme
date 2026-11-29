import type { Run } from "./probability-experiment";

export function FrequencyTrace({
  run,
  outcome,
  theory,
  label,
  inspectedIndex,
  onInspect,
  running,
}: {
  run: Run;
  outcome: number;
  theory: number;
  label: string;
  inspectedIndex: number | null;
  onInspect: (index: number) => void;
  running: boolean;
}) {
  const left = 46;
  const right = 462;
  const top = 12;
  const bottom = 138;
  const x = (n: number) => left + ((right - left) * (n - 1)) / Math.max(1, run.total - 1);
  const y = (ratio: number) => bottom - ratio * (bottom - top);
  const samples = run.samples.at(-1)?.total === run.total ? run.samples : [...run.samples, run];
  const index = inspectedIndex ?? samples.length - 1;
  const selected = samples[index] ?? run;
  const frequency = selected.total ? selected.counts[outcome]! / selected.total : 0;
  const reading = `第 ${selected.total} 次，${label} ${selected.counts[outcome]} 次，占 ${(frequency * 100).toFixed(1)}%`;
  const points = run.total
    ? samples
        .map(
          ({ total, counts }) => `${x(total).toFixed(2)},${y(counts[outcome]! / total).toFixed(2)}`
        )
        .join(" ")
    : "";
  return (
    <>
      <svg
        viewBox="0 0 480 170"
        role="img"
        aria-label={`${label}累计频率随试验次数的变化，理论值 ${(theory * 100).toFixed(1)}%`}
      >
        {[1, 0.5, 0].map((tick) => (
          <g key={tick}>
            <line
              x1={left}
              x2={right}
              y1={y(tick)}
              y2={y(tick)}
              stroke="var(--color-border-subtle)"
            />
            <text x={left - 7} y={y(tick) + 4} textAnchor="end">
              {tick * 100}%
            </text>
          </g>
        ))}
        <line
          x1={left}
          x2={right}
          y1={y(theory)}
          y2={y(theory)}
          stroke="var(--brass-ink)"
          strokeWidth="2"
          strokeDasharray="5 4"
        />
        {run.total > 0 ? (
          <>
            <polyline
              points={points}
              fill="none"
              stroke="var(--verdigris-ink)"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            <circle cx={x(selected.total)} cy={y(frequency)} r="4" fill="var(--verdigris-ink)" />
            <text x={left} y="159">
              第 1 次
            </text>
            {run.total > 1 && (
              <text x={right} y="159" textAnchor="end">
                第 {run.total.toLocaleString("zh-CN")} 次
              </text>
            )}
          </>
        ) : (
          <text x={(left + right) / 2} y={theory > 0.5 ? 96 : 48} textAnchor="middle">
            开始试验后显示实测轨迹
          </text>
        )}
      </svg>
      {run.total > 1 && (
        <label className="prob-inspect">
          <span>回看采样点</span>
          <span>{reading}</span>
          <input
            type="range"
            min="0"
            max={samples.length - 1}
            value={index}
            disabled={running}
            aria-label="回看采样点"
            aria-valuetext={reading}
            onChange={(event) => onInspect(event.currentTarget.valueAsNumber)}
          />
        </label>
      )}
    </>
  );
}
