"use client";

import { useState } from "react";
import { LabChip } from "@/components/religion/LabChip";
import {
  fittedRecall,
  MAX_STUDY_GAP,
  RETENTION_DELAYS,
  SPACING_STUDY,
  type RetentionDelay,
} from "@/lib/education/spacing-schedules";

const ACCENT = "var(--color-accent-gold, #b18b4c)";
const AXIS = { left: 40, right: 333, top: 18, bottom: 153 };
const X_TICKS = [0, 21, 42, 63, 84, 105];
const Y_TICKS = [0, 25, 50, 75, 100];

function chartX(days: number) {
  return AXIS.left + (days / MAX_STUDY_GAP) * (AXIS.right - AXIS.left);
}

function chartY(proportion: number) {
  return AXIS.bottom - proportion * (AXIS.bottom - AXIS.top);
}

function formatRecall(proportion: number) {
  return `${(proportion * 100).toFixed(1)}%`;
}

function RecallPlot({ delay, gap }: { delay: RetentionDelay; gap: number }) {
  const y = chartY(fittedRecall(gap, delay));
  const baseline = chartY(fittedRecall(0, delay));
  const curve = Array.from(
    { length: MAX_STUDY_GAP + 1 },
    (_, day) =>
      `${day === 0 ? "M" : "L"} ${chartX(day).toFixed(2)} ${chartY(fittedRecall(day, delay)).toFixed(2)}`
  ).join(" ");

  return (
    <figure>
      <svg
        viewBox="0 0 355 194"
        className="bg-bg-elevated block h-auto w-full rounded-xl"
        role="img"
        aria-label={`复习后第 ${delay} 天的回忆拟合曲线，选中复习间隔 ${gap} 天，拟合正确率 ${formatRecall(fittedRecall(gap, delay))}。`}
      >
        {Y_TICKS.map((tick) => (
          <g key={tick}>
            <line
              x1={AXIS.left}
              y1={chartY(tick / 100)}
              x2={AXIS.right}
              y2={chartY(tick / 100)}
              stroke="var(--color-border-subtle)"
            />
            <text
              x={AXIS.left - 5}
              y={chartY(tick / 100) + 3}
              textAnchor="end"
              fill="var(--color-fg-secondary)"
              fontSize="10"
            >
              {tick}%
            </text>
          </g>
        ))}
        {X_TICKS.map((tick) => (
          <text
            key={tick}
            x={chartX(tick)}
            y={AXIS.bottom + 14}
            textAnchor="middle"
            fill="var(--color-fg-secondary)"
            fontSize="10"
          >
            {tick}
          </text>
        ))}
        <text
          x={(AXIS.left + AXIS.right) / 2}
          y={AXIS.bottom + 32}
          textAnchor="middle"
          fill="var(--color-fg-secondary)"
          fontSize="11"
        >
          复习间隔（天）
        </text>
        <line
          x1={AXIS.left}
          y1={baseline}
          x2={AXIS.right}
          y2={baseline}
          stroke="var(--color-fg-secondary)"
          strokeDasharray="4 4"
        />
        <path d={curve} fill="none" stroke={ACCENT} strokeWidth="2.5" />
        <line
          x1={chartX(gap)}
          y1={y}
          x2={chartX(gap)}
          y2={AXIS.bottom}
          stroke={ACCENT}
          strokeDasharray="2 3"
        />
        <circle
          cx={chartX(gap)}
          cy={y}
          r="4.5"
          fill="var(--color-bg-elevated)"
          stroke={ACCENT}
          strokeWidth="2"
        />
      </svg>
      <figcaption className="text-fg-secondary mt-2 text-xs leading-relaxed">
        实线是原论文图 4 的拟合回忆正确率，虚线是同一测验延迟下 0
        天组的拟合值。圆点对应所选的复习间隔。拟合曲面是作者对全部条件的一个近似（论文报告 R² =
        0.98），曲线的峰值位置和增幅与下方的实测组不会逐点相同。
      </figcaption>
    </figure>
  );
}

export function SpacingLab() {
  const [delay, setDelay] = useState<RetentionDelay>(7);
  const [gap, setGap] = useState(0);
  const study = SPACING_STUDY[delay];
  const condition = study.conditions.find(([days]) => days === gap) ?? study.conditions[0];
  const [selectedGap, participants] = condition;

  function selectDelay(next: RetentionDelay) {
    setDelay(next);
    if (!SPACING_STUDY[next].conditions.some(([days]) => days === selectedGap)) setGap(0);
  }

  return (
    <div className="border-border-faint bg-bg-near space-y-5 rounded-2xl border p-4 sm:p-6">
      <fieldset>
        <legend className="text-fg-primary mb-2 text-sm font-medium">复习到测验的延迟</legend>
        <div className="flex flex-wrap gap-2">
          {RETENTION_DELAYS.map((days) => (
            <LabChip key={days} pressed={days === delay} onClick={() => selectDelay(days)}>
              测验延迟 {days} 天
            </LabChip>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="text-fg-primary mb-2 text-sm font-medium">初学到复习的间隔</legend>
        <div className="flex flex-wrap gap-2">
          {study.conditions.map(([days]) => (
            <LabChip key={days} pressed={days === selectedGap} onClick={() => setGap(days)}>
              间隔 {days} 天
            </LabChip>
          ))}
        </div>
      </fieldset>
      <RecallPlot delay={delay} gap={selectedGap} />
      <div className="grid gap-3 sm:grid-cols-2">
        <section className="bg-bg-elevated rounded-xl p-3">
          <h2 className="text-fg-primary mb-1 text-sm font-semibold">所选条件</h2>
          <p className="text-fg-secondary text-sm leading-relaxed" role="status">
            第 0 天初学，第 {selectedGap} 天复习，第 {selectedGap + delay} 天测验。原论文表 1 记录{" "}
            {participants} 人，所选条件的拟合正确率为{" "}
            {formatRecall(fittedRecall(selectedGap, delay))}。
          </p>
        </section>
        <section className="bg-bg-elevated rounded-xl p-3">
          <h2 className="text-fg-primary mb-1 text-sm font-semibold">实测成绩最高的组</h2>
          <p className="text-fg-secondary text-sm leading-relaxed">
            在复习后 {delay} 天测验的各个实测组中，间隔 {study.bestRecallGap}{" "}
            天的组回忆正确率最高，较间隔 0 天的组相对提高 {study.relativeRecallGain}%。
          </p>
        </section>
      </div>
    </div>
  );
}
