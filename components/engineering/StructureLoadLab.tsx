"use client";

import { useState } from "react";
import {
  solveBeam,
  TEACHING_ALLOWABLE_MOMENT_KNM,
  type BeamLoads,
} from "@/lib/engineering/simple-beam";
import { BeamDiagrams } from "./BeamDiagrams";
import { LabMetric, LabSlider } from "./lab-ui";

const SPAN = 10;
const LOAD_MODES = [
  { id: "point", label: "集中荷载" },
  { id: "uniform", label: "均布荷载" },
  { id: "combined", label: "两种叠加" },
] as const;
type LoadMode = (typeof LOAD_MODES)[number]["id"];

export function StructureLoadLab() {
  const [mode, setMode] = useState<LoadMode>("point");
  const [loadKn, setLoadKn] = useState(80);
  const [positionM, setPositionM] = useState(4);
  const [intensity, setIntensity] = useState(8);
  const [start, setStart] = useState(0);
  const [end, setEnd] = useState(SPAN);
  const [cut, setCut] = useState(4);
  const point = mode !== "uniform";
  const uniform = mode !== "point";
  const loads: BeamLoads = {
    point: point ? { forceKn: loadKn, positionM } : undefined,
    uniform: uniform ? { intensityKnPerM: intensity, startM: start, endM: end } : undefined,
  };
  const result = solveBeam(SPAN, loads);
  const section = result.at(cut);
  const jump = Math.abs(section.shearLeft - section.shearRight) > 1e-9;
  const margin = result.maxMomentKnm - TEACHING_ALLOWABLE_MOMENT_KNM;
  const distance = Number(Math.abs(margin).toPrecision(3));
  const referenceReading =
    Math.abs(margin) < 1e-9
      ? "峰值达到参考线"
      : `峰值${margin > 0 ? "高于" : "低于"}参考线 ${distance} kN·m`;
  const shearReading = jump
    ? `剪力左侧 ${section.shearLeft.toFixed(1)} kN，右侧 ${section.shearRight.toFixed(1)} kN。`
    : `剪力 ${section.shearRight.toFixed(1)} kN。`;

  return (
    <div className="border-border-faint bg-bg-near space-y-5 rounded-2xl border p-4 sm:p-6">
      <div className="flex flex-wrap gap-2" role="group" aria-label="荷载方式">
        {LOAD_MODES.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={mode === id}
            onClick={() => setMode(id)}
            className="border-border-faint text-fg-secondary aria-pressed:border-fg-secondary aria-pressed:bg-bg-elevated aria-pressed:text-fg-primary min-h-10 rounded-lg border px-3 text-sm"
          >
            {label}
          </button>
        ))}
      </div>
      <BeamDiagrams solution={result} loads={loads} cut={cut} />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {point && (
          <>
            <LabSlider
              label="集中力"
              value={loadKn}
              min={20}
              max={200}
              step={1}
              onChange={setLoadKn}
              display={`${loadKn} kN`}
              hint="箭头处施加的竖向力"
              accent="var(--color-warning, #c3813c)"
            />
            <LabSlider
              label="集中力位置"
              value={positionM}
              min={1}
              max={9}
              step={0.1}
              onChange={setPositionM}
              display={`${positionM.toFixed(1)} m`}
              hint="从左支座量起"
              accent="var(--color-warning, #c3813c)"
            />
          </>
        )}
        {uniform && (
          <>
            <LabSlider
              label="均布荷载强度"
              value={intensity}
              min={1}
              max={40}
              step={1}
              onChange={setIntensity}
              display={`${intensity} kN/m`}
              hint={`均布荷载总力 ${result.patchForce.toFixed(1)} kN`}
              accent="var(--color-accent-cyan)"
            />
            <LabSlider
              label="均布荷载起点"
              value={start}
              min={0}
              max={Number((end - 0.5).toFixed(1))}
              step={0.1}
              onChange={setStart}
              display={`${start.toFixed(1)} m`}
              hint="从左支座量起"
              accent="var(--color-accent-cyan)"
            />
            <LabSlider
              label="均布荷载终点"
              value={end}
              min={Number((start + 0.5).toFixed(1))}
              max={SPAN}
              step={0.1}
              onChange={setEnd}
              display={`${end.toFixed(1)} m`}
              hint="从左支座量起"
              accent="var(--color-accent-cyan)"
            />
          </>
        )}
      </div>
      <section className="border-border-faint rounded-xl border p-3">
        <LabSlider
          label="读数截面"
          value={cut}
          min={0}
          max={SPAN}
          step={0.1}
          onChange={setCut}
          display={`${cut.toFixed(1)} m`}
          hint="竖虚线同时标记三张图上的同一截面"
          accent="var(--color-accent-gold)"
        />
        <p role="status" className="text-fg-primary mt-2 text-sm leading-relaxed">
          截面 x = {cut.toFixed(1)} m。{shearReading}弯矩 {section.moment.toFixed(1)} kN·m。
        </p>
      </section>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <LabMetric label="左支座反力" value={`${result.leftKn.toFixed(1)} kN`} sub="向上" />
        <LabMetric label="右支座反力" value={`${result.rightKn.toFixed(1)} kN`} sub="向上" />
        <LabMetric
          label="最大弯矩"
          value={`${result.maxMomentKnm.toFixed(1)} kN·m`}
          sub={`在 ${result.maxMomentXm.toFixed(2)} m 达到`}
        />
        <LabMetric
          label="教学弯矩参考值"
          value={`${TEACHING_ALLOWABLE_MOMENT_KNM} kN·m`}
          sub={referenceReading}
        />
      </div>
    </div>
  );
}
