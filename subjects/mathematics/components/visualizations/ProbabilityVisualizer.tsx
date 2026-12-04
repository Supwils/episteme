"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { FrequencyTrace } from "./FrequencyTrace";
import {
  appendDraws,
  draw,
  emptyRun,
  EXPERIMENTS,
  PROBABILITY_EXPERIMENT_ID,
  type Experiment,
} from "./probability-experiment";
import "./probability-experiment.css";

const types = Object.keys(EXPERIMENTS) as Experiment[];
const percent = (value: number) => `${(value * 100).toFixed(1)}%`;

function SamplingBench({ type, heads }: { type: Experiment; heads: number }) {
  const [run, setRun] = useState(() => emptyRun(type));
  const [running, setRunning] = useState(false);
  const [inspectedIndex, setInspectedIndex] = useState<number | null>(null);
  const [outcome, setOutcome] = useState(0);
  const singleDrawRef = useRef<HTMLButtonElement>(null);
  const labels = EXPERIMENTS[type].outcomes;
  const theory = type === "coin" ? (outcome === 0 ? heads : 100 - heads) / 100 : 1 / labels.length;
  const actual = run.total ? run.counts[outcome]! / run.total : null;

  const sample = useCallback(
    (count: number) => {
      const outcomes = Array.from({ length: count }, () => draw(type, heads, Math.random()));
      setInspectedIndex(null);
      setRun((previous) => appendDraws(previous, outcomes));
    },
    [type, heads]
  );

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => sample(10), 250);
    return () => window.clearInterval(timer);
  }, [running, sample]);

  return (
    <>
      <div className="prob-actions" role="group" aria-label="抽样操作">
        {[1, 10, 100, 1000].map((n) => (
          <button
            key={n}
            ref={n === 1 ? singleDrawRef : undefined}
            type="button"
            onClick={() => sample(n)}
          >
            {n} 次
          </button>
        ))}
        <button type="button" onClick={() => setRunning(!running)}>
          {running ? "停止" : "自动运行"}
        </button>
        <button
          type="button"
          disabled={!run.total && !running}
          onClick={(event) => {
            if (document.activeElement === event.currentTarget)
              singleDrawRef.current?.focus({ preventScroll: true });
            setRunning(false);
            setInspectedIndex(null);
            setRun(emptyRun(type));
          }}
        >
          重置
        </button>
      </div>
      <figure className="prob-trace">
        <figcaption>
          <strong>{labels[outcome]}的累计频率</strong>
          <span>
            总试验 <b>{run.total.toLocaleString("zh-CN")}</b> 次
          </span>
        </figcaption>
        <div className="prob-legend">
          <span>
            理论 <b>{percent(theory)}</b>
          </span>
          <span>
            实测 <b>{actual === null ? "—" : percent(actual)}</b>
          </span>
        </div>
        <FrequencyTrace
          run={run}
          outcome={outcome}
          theory={theory}
          label={labels[outcome]!}
          inspectedIndex={inspectedIndex}
          onInspect={setInspectedIndex}
          running={running}
        />
      </figure>
      <fieldset className="prob-outcomes">
        <legend>选择要观察的结果</legend>
        {labels.map((label, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={index === outcome}
            onClick={() => setOutcome(index)}
          >
            {label}
            <small>{run.counts[index]!.toLocaleString("zh-CN")} 次</small>
          </button>
        ))}
      </fieldset>
      <p className="prob-note" aria-live={running ? "off" : "polite"}>
        {actual === null
          ? "每次试验后，出现次数除以总次数，就是这个结果的累计频率。"
          : `本轮${labels[outcome]}出现 ${run.counts[outcome]} / ${run.total} 次，与理论值相差 ${(Math.abs(actual - theory) * 100).toFixed(1)} 个百分点。增加试验次数，误差也可能暂时变大。`}
      </p>
    </>
  );
}

export default function ProbabilityVisualizer() {
  const [type, setType] = useState<Experiment>("coin");
  const [heads, setHeads] = useState(50);
  const id = useId();
  return (
    <section
      id={PROBABILITY_EXPERIMENT_ID}
      className="prob-lab scroll-mt-24"
      aria-label="概率抽样实验"
    >
      <h3>试多少次，频率才接近概率？</h3>
      <div className="prob-modes" role="group" aria-label="选择实验">
        {types.map((mode) => (
          <button
            type="button"
            key={mode}
            aria-pressed={type === mode}
            onClick={() => setType(mode)}
          >
            {EXPERIMENTS[mode].label}
          </button>
        ))}
      </div>
      {type === "coin" ? (
        <div className="prob-parameter">
          <label htmlFor={id}>
            每次抛出正面的概率 <b>{heads}%</b>
          </label>
          <input
            id={id}
            type="range"
            min="0"
            max="100"
            step="1"
            value={heads}
            aria-valuetext={`${heads}%`}
            onChange={(event) => setHeads(event.currentTarget.valueAsNumber)}
          />
          <small>每次独立抛掷。改变概率会开始新的一轮。</small>
        </div>
      ) : (
        <p className="prob-note">
          {type === "dice"
            ? "每次独立掷一枚均匀的六面骰子。"
            : "从一副去掉大小王的扑克牌里抽一张，放回洗匀，再抽下一张。"}
        </p>
      )}
      <SamplingBench key={`${type}-${heads}`} type={type} heads={heads} />
    </section>
  );
}
