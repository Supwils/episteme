"use client";

import { useState } from "react";
import { BALMER_LINES, spectrumReading } from "@/lib/chemistry/spectrum-readings";

const BANDS = [
  { label: "γ 射线", end: 0.01, color: "#16a085" },
  { label: "X 射线", end: 10, color: "#4a8fcb" },
  { label: "紫外", end: 400, color: "#9257bd" },
  { label: "可见光", end: 700, color: "#f0cb72" },
  { label: "红外", end: 1e6, color: "#ce6b68" },
  { label: "微波", end: 1e9, color: "#7586dd" },
  { label: "较长的无线电波", end: 1e12, color: "#9a78d0" },
] as const;
const FIRST_WAVELENGTH = 1e-3;
const PLOT = { left: 20, right: 370 };
const VISIBLE = { min: 400, max: 700 };
const SELECTED = "var(--color-fg-primary)";
const LABEL = "var(--color-fg-secondary)";
const PRESETS = [
  { label: "250 nm", wavelengthNm: 250 },
  ...BALMER_LINES.map((line) => ({ label: line.symbol, wavelengthNm: line.wavelengthNm })),
  { label: "10 µm", wavelengthNm: 1e4 },
];

function formatValue(value: number) {
  return value.toLocaleString("en-US", { maximumSignificantDigits: 5 });
}

function wavelengthText(wavelengthNm: number) {
  return wavelengthNm >= 1000
    ? `${formatValue(wavelengthNm / 1000)} µm`
    : `${formatValue(wavelengthNm)} nm`;
}

function Overview({ wavelength }: { wavelength: number }) {
  const xOf = (nm: number) =>
    PLOT.left + (Math.log10(nm / FIRST_WAVELENGTH) / 15) * (PLOT.right - PLOT.left);
  const visible = (xOf(VISIBLE.min) + xOf(VISIBLE.max)) / 2;
  return (
    <svg
      viewBox="0 0 390 88"
      className="bg-bg-elevated block h-auto w-full rounded-lg"
      role="img"
      aria-label="电磁波谱对数概览，从左向右波长变长，短波区域依次为伽马射线、X 射线、紫外、可见光和红外"
    >
      {BANDS.map((band, index) => {
        const start = xOf(BANDS[index - 1]?.end ?? FIRST_WAVELENGTH);
        const end = xOf(band.end);
        return (
          <rect
            key={band.label}
            x={start}
            y="31"
            width={end - start}
            height="13"
            fill={band.color}
          />
        );
      })}
      <path d={`M${visible} 29 V16`} stroke="#f0cb72" />
      <text x={visible} y="13" fill={LABEL} textAnchor="middle" fontSize="10">
        可见光
      </text>
      {[
        { nm: 1e-3, label: "1 pm" },
        { nm: 1, label: "1 nm" },
        { nm: 1e3, label: "1 µm" },
        { nm: 1e6, label: "1 mm" },
        { nm: 1e9, label: "1 m" },
        { nm: 1e12, label: "1 km" },
      ].map(({ nm, label }) => (
        <g key={nm}>
          <line x1={xOf(nm)} y1="44" x2={xOf(nm)} y2="50" stroke={LABEL} />
          <text x={xOf(nm)} y="64" textAnchor="middle" fontSize="10" fill={LABEL}>
            {label}
          </text>
        </g>
      ))}
      <path
        d={`M${xOf(wavelength) - 4} 48 L${xOf(wavelength) + 4} 48 L${xOf(wavelength)} 40 Z`}
        fill={SELECTED}
        stroke="var(--color-bg-elevated)"
        strokeWidth="1"
      />
      <text x="195" y="80" textAnchor="middle" fontSize="10" fill={LABEL}>
        真空波长（对数刻度）
      </text>
    </svg>
  );
}

function BalmerSpectrum({ wavelength }: { wavelength: number }) {
  const visibleX = (nm: number) =>
    PLOT.left + ((nm - VISIBLE.min) / (VISIBLE.max - VISIBLE.min)) * (PLOT.right - PLOT.left);
  const inVisible = wavelength >= VISIBLE.min && wavelength <= VISIBLE.max;
  return (
    <svg
      viewBox="0 0 390 97"
      className="bg-bg-elevated block h-auto w-full rounded-lg"
      role="img"
      aria-label={`可见区的四条氢巴耳末谱线，使用线性刻度。${inVisible ? `选中波长 ${wavelengthText(wavelength)}。` : "选中波长落在可见区之外。"}`}
    >
      <rect x={PLOT.left} y="22" width={PLOT.right - PLOT.left} height="26" fill="#131522" />
      {BALMER_LINES.map((line) => (
        <g key={line.symbol}>
          <line
            x1={visibleX(line.wavelengthNm)}
            y1="22"
            x2={visibleX(line.wavelengthNm)}
            y2="48"
            stroke={line.color}
            strokeWidth="2"
          />
          <text
            x={visibleX(line.wavelengthNm)}
            y="16"
            textAnchor="middle"
            fontSize="10"
            fill={LABEL}
          >
            {line.symbol}
          </text>
        </g>
      ))}
      {[400, 500, 600, 700].map((tick) => (
        <g key={tick}>
          <line x1={visibleX(tick)} y1="48" x2={visibleX(tick)} y2="54" stroke={LABEL} />
          <text x={visibleX(tick)} y="68" textAnchor="middle" fill={LABEL} fontSize="10">
            {tick}
          </text>
        </g>
      ))}
      {inVisible && (
        <path
          d={`M${visibleX(wavelength) - 4} 59 L${visibleX(wavelength) + 4} 59 L${visibleX(wavelength)} 50 Z`}
          fill={SELECTED}
        />
      )}
      <text x="195" y="87" textAnchor="middle" fill={LABEL} fontSize="10">
        真空波长 / nm（线性刻度）
      </text>
    </svg>
  );
}

