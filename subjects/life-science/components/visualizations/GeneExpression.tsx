"use client";

import { useId, useMemo, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const CODON_TABLE: Record<string, string> = {
  UUU: "Phe",
  UUC: "Phe",
  UUA: "Leu",
  UUG: "Leu",
  CUU: "Leu",
  CUC: "Leu",
  CUA: "Leu",
  CUG: "Leu",
  AUU: "Ile",
  AUC: "Ile",
  AUA: "Ile",
  AUG: "Met",
  GUU: "Val",
  GUC: "Val",
  GUA: "Val",
  GUG: "Val",
  UCU: "Ser",
  UCC: "Ser",
  UCA: "Ser",
  UCG: "Ser",
  CCU: "Pro",
  CCC: "Pro",
  CCA: "Pro",
  CCG: "Pro",
  ACU: "Thr",
  ACC: "Thr",
  ACA: "Thr",
  ACG: "Thr",
  GCU: "Ala",
  GCC: "Ala",
  GCA: "Ala",
  GCG: "Ala",
  UAU: "Tyr",
  UAC: "Tyr",
  UAA: "Stop",
  UAG: "Stop",
  CAU: "His",
  CAC: "His",
  CAA: "Gln",
  CAG: "Gln",
  AAU: "Asn",
  AAC: "Asn",
  AAA: "Lys",
  AAG: "Lys",
  GAU: "Asp",
  GAC: "Asp",
  GAA: "Glu",
  GAG: "Glu",
  UGU: "Cys",
  UGC: "Cys",
  UGA: "Stop",
  UGG: "Trp",
  CGU: "Arg",
  CGC: "Arg",
  CGA: "Arg",
  CGG: "Arg",
  AGU: "Ser",
  AGC: "Ser",
  AGA: "Arg",
  AGG: "Arg",
  GGU: "Gly",
  GGC: "Gly",
  GGA: "Gly",
  GGG: "Gly",
};

const BASE_COLORS: Record<string, string> = {
  A: "#ef4444",
  T: "#3b82f6",
  U: "#3b82f6",
  G: "#22c55e",
  C: "#eab308",
};

// Convention used by the whole component: the reader types the coding (sense) strand 5'→3'.
// The template is its complement, written 3'→5' so both strands line up base for base, and the
// mRNA is built off the template, so it reads like the coding strand with U in place of T.
const DNA_PARTNER: Record<string, string> = { A: "T", T: "A", G: "C", C: "G" };
const RNA_PARTNER: Record<string, string> = { A: "U", T: "A", G: "C", C: "G" };

function pairBases(strand: string, partner: Record<string, string>): string {
  return strand
    .split("")
    .map((base) => partner[base] ?? "N")
    .join("");
}

interface Residue {
  codon: string;
  aminoAcid: string;
  isStart: boolean;
  isStop: boolean;
}

interface Translation {
  /** Index of the first AUG in the mRNA, or -1 when there is none. */
  start: number;
  residues: Residue[];
}

// The ribosome scans from the 5' end and starts at the first AUG, whatever frame it falls in.
function translate(mrna: string): Translation {
  const start = mrna.indexOf("AUG");
  const residues: Residue[] = [];
  if (start < 0) return { start, residues };
  for (let i = start; i + 3 <= mrna.length; i += 3) {
    const codon = mrna.slice(i, i + 3);
    const aminoAcid = CODON_TABLE[codon] ?? "???";
    const isStop = aminoAcid === "Stop";
    residues.push({ codon, aminoAcid, isStart: i === start, isStop });
    if (isStop) break;
  }
  return { start, residues };
}

type CodonRole = "untranslated" | "start" | "codon" | "stop";

function codonRoleAt(index: number, { start, residues }: Translation): CodonRole {
  if (start < 0 || index < start) return "untranslated";
  const residue = residues[Math.floor((index - start) / 3)];
  if (!residue) return "untranslated";
  if (residue.isStart) return "start";
  return residue.isStop ? "stop" : "codon";
}

// A gap before each translated codon (and before the 3' tail) groups the bases in threes.
function startsCodonGroup(index: number, { start, residues }: Translation): boolean {
  if (start < 0 || index === 0) return false;
  const translatedEnd = start + residues.length * 3;
  return index >= start && index <= translatedEnd && (index - start) % 3 === 0;
}

// A Kozak-style leader keeps the first AUG off position 1, so the scan for it is visible;
// the reading frame after it ends on a stop codon.
const DEFAULT_DNA = "GCCACCATGGCTAAAGAACTGTGGTAAGC";

type ViewMode = "overview" | "transcription" | "translation";

const MODE_INFO: Record<ViewMode, { label: string; description: string }> = {
  overview: {
    label: "总览",
    description: "DNA → mRNA → 蛋白质的完整流程。中心法则描述了遗传信息的流动方向。",
  },
  transcription: {
    label: "转录",
    description:
      "RNA 聚合酶读取 DNA 模板链（3\'→5\'），合成互补的 mRNA（5\'→3\'）。A→U, T→A, G→C, C→G。",
  },
  translation: {
    label: "翻译",
    description: "核糖体读取 mRNA 密码子（每 3 个碱基一组），tRNA 带来对应的氨基酸，形成多肽链。",
  },
};

const PRODUCT_EASE: [number, number, number, number] = [0.22, 0.61, 0.36, 1];

type Strand = "coding" | "template" | "mrna";

const STRAND_TINT: Record<Strand, { border: string; fill: string | null }> = {
  coding: { border: "30", fill: null },
  template: { border: "20", fill: null },
  mrna: { border: "40", fill: "10" },
};

const CODON_BAR: Record<CodonRole, string | null> = {
  untranslated: null,
  start: "#22c55e",
  codon: "#94a3b8",
  stop: "#ef4444",
};

interface BaseRowProps {
  label: string;
  sequence: string;
  strand: Strand;
  translation: Translation;
}

function BaseRow({ label, sequence, strand, translation }: BaseRowProps) {
  const tint = STRAND_TINT[strand];
  const isMrna = strand === "mrna";
  return (
    <div className="flex items-center gap-2" data-strand={strand}>
      <span
        className={`${isMrna ? "text-accent-cool" : "text-fg-muted"} w-20 shrink-0 font-mono text-[10px]`}
      >
        {label}
      </span>
      <div className="flex flex-1 flex-wrap gap-0.5">
        {sequence.split("").map((base, i) => {
          const color = BASE_COLORS[base] ?? "#888";
          const role = isMrna ? codonRoleAt(i, translation) : "untranslated";
          const bar = CODON_BAR[role];
          return (
            <span
              key={i}
              data-codon-role={isMrna ? role : undefined}
              className={`inline-flex h-6 w-5 items-center justify-center border font-mono text-[10px] font-bold ${
                startsCodonGroup(i, translation) ? "ml-1.5" : ""
              }`}
              style={{
                color,
                borderColor: `${color}${tint.border}`,
                background: tint.fill ? `${color}${tint.fill}` : undefined,
                boxShadow: bar ? `inset 0 -2px 0 ${bar}` : undefined,
              }}
            >
              {base}
            </span>
          );
        })}
      </div>
    </div>
  );
}

const DIAGRAM_WIDTH = 700;
const PAIRS_PER_ROW = 30;
const PAIR_PITCH = 22;
const ROW_LEFT = 20;
const BLOCK_TOP = 8;
const BLOCK_HEIGHT = 112;

interface PairCellProps {
  base: string;
  strand: "template" | "mrna";
  x: number;
  y: number;
}

function PairCell({ base, strand, x, y }: PairCellProps) {
  const color = BASE_COLORS[base] ?? "#888";
  const isMrna = strand === "mrna";
  return (
    <>
      <rect
        x={x}
        y={y}
        width={18}
        height={24}
        rx={2}
        fill={`${color}${isMrna ? "20" : "15"}`}
        stroke={`${color}${isMrna ? "40" : "30"}`}
        strokeWidth={1}
      />
      <text
        data-strand={strand}
        x={x + 9}
        y={y + 16}
        textAnchor="middle"
        fill={color}
        fontSize="11"
        fontFamily="monospace"
        fontWeight="700"
      >
        {base}
      </text>
    </>
  );
}

interface PairBlockProps {
  template: string;
  mrna: string;
  top: number;
  offset: number;
  showRange: boolean;
}

function PairBlock({ template, mrna, top, offset, showRange }: PairBlockProps) {
  const range = showRange ? ` · 第 ${offset + 1}–${offset + template.length} 位` : "";
  const labelProps = { x: ROW_LEFT, fontSize: "11", fontFamily: "monospace", fontWeight: "600" };
  return (
    <g>
      <text {...labelProps} y={top + 12} fill="#3b82f6">
        DNA 模板链 (3&apos;→5&apos;){range}
      </text>
      {template.split("").map((base, i) => {
        const x = ROW_LEFT + i * PAIR_PITCH;
        return (
          <g key={i} data-pair={offset + i}>
            <PairCell base={base} strand="template" x={x} y={top + 20} />
            <line
              x1={x + 9}
              y1={top + 44}
              x2={x + 9}
              y2={top + 62}
              stroke="var(--color-fg-muted)"
              strokeWidth={1}
              strokeDasharray="2 2"
            />
            <PairCell base={mrna.charAt(i)} strand="mrna" x={x} y={top + 62} />
          </g>
        );
      })}
      <text {...labelProps} y={top + 102} fill="#22c55e">
        mRNA (5&apos;→3&apos;){range}
      </text>
    </g>
  );
}

// Every base gets a pair: long inputs wrap onto further rows instead of being cut off.
function TranscriptionDiagram({ template, mrna }: { template: string; mrna: string }) {
  const rowCount = Math.max(1, Math.ceil(template.length / PAIRS_PER_ROW));
  const footerTop = BLOCK_TOP + rowCount * BLOCK_HEIGHT;
  return (
    <svg
      viewBox={`0 0 ${DIAGRAM_WIDTH} ${footerTop + 48}`}
      className="h-auto w-full"
      role="img"
      aria-label="转录过程示意图"
    >
      <defs>
        <marker id="arrow-right" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
          <polygon points="0 0, 8 3, 0 6" fill="#60a5fa" fillOpacity="0.7" />
        </marker>
      </defs>
      {Array.from({ length: rowCount }, (_, row) => {
        const offset = row * PAIRS_PER_ROW;
        return (
          <PairBlock
            key={row}
            template={template.slice(offset, offset + PAIRS_PER_ROW)}
            mrna={mrna.slice(offset, offset + PAIRS_PER_ROW)}
            top={BLOCK_TOP + row * BLOCK_HEIGHT}
            offset={offset}
            showRange={rowCount > 1}
          />
        );
      })}
      <text
        x={DIAGRAM_WIDTH / 2}
        y={footerTop + 10}
        textAnchor="middle"
        fill="#f97316"
        fontSize="10"
        fontFamily="monospace"
      >
        RNA 聚合酶 →
      </text>
      <line
        x1={280}
        y1={footerTop + 16}
        x2={420}
        y2={footerTop + 16}
        stroke="#f97316"
        strokeWidth={2}
        markerEnd="url(#arrow-right)"
        opacity={0.5}
      />
      <text
        x={DIAGRAM_WIDTH / 2}
        y={footerTop + 36}
        textAnchor="middle"
        fill="var(--color-fg-muted)"
        fontSize="9"
        fontFamily="monospace"
      >
        模板链 → mRNA 碱基配对: A→U, T→A, G→C, C→G
      </text>
    </svg>
  );
}

interface GeneExpressionProps {
  className?: string;
}

export function GeneExpression({ className }: GeneExpressionProps) {
  const reduce = useReducedMotion();
  const inputId = useId();
  const [dnaInput, setDnaInput] = useState(DEFAULT_DNA);
  const [mode, setMode] = useState<ViewMode>("overview");

  const codingStrand = useMemo(() => dnaInput.toUpperCase().replace(/[^ATGC]/g, ""), [dnaInput]);
  const templateStrand = useMemo(() => pairBases(codingStrand, DNA_PARTNER), [codingStrand]);
  const mrna = useMemo(() => pairBases(templateStrand, RNA_PARTNER), [templateStrand]);
  const translation = useMemo(() => translate(mrna), [mrna]);
  const protein = translation.residues;

  return (
    <div className={className}>
      <div className="border-border-faint bg-bg-near relative overflow-hidden border">
        <div className="border-border-faint flex items-center justify-between border-b px-4 py-2">
          <span className="text-fg-muted font-mono text-[10px] tracking-[0.28em] uppercase">
            基因表达 · gene expression
          </span>
          <div className="flex items-center gap-2">
            {(["overview", "transcription", "translation"] as ViewMode[]).map((m) => (
              <button
                key={m}
                type="button"
                aria-pressed={mode === m}
                onClick={() => setMode(m)}
                className={`border px-3 py-1 font-mono text-[10px] tracking-[0.2em] uppercase transition-colors duration-200 ${
                  mode === m
                    ? "border-accent-cool/40 bg-accent-cool/10 text-accent-cool"
                    : "border-border-subtle bg-bg-near hover:bg-bg-elevated text-fg-secondary"
                }`}
              >
                {MODE_INFO[m].label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4">
          <div className="mb-4">
            <label
              htmlFor={inputId}
              className="text-fg-muted mb-1 block font-mono text-[10px] tracking-[0.2em] uppercase"
            >
              输入 DNA 编码链（5&apos;&rarr;3&apos;）
            </label>
            <input
              id={inputId}
              type="text"
              value={dnaInput}
              onChange={(e) => setDnaInput(e.target.value.toUpperCase())}
              className="border-border-subtle bg-bg-deep text-fg-primary focus:border-accent-cool/40 w-full border px-3 py-2 font-mono text-sm outline-none"
              placeholder="输入 A, T, G, C 序列..."
              maxLength={60}
            />
            <p className="text-fg-muted mt-1 text-[11px] leading-relaxed">
              约定：输入的是编码链（有义链）。模板链是它的互补链，RNA 聚合酶照着模板链合成
              mRNA，所以 mRNA 的序列与编码链相同，只是 T 换成 U。
            </p>
            <p className="text-fg-disabled mt-1 font-mono text-[9px]">
              有效碱基: {codingStrand.length} / {dnaInput.length} · 仅接受 A, T, G, C
            </p>
          </div>

          <AnimatePresence mode="wait">
            {mode === "overview" && (
              <motion.div
                key="overview"
                initial={reduce ? {} : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? {} : { opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: PRODUCT_EASE }}
                className="space-y-4"
              >
                <div className="flex flex-col gap-2">
                  <BaseRow
                    label="编码链 5'→3'"
                    sequence={codingStrand}
                    strand="coding"
                    translation={translation}
                  />
                  <BaseRow
                    label="模板链 3'→5'"
                    sequence={templateStrand}
                    strand="template"
                    translation={translation}
                  />
                  <BaseRow
                    label="mRNA 5'→3'"
                    sequence={mrna}
                    strand="mrna"
                    translation={translation}
                  />
                  <p className="text-fg-muted font-mono text-[9px]">
                    mRNA
                    下方的色条标出被翻译的密码子：绿色为起始，红色为终止；没有色条的碱基不翻译。
                  </p>
                </div>

                <div className="border-border-faint border-t pt-3">
                  <p className="text-fg-muted mb-2 font-mono text-[10px] tracking-[0.2em] uppercase">
                    蛋白质产物
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {protein.length === 0 ? (
                      <span className="text-fg-disabled font-mono text-xs">
                        未找到起始密码子 AUG
                      </span>
                    ) : (
                      protein.map((p, i) => (
                        <motion.span
                          key={`aa-${i}`}
                          initial={reduce ? {} : { opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.2, delay: reduce ? 0 : i * 0.05 }}
                          className={`inline-flex items-center gap-1 border px-2 py-1 font-mono text-[10px] ${
                            p.isStart
                              ? "border-green-500/40 bg-green-500/10 text-green-400"
                              : p.isStop
                                ? "border-red-500/40 bg-red-500/10 text-red-400"
                                : "border-border-subtle bg-bg-deep text-fg-secondary"
                          }`}
                        >
                          <span className="text-fg-muted text-[8px]">{p.codon}</span>
                          <span className="font-bold">{p.aminoAcid}</span>
                        </motion.span>
                      ))
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {mode === "transcription" && (
              <motion.div
                key="transcription"
                initial={reduce ? {} : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? {} : { opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: PRODUCT_EASE }}
                className="space-y-4"
              >
                <TranscriptionDiagram template={templateStrand} mrna={mrna} />

                <div className="border-accent-cool/20 bg-accent-cool/5 rounded-lg border p-3">
                  <p className="text-fg-secondary text-xs leading-relaxed">
                    <span className="text-accent-cool font-medium">转录：</span>
                    RNA 聚合酶结合到基因的启动子区域，沿 DNA 模板链（3&apos;&rarr;5&apos;）移动，
                    合成互补的 mRNA 链（5&apos;&rarr;3&apos;）。转录后 mRNA
                    经过加工（加帽、加尾、剪接）后离开细胞核。
                  </p>
                </div>
              </motion.div>
            )}

            {mode === "translation" && (
              <motion.div
                key="translation"
                initial={reduce ? {} : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? {} : { opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: PRODUCT_EASE }}
                className="space-y-4"
              >
                {translation.start >= 0 && (
                  <p className="text-fg-muted font-mono text-[10px]">
                    核糖体从 5&apos; 端扫描，第一个 AUG 在 mRNA 第 {translation.start + 1}–
                    {translation.start + 3} 位，翻译从这里开始。
                  </p>
                )}
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse font-mono text-[10px]">
                    <thead>
                      <tr className="border-border-faint border-b">
                        <th className="text-fg-muted px-2 py-1.5 text-left">密码子</th>
                        <th className="text-fg-muted px-2 py-1.5 text-left">氨基酸</th>
                        <th className="text-fg-muted px-2 py-1.5 text-left">状态</th>
                      </tr>
                    </thead>
                    <tbody>
                      {protein.map((p, i) => (
                        <motion.tr
                          key={`trans-row-${i}`}
                          initial={reduce ? {} : { opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.2, delay: reduce ? 0 : i * 0.08 }}
                          className={`border-border-faint/50 border-b ${
                            p.isStart ? "bg-green-500/5" : p.isStop ? "bg-red-500/5" : ""
                          }`}
                        >
                          <td className="px-2 py-1.5">
                            <span className="flex gap-0.5">
                              {p.codon.split("").map((b, j) => (
                                <span
                                  key={j}
                                  style={{ color: BASE_COLORS[b] }}
                                  className="font-bold"
                                >
                                  {b}
                                </span>
                              ))}
                            </span>
                          </td>
                          <td className="text-fg-primary px-2 py-1.5 font-bold">{p.aminoAcid}</td>
                          <td className="px-2 py-1.5">
                            {p.isStart && <span className="text-green-400">起始密码子</span>}
                            {p.isStop && <span className="text-red-400">终止密码子</span>}
                            {!p.isStart && !p.isStop && <span className="text-fg-disabled">—</span>}
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                  {protein.length === 0 && (
                    <p className="text-fg-disabled py-4 text-center font-mono text-xs">
                      未找到起始密码子 AUG，请修改 DNA 序列
                    </p>
                  )}
                  {protein.length > 0 && !protein.some((p) => p.isStop) && (
                    <p className="text-fg-muted py-2 text-center font-mono text-xs">
                      读到序列末尾仍未遇到终止密码子，肽链在这里只是被截断。
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap gap-1">
                  {protein.map((p, i) => (
                    <motion.span
                      key={`aa-vis-${i}`}
                      initial={reduce ? {} : { opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.2, delay: reduce ? 0 : i * 0.05 }}
                      className={`inline-flex items-center border px-2 py-1 font-mono text-[10px] font-bold ${
                        p.isStart
                          ? "border-green-500/40 bg-green-500/10 text-green-400"
                          : p.isStop
                            ? "border-red-500/40 bg-red-500/10 text-red-400"
                            : "border-border-subtle bg-bg-deep text-fg-primary"
                      }`}
                    >
                      {p.aminoAcid}
                    </motion.span>
                  ))}
                </div>

                <div className="border-accent-cool/20 bg-accent-cool/5 rounded-lg border p-3">
                  <p className="text-fg-secondary text-xs leading-relaxed">
                    <span className="text-accent-cool font-medium">翻译：</span>
                    核糖体沿 mRNA 移动，每次读取 3 个碱基（一个密码子）。 tRNA
                    的反密码子与密码子配对，带来对应的氨基酸。 AUG
                    是起始密码子（甲硫氨酸），UAA/UAG/UGA 是终止密码子。
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="border-border-faint flex items-center justify-between border-t px-4 py-2">
          <div className="flex items-center gap-4">
            {Object.entries(BASE_COLORS).map(([base, color]) => (
              <div key={base} className="flex items-center gap-1.5">
                <span
                  className="inline-block h-2.5 w-2.5 rounded-none"
                  style={{ backgroundColor: color }}
                />
                <span className="text-fg-muted font-mono text-[9px]">{base}</span>
              </div>
            ))}
          </div>
          <span className="text-fg-disabled font-mono text-[9px]">
            中心法则: DNA → RNA → 蛋白质
          </span>
        </div>
      </div>
    </div>
  );
}
