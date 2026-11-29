"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import Link from "next/link";

type Observation = { sequence: string; accepted: boolean };
const INITIAL: Observation = { sequence: "2，4，6", accepted: true };
const HISTORY_LIMIT = 6;

export default function SequenceExperiment() {
  const fieldId = useId();
  const input = useRef<HTMLInputElement>(null);
  const [observations, setObservations] = useState<Observation[]>([]);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");
  const [repeated, setRepeated] = useState(false);

  function check(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const raw = input.current?.value.normalize("NFKC").trim() ?? "";
    const parts = raw.split(/(?:\s*[,、]\s*|\s+)/u);
    if (
      parts.length !== 3 ||
      !parts.every((part) => /^[+-]?\d+$/.test(part) && Number.isSafeInteger(Number(part)))
    ) {
      setError("请输入三个整数，用逗号或空格隔开。");
      setFeedback("");
      setRepeated(false);
      input.current?.focus();
      return;
    }
    const [a, b, c] = parts.map(Number) as [number, number, number];
    const trial = { sequence: [a, b, c].join("，"), accepted: a < b && b < c };
    const outcome = trial.accepted ? "符合规则" : "不符合规则";
    const known = [INITIAL, ...observations].some((row) => row.sequence === trial.sequence);
    setError("");
    setRepeated(known);
    setFeedback(`${trial.sequence} · ${outcome}${known ? "，已在记录中。" : "。"}`);
    if (!known) setObservations((rows) => [trial, ...rows].slice(0, HISTORY_LIMIT));
  }

  return (
    <section
      className="border-border-subtle bg-bg-panel text-fg-primary my-8 border px-4 py-5 font-sans sm:p-6"
      aria-labelledby="sequence-experiment"
    >
      <h2 id="sequence-experiment" className="font-display scroll-mt-24 text-xl font-semibold">
        给数列做一次检验
      </h2>
      <p className="text-fg-secondary mt-2 text-base leading-relaxed">
        2、4、6 符合一条隐藏的规则。猜一猜这条规则，再选三个数，看看结果是否符合你的预期。
      </p>
      <form onSubmit={check} className="mt-4">
        <label htmlFor={fieldId} className="text-fg-secondary text-sm">
          你的三个整数
        </label>
        <div className="mt-1 flex flex-wrap gap-2">
          <input
            ref={input}
            id={fieldId}
            type="text"
            autoComplete="off"
            enterKeyHint="go"
            maxLength={80}
            placeholder="例如 8，10，12"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${fieldId}-error` : undefined}
            onChange={() => {
              if (error) setError("");
            }}
            className="border-border-strong bg-bg-base min-h-11 min-w-0 flex-[1_1_10rem] rounded-sm border px-3 text-base"
          />
          <button
            type="submit"
            className="border-brass-ink text-brass-ink hover:bg-bg-elevated min-h-11 border px-4 font-semibold"
          >
            检验数列
          </button>
        </div>
        {error && (
          <p id={`${fieldId}-error`} role="alert" className="text-fg-primary mt-2 text-sm">
            {error}
          </p>
        )}
      </form>
      <p
        className={repeated ? "text-fg-secondary mt-2 text-sm" : "sr-only"}
        role="status"
        aria-atomic="true"
      >
        {feedback}
      </p>
      <div className="border-border-subtle mt-4 border-t">
        <p className="text-fg-muted py-2 text-sm">
          {observations.length < HISTORY_LIMIT
            ? "试验记录"
            : `最近 ${HISTORY_LIMIT} 次试验与初始数列`}
        </p>
        <ol aria-label="数列及检验结果">
          {[...observations, INITIAL].map((row) => (
            <li
              key={row.sequence}
              className="border-border-faint flex flex-wrap items-baseline justify-between gap-x-3 border-b py-2"
            >
              <span className="font-mono text-base tabular-nums">{row.sequence}</span>
              <span className="text-fg-secondary text-sm">
                {row.accepted ? "符合规则" : "不符合规则"}
              </span>
            </li>
          ))}
        </ol>
      </div>
      <details className="mt-2">
        <summary className="text-brass-ink min-h-11 cursor-pointer py-2.5 text-sm">
          揭示规则与解释
        </summary>
        <p className="text-fg-secondary text-base leading-relaxed">
          只要后一个数比前一个大，就符合规则。8、10、12
          同时符合“连续偶数”和“逐个递增”这两种猜想。试试 1、2、9，它能帮助区分这两种解释。
        </p>
        <Link
          href="/psychology/experiments/wason-1960-2-4-6"
          className="text-brass-ink inline-flex min-h-11 items-center text-sm underline underline-offset-4"
        >
          读沃森的原实验
        </Link>
      </details>
    </section>
  );
}