export function ElectromagneticSpectrum() {
  const [wavelength, setWavelength] = useState(BALMER_LINES[0]!.wavelengthNm);
  const reading = spectrumReading(wavelength);
  const selectedLine = BALMER_LINES.find((line) => line.wavelengthNm === wavelength);
  const values = [
    ["频率", reading.frequencyThz, "THz"],
    ["光谱波数", reading.wavenumberCm, "cm⁻¹"],
    ["每个光子能量", reading.electronVolts, "eV"],
    ["每摩尔光子能量", reading.molarKilojoules, "kJ/mol"],
  ] as const;

  return (
    <figure className="border-border-faint bg-bg-near my-8 overflow-hidden rounded-xl border">
      <figcaption className="border-border-faint border-b px-4 py-3 sm:px-6">
        <p className="text-fg-primary font-semibold">电磁波谱与光子能量</p>
        <p className="text-fg-secondary mt-1 text-xs leading-relaxed">
          选择波长或一条氢谱线，查看同一光子怎样用不同单位表示。
        </p>
      </figcaption>
      <div className="space-y-4 p-4 sm:p-6">
        <Overview wavelength={wavelength} />
        <ul
          className="text-fg-secondary flex flex-wrap gap-x-3 gap-y-1.5 text-xs"
          aria-label="波段图例"
        >
          {BANDS.map((band) => (
            <li key={band.label} className="flex items-center gap-1">
              <span
                className="size-2 rounded-sm"
                aria-hidden="true"
                style={{ backgroundColor: band.color }}
              />
              {band.label}
            </li>
          ))}
        </ul>
        <label className="text-fg-secondary grid gap-2 text-sm">
          <span className="flex justify-between gap-2">
            真空波长 <span className="text-fg-primary font-mono">{wavelengthText(wavelength)}</span>
          </span>
          <input
            type="range"
            min="2"
            max="5"
            step="0.001"
            value={Math.log10(wavelength)}
            aria-label="真空波长"
            aria-valuetext={wavelengthText(wavelength)}
            className="min-h-8 w-full accent-current"
            onChange={(event) => setWavelength(10 ** event.currentTarget.valueAsNumber)}
          />
        </label>
        <div className="flex flex-wrap gap-2" role="group" aria-label="选取波长或氢谱线">
          {PRESETS.map((preset) => (
            <button
              type="button"
              key={preset.label}
              aria-pressed={preset.wavelengthNm === wavelength}
              onClick={() => setWavelength(preset.wavelengthNm)}
              className="border-border-subtle text-fg-secondary aria-pressed:border-fg-secondary aria-pressed:text-fg-primary min-h-8 rounded-full border px-3 text-xs"
            >
              {preset.label}
            </button>
          ))}
        </div>
        <BalmerSpectrum wavelength={wavelength} />
        <p role="status" className="text-fg-secondary text-xs leading-relaxed">
          {selectedLine
            ? `${selectedLine.symbol} 对应氢原子 n = ${selectedLine.upper} → 2 的跃迁。`
            : "当前为自选波长。"}{" "}
          可见区示意采用 400 至 700 nm。四条谱线按里德伯式估算真空波长。
        </p>
        <dl className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {values.map(([label, value, unit]) => (
            <div key={label} className="bg-bg-elevated rounded-md p-2.5">
              <dt className="text-fg-secondary text-xs">{label}</dt>
              <dd className="text-fg-primary mt-1 font-mono text-sm">
                {formatValue(value)} {unit}
              </dd>
            </div>
          ))}
        </dl>
        <p className="text-fg-secondary text-xs leading-relaxed">
          总览采用近似的波段分界。真空中频率 ν = c/λ，光谱波数是波长的倒数，单光子能量是 hν。{" "}
          <a
            className="text-accent-gold underline underline-offset-4"
            href="https://physics.nist.gov/Pubs/AtSpec/node18.html"
          >
            NIST 氢原子谱线
          </a>
          {" · "}
          <a
            className="text-accent-gold underline underline-offset-4"
            href="https://www.bipm.org/en/measurement-units/"
          >
            BIPM 国际单位制常量
          </a>
        </p>
      </div>
    </figure>
  );
}
