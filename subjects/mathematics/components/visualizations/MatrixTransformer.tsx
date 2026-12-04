"use client";

import { useState } from "react";
import { MATRIX_COLORS, MatrixDiagram } from "./MatrixDiagram";
import {
  describeMatrix,
  IDENTITY_MATRIX,
  multiplyMatrices,
  numericMatrix,
  parseMatrix,
  rotationDraft,
  SHEAR_MATRIX,
  type MatrixDraft,
} from "./matrix-transform";

const PRESETS = [
  { label: "旋转", matrix: rotationDraft(30), angle: 30 },
  { label: "缩放", matrix: ["1.5", "0", "0", "1.5"] },
  { label: "剪切", matrix: SHEAR_MATRIX },
  { label: "反射", matrix: ["-1", "0", "0", "1"] },
  { label: "投影", matrix: ["1", "0", "0", "0"] },
  { label: "翻转", matrix: ["0", "1", "1", "0"] },
] as const satisfies readonly { label: string; matrix: MatrixDraft; angle?: number }[];

const ROWS = [
  [0, 1],
  [2, 3],
] as const;

type Factor = "A" | "B";
type MatrixInput = { draft: MatrixDraft; angle: number | null; preset: string | null };
const EXAMPLE_B: MatrixDraft = ["1", "1", "0", "1"];
const INITIAL_A: MatrixInput = { draft: IDENTITY_MATRIX, angle: 0, preset: null };
const INITIAL_B: MatrixInput = { draft: EXAMPLE_B, angle: null, preset: null };

function toggleClass(active: boolean) {
  return `min-h-10 rounded-lg border px-3 py-2 text-sm ${
    active
      ? "border-accent-indigo bg-accent-indigo/10 text-fg-primary"
      : "border-border-faint bg-bg-elevated text-fg-secondary hover:border-border-subtle"
  }`;
}

function readout(result: ReturnType<typeof describeMatrix>) {
  if (result.rank === 0) return "所有点都压到原点";
  if (result.rank === 1) return "整个平面压到同一条直线";
  return result.direction > 0 ? "保持朝向" : "翻转朝向";
}

