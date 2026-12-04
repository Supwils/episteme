"use client";

import { useState } from "react";
import {
  CACHE_STRIDES,
  CACHE_WAYS,
  LINE_COUNT,
  LINE_WORDS,
  simulateCacheTrace,
  strideAccesses,
  type CacheOutcome,
  type CacheStride,
  type CacheWays,
} from "@/lib/computer-science/cache-locality";

const PATTERNS = [
  {
    id: "scan",
    label: "按步长扫描",
    summary: "访问地址 0–15，观察同一块内各个字怎样共享一次装入。",
  },
  {
    id: "alternating",
    label: "反复交替两块",
    summary: "反复读地址 0 和 16。两块会进同一组，试着增加每组可用槽位。",
  },
  {
    id: "five",
    label: "循环访问五块",
    summary: "按同一顺序循环读五块。缓存只有四槽，全部放在同一组时也会替换旧块。",
  },
] as const;
type Pattern = (typeof PATTERNS)[number]["id"];

const WAY_LABELS = { 1: "直接映射", 2: "两路组相联", 4: "全相联" } as const;
const OUTCOMES = {
  hit: { label: "命中", tone: "bg-accent-gold/10 text-fg-primary border-accent-gold/60" },
  compulsory: { label: "首次未命中", tone: "bg-bg-elevated text-fg-primary border-border-subtle" },
  conflict: {
    label: "冲突未命中",
    tone: "bg-accent-cyan/10 text-fg-primary border-accent-cyan/60",
  },
  capacity: {
    label: "容量未命中",
    tone: "bg-accent-violet/10 text-fg-primary border-accent-violet/60",
  },
} satisfies Record<CacheOutcome, { label: string; tone: string }>;

function choiceClass(active: boolean) {
  return `min-h-10 rounded-lg border px-3 py-1.5 text-sm ${
    active
      ? "border-accent-gold/70 bg-accent-gold/10 text-fg-primary"
      : "border-border-faint bg-bg-elevated text-fg-secondary hover:border-border-subtle"
  }`;
}

function patternAccesses(pattern: Pattern, stride: CacheStride): number[] {
  switch (pattern) {
    case "scan":
      return strideAccesses(stride);
    case "alternating":
      return Array.from({ length: 8 }, (_, i) => (i % 2 === 0 ? 0 : 16));
    case "five":
      return Array.from({ length: 15 }, (_, i) => (i % 5) * LINE_WORDS);
  }
}

export function CacheLocalityLab() {
  const [pattern, setPattern] = useState<Pattern>("scan");
  const [stride, setStride] = useState<CacheStride>(1);
  const [ways, setWays] = useState<CacheWays>(1);
  const [index, setIndex] = useState(0);
  const result = simulateCacheTrace(patternAccesses(pattern, stride), ways);
  const selected = result.steps[index]!;
  const groupCount = LINE_COUNT / ways;
  const example = PATTERNS.find(({ id }) => id === pattern)!;

  return (
    <div className="border-border-faint bg-bg-near space-y-5 rounded-2xl border p-4 sm:p-6">
      <div>
        <div role="group" aria-label="访问序列" className="flex flex-wrap gap-2">
          {PATTERNS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={id === pattern}
              className={choiceClass(id === pattern)}
              onClick={() => {
                if (id !== pattern) setIndex(0);
                setPattern(id);
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <p className="text-fg-secondary mt-2 text-sm leading-relaxed">{example.summary}</p>
      </div>
      {pattern === "scan" && (
        <fieldset>
          <legend className="text-fg-primary mb-2 text-sm font-medium">步长（字）</legend>
          <div className="grid grid-cols-4 gap-2">
            {CACHE_STRIDES.map((value) => (
              <button
                key={value}
                type="button"
                aria-pressed={value === stride}
                className={choiceClass(value === stride)}
                onClick={() => {
                  if (value !== stride) setIndex(0);
                  setStride(value);
                }}
              >
                {value}
              </button>
            ))}
          </div>
        </fieldset>
      )}
      <fieldset>
        <legend className="text-fg-primary mb-2 text-sm font-medium">缓存组织</legend>
        <div className="flex flex-wrap gap-2">
          {CACHE_WAYS.map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={value === ways}
              className={choiceClass(value === ways)}
              onClick={() => setWays(value)}
            >
              {WAY_LABELS[value]}
            </button>
          ))}
        </div>
        <p className="text-fg-muted mt-2 text-xs">
          共 {LINE_COUNT} 槽，{groupCount} 组 × 每组 {ways} 槽。组号 = 内存块号 mod {groupCount}。
        </p>
      </fieldset>
      <dl className="grid grid-cols-2 gap-2 sm:grid-cols-4" aria-label="整个访问序列的统计">
        {(Object.keys(OUTCOMES) as CacheOutcome[]).map((outcome) => (
          <div
            key={outcome}
            className={`min-w-0 rounded-lg border p-2.5 ${OUTCOMES[outcome].tone}`}
          >
            <dt className="text-xs">{OUTCOMES[outcome].label}</dt>
            <dd className="mt-0.5 font-mono text-lg tabular-nums">{result.totals[outcome]}</dd>
          </div>
        ))}
      </dl>

      <section className="border-border-faint space-y-3 border-t pt-4">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <h2 className="text-fg-primary text-base font-semibold">逐次查看缓存</h2>
          <div className="flex gap-2">
            <button
              type="button"
              className={choiceClass(false) + " aria-disabled:opacity-40"}
              aria-disabled={index === 0}
              onClick={() => setIndex(Math.max(0, index - 1))}
            >
              前一次
            </button>
            <button
              type="button"
              className={choiceClass(false) + " aria-disabled:opacity-40"}
              aria-disabled={index === result.steps.length - 1}
              onClick={() => setIndex(Math.min(result.steps.length - 1, index + 1))}
            >
              后一次
            </button>
          </div>
        </div>
        <div
          className="grid grid-cols-4 gap-2 sm:grid-cols-8"
          role="group"
          aria-label="选择要检查的访问"
        >
          {result.steps.map((step, position) => (
            <button
              key={position}
              type="button"
              aria-label={`第 ${position + 1} 次访问，地址 ${step.address}，${OUTCOMES[step.outcome].label}`}
              aria-pressed={position === index}
              className={`min-h-10 rounded-lg border px-1 font-mono text-sm ${position === index ? "border-fg-primary text-fg-primary" : "border-border-faint text-fg-secondary"}`}
              onClick={() => setIndex(position)}
            >
              {step.address}
            </button>
          ))}
        </div>
        <p role="status" className="text-fg-primary text-sm leading-relaxed">
          第 {index + 1} / {result.steps.length} 次，地址 {selected.address} 属于块 {selected.line}
          ， 进入组 {selected.set}。{OUTCOMES[selected.outcome].label}。
          {selected.evicted !== null && `替换块 ${selected.evicted}。`}
        </p>
        <ol aria-label="访问后的缓存组" className="space-y-2">
          {selected.sets.map((queue, set) => (
            <li
              key={set}
              className="border-border-faint grid grid-cols-[3.5rem_minmax(0,1fr)] items-center gap-2 rounded-lg border p-2"
            >
              <span className="text-fg-secondary px-1 text-sm">组 {set}</span>
              <ol
                aria-label={`组 ${set} 内从最久未访问到最近访问`}
                className="grid gap-1.5"
                style={{ gridTemplateColumns: `repeat(${ways}, minmax(0, 1fr))` }}
              >
                {Array.from({ length: ways }, (_, slot) => {
                  const line = queue[slot];
                  const current = set === selected.set && line === selected.line;
                  return (
                    <li
                      key={slot}
                      className={`min-w-0 rounded-md border px-1 py-2 text-center text-xs ${
                        current
                          ? "border-accent-gold/70 bg-accent-gold/10 text-fg-primary"
                          : "border-border-faint text-fg-muted"
                      }`}
                    >
                      {line === undefined ? "空" : `块 ${line}`}
                    </li>
                  );
                })}
              </ol>
            </li>
          ))}
        </ol>
        <p className="text-fg-muted text-xs leading-relaxed">
          每组从左向右按访问新旧排。槽满时，优先替换最久未访问的块。
        </p>
      </section>
    </div>
  );
}