export default function MatrixTransformer() {
  const [inputs, setInputs] = useState({ A: INITIAL_A, B: INITIAL_B });
  const [composing, setComposing] = useState(false);
  const [first, setFirst] = useState<Factor>("B");
  const [selectedFactor, setSelectedFactor] = useState<Factor>("A");
  const [showOriginal, setShowOriginal] = useState(true);
  const edited = composing ? selectedFactor : "A";
  const input = inputs[edited];
  const a = parseMatrix(inputs.A.draft);
  const b = composing ? parseMatrix(inputs.B.draft) : null;
  const intermediate = composing ? (first === "A" ? a : b) : null;
  const exact = composing
    ? a && b && (first === "A" ? multiplyMatrices(b, a) : multiplyMatrices(a, b))
    : a;
  const result = exact && describeMatrix(exact);
  const name = composing ? (first === "A" ? "BA" : "AB") : "A";

  function setInput(next: MatrixInput) {
    setInputs((previous) => ({ ...previous, [edited]: next }));
  }

  function loadExample() {
    setInputs({ A: { draft: ["2", "0", "0", "1"], angle: null, preset: null }, B: INITIAL_B });
    setComposing(true);
    setSelectedFactor("A");
    setFirst("B");
  }

  return (
    <div
      id="matrix-composition"
      className="border-border-faint bg-bg-panel scroll-mt-24 rounded-2xl border p-4 sm:p-6"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="实验模式">
          <button
            type="button"
            className={toggleClass(!composing)}
            aria-pressed={!composing}
            onClick={() => setComposing(false)}
          >
            单次变换
          </button>
          <button
            type="button"
            className={toggleClass(composing)}
            aria-pressed={composing}
            onClick={() => setComposing(true)}
          >
            两次变换
          </button>
        </div>
        <button
          type="button"
          className="text-fg-primary min-h-10 px-2 text-sm underline underline-offset-4"
          onClick={loadExample}
        >
          试试剪切与拉伸
        </button>
      </div>

      <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(15rem,0.74fr)]">
        <div className="min-w-0">
          {exact && result ? (
            <figure>
              <MatrixDiagram
                matrix={numericMatrix(exact)}
                intermediate={intermediate ? numericMatrix(intermediate) : undefined}
                showOriginal={showOriginal}
                label={`线性变换 ${name} 的网格、单位正方形和基向量`}
              />
              <figcaption className="text-fg-secondary mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs">
                {showOriginal && <span>灰色虚线 · 原单位正方形</span>}
                {composing && <span>金色虚线 · 第一步 {first}</span>}
                <span>紫色实线 · {name} 的结果</span>
              </figcaption>
            </figure>
          ) : (
            <div
              className="bg-bg-elevated text-fg-secondary grid aspect-square place-items-center rounded-xl p-6 text-center text-sm"
              role="status"
            >
              输入有效的矩阵系数后，图形会重新显示。
            </div>
          )}
          <button
            type="button"
            className="text-fg-secondary mt-2 min-h-10 text-sm"
            aria-pressed={showOriginal}
            onClick={() => setShowOriginal(!showOriginal)}
          >
            显示原网格
          </button>
        </div>

        <div className="min-w-0 space-y-4">
          {composing && (
            <div className="space-y-3">
              <div role="group" aria-label="变换顺序" className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  className={toggleClass(first === "B")}
                  aria-pressed={first === "B"}
                  onClick={() => setFirst("B")}
                >
                  先 B，再 A
                </button>
                <button
                  type="button"
                  className={toggleClass(first === "A")}
                  aria-pressed={first === "A"}
                  onClick={() => setFirst("A")}
                >
                  先 A，再 B
                </button>
              </div>
              <p className="text-fg-secondary text-xs">乘积 {name} 从右边的矩阵开始作用。</p>
              <div role="group" aria-label="编辑哪个矩阵" className="grid grid-cols-2 gap-2">
                {(["A", "B"] as const).map((factor) => (
                  <button
                    key={factor}
                    type="button"
                    className={toggleClass(edited === factor)}
                    aria-pressed={edited === factor}
                    onClick={() => setSelectedFactor(factor)}
                  >
                    编辑 {factor}
                  </button>
                ))}
              </div>
            </div>
          )}

          <fieldset className="border-border-faint rounded-xl border p-3">
            <legend className="text-fg-primary px-1 text-sm font-medium">矩阵 {edited}</legend>
            <div className="grid grid-cols-2 gap-2">
              {ROWS.flatMap((row, rowIndex) =>
                row.map((index, columnIndex) => (
                  <input
                    key={index}
                    type="text"
                    value={input.draft[index]}
                    aria-label={`矩阵 ${edited} 第 ${rowIndex + 1} 行第 ${columnIndex + 1} 列`}
                    autoComplete="off"
                    spellCheck={false}
                    onChange={(event) => {
                      const draft = [...input.draft] as [string, string, string, string];
                      draft[index] = event.currentTarget.value;
                      setInput({ draft, angle: null, preset: null });
                    }}
                    className="border-border-faint bg-bg-elevated text-fg-primary min-h-11 min-w-0 rounded-lg border px-3 font-mono text-base"
                  />
                ))
              )}
            </div>
            <p className="text-fg-muted mt-2 text-xs">
              支持小数和科学计数法，系数绝对值至多 1e70。
            </p>
          </fieldset>

          <label className="text-fg-secondary block text-sm">
            <span className="flex items-baseline justify-between gap-2">
              旋转角度{" "}
              <span className="text-fg-primary font-mono">
                {input.angle === null ? "—" : `${input.angle}°`}
              </span>
            </span>
            <input
              type="range"
              min={-180}
              max={180}
              value={input.angle ?? 0}
              onChange={(event) => {
                const angle = event.currentTarget.valueAsNumber;
                setInput({ draft: rotationDraft(angle), angle, preset: null });
              }}
              aria-valuetext={input.angle === null ? "当前矩阵为其他变换" : `${input.angle} 度`}
              className="accent-accent-indigo my-1 h-8 w-full"
            />
          </label>

          <div role="group" aria-label="预设变换" className="grid grid-cols-3 gap-1.5">
            {PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                className={toggleClass(input.preset === preset.label)}
                aria-pressed={input.preset === preset.label}
                onClick={() =>
                  setInput({
                    draft: preset.matrix,
                    angle: "angle" in preset ? preset.angle : null,
                    preset: preset.label,
                  })
                }
              >
                {preset.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="text-fg-secondary min-h-10 text-sm underline underline-offset-4"
            onClick={() => setInput(INITIAL_A)}
          >
            将 {edited} 恢复为单位矩阵
          </button>
        </div>
      </div>

      {result && (
        <div className="border-border-faint mt-4 border-t pt-4" aria-label="变换结果">
          <p className="text-fg-primary mb-3 text-sm font-medium">
            {name} · {readout(result)}
          </p>
          <dl className="text-fg-secondary grid grid-cols-2 gap-x-3 gap-y-3 text-sm sm:grid-cols-3">
            <div>
              <dt>行列式</dt>
              <dd className="font-mono">{result.determinant}</dd>
            </div>
            <div>
              <dt>面积倍数</dt>
              <dd className="font-mono">{result.area}</dd>
            </div>
            <div>
              <dt>秩</dt>
              <dd className="font-mono">{result.rank}</dd>
            </div>
            <div>
              <dt>
                <span
                  className="mr-1 inline-block h-2 w-2 rounded-full"
                  style={{ backgroundColor: MATRIX_COLORS.firstBasis }}
                />
                e₁ 的像
              </dt>
              <dd className="font-mono">({result.basis1.join(", ")})</dd>
            </div>
            <div>
              <dt>
                <span
                  className="mr-1 inline-block h-2 w-2 rounded-full"
                  style={{ backgroundColor: MATRIX_COLORS.secondBasis }}
                />
                e₂ 的像
              </dt>
              <dd className="font-mono">({result.basis2.join(", ")})</dd>
            </div>
          </dl>
        </div>
      )}
    </div>
  );
}
