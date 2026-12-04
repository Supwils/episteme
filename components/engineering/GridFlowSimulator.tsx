"use client";

import { useId, useMemo, useState } from "react";
import {
  lineStroke,
  solveDcPowerFlow,
  TEACHING_BUSES,
  TEACHING_LINES,
  type LineFlow,
  type PowerFlowResult,
} from "@/lib/engineering/dc-power-flow";
import { LabMetric, LabSlider } from "./lab-ui";

const VIEW = { w: 268, h: 196 };
const BUS_BY_ID = new Map(TEACHING_BUSES.map((bus) => [bus.id, bus]));

function lineName({ from, to }: { from: number; to: number }): string {
  return `${BUS_BY_ID.get(from)!.name}—${BUS_BY_ID.get(to)!.name}`;
}

function flowLabel(flow: LineFlow): string {
  if (Math.abs(flow.mw) < 0.05) return "约 0 MW";
  const [from, to] = flow.mw >= 0 ? [flow.from, flow.to] : [flow.to, flow.from];
  return `${BUS_BY_ID.get(from)!.name} → ${BUS_BY_ID.get(to)!.name} ${Math.abs(flow.mw).toFixed(1)} MW`;
}

function loadingLabel(loading: number): string {
  const pct = loading * 100;
  const rounded = pct.toFixed(1);
  if (rounded === "100.0" && pct > 100.0001) return ">100%";
  if (rounded === "100.0" && pct < 99.9999) return "<100%";
  return `${rounded}%`;
}

function GridDiagram({ result, selected }: { result: PowerFlowResult; selected: string }) {
  const id = useId();
  const flowById = new Map(result.lineFlows.map((flow) => [flow.id, flow]));
  const selectedLine = TEACHING_LINES.find((line) => line.id === selected);

  return (
    <figure>
      <svg
        viewBox={`0 0 ${VIEW.w} ${VIEW.h}`}
        className="bg-bg-elevated block h-auto w-full rounded-xl"
        role="img"
        aria-label={`五节点教学电网。箭头是有功潮流方向。${selectedLine ? `${lineName(selectedLine)}停用。` : "六条线路都在运行。"}`}
      >
        {TEACHING_LINES.map((line) => {
          const flow = flowById.get(line.id);
          const start = BUS_BY_ID.get(line.from)!;
          const end = BUS_BY_ID.get(line.to)!;
          const tone = flow ? lineStroke(flow.loading) : "var(--color-fg-muted)";
          const sign = flow && flow.mw < 0 ? -1 : 1;
          const dx = (end.x - start.x) * sign;
          const dy = (end.y - start.y) * sign;
          const mx = (start.x + end.x) / 2;
          const my = (start.y + end.y) / 2;
          return (
            <g key={line.id}>
              <line
                x1={start.x}
                y1={start.y}
                x2={end.x}
                y2={end.y}
                stroke={tone}
                strokeWidth={flow?.overloaded ? 3.6 : 2.15}
                strokeDasharray={flow ? undefined : "3 4"}
                opacity={flow ? 1 : 0.65}
              />
              {flow && Math.abs(flow.mw) >= 0.05 && (
                <>
                  <defs>
                    <marker
                      id={`${id}-${line.id}`}
                      viewBox="0 0 10 10"
                      refX="9"
                      refY="5"
                      markerWidth="6"
                      markerHeight="6"
                      orient="auto"
                    >
                      <path d="M0 0L10 5L0 10Z" fill={tone} />
                    </marker>
                  </defs>
                  <path
                    d={`M${mx - dx * 0.09} ${my - dy * 0.09} L${mx + dx * 0.06} ${my + dy * 0.06}`}
                    stroke={tone}
                    strokeWidth={flow.overloaded ? 2.4 : 1.7}
                    markerEnd={`url(#${id}-${line.id})`}
                  />
                </>
              )}
            </g>
          );
        })}
        {TEACHING_BUSES.map((bus) => (
          <g key={bus.id}>
            <circle
              cx={bus.x}
              cy={bus.y}
              r={11}
              fill="var(--color-bg-elevated)"
              stroke="var(--color-fg-secondary)"
              strokeWidth="1.5"
            />
            <text
              x={bus.x}
              y={bus.y + 23}
              textAnchor="middle"
              fill="var(--color-fg-primary)"
              fontSize="8.5"
              paintOrder="stroke"
              stroke="var(--color-bg-elevated)"
              strokeWidth="2.8"
            >
              {bus.name}
            </text>
          </g>
        ))}
      </svg>
      <figcaption className="text-fg-secondary mt-2 text-xs leading-relaxed">
        箭头表示有功方向。粗红线超过教学限额，灰色虚线表示线路停用。
      </figcaption>
    </figure>
  );
}

export function GridFlowSimulator() {
  const [thermalMw, setThermalMw] = useState(70);
  const [windMw, setWindMw] = useState(25);
  const [cityMw, setCityMw] = useState(55);
  const [industryMw, setIndustryMw] = useState(40);
  const [inactiveLine, setInactiveLine] = useState("");
  const input = useMemo(
    () => ({ thermalMw, windMw, cityMw, industryMw }),
    [thermalMw, windMw, cityMw, industryMw]
  );
  const baseline = useMemo(() => solveDcPowerFlow(input), [input]);
  const result = inactiveLine ? solveDcPowerFlow(input, inactiveLine) : baseline;
  const maxLoading = Math.max(...result.lineFlows.map((line) => line.loading));
  const lineById = new Map(result.lineFlows.map((line) => [line.id, line]));

  return (
    <div className="border-border-faint bg-bg-near space-y-5 rounded-2xl border p-4 sm:p-6">
      <label className="text-fg-secondary block max-w-sm text-sm">
        <span className="mb-1 block">线路状态</span>
        <select
          value={inactiveLine}
          onChange={(event) => setInactiveLine(event.currentTarget.value)}
          className="border-border-subtle bg-bg-elevated text-fg-primary min-h-11 w-full rounded-lg border px-2 font-medium"
        >
          <option value="">全部运行</option>
          {TEACHING_LINES.map((line) => (
            <option key={line.id} value={line.id}>
              {lineName(line)}停用
            </option>
          ))}
        </select>
      </label>
      <GridDiagram result={result} selected={inactiveLine} />
      <div className="grid gap-4 sm:grid-cols-2">
        <LabSlider
          label="火电出力"
          value={thermalMw}
          min={10}
          max={120}
          step={1}
          onChange={setThermalMw}
          display={`${thermalMw} MW`}
          hint="火电节点的注入功率"
          accent="#c3813c"
        />
        <LabSlider
          label="风电出力"
          value={windMw}
          min={0}
          max={90}
          step={1}
          onChange={setWindMw}
          display={`${windMw} MW`}
          hint="风电节点的注入功率"
          accent="#5b9da0"
        />
        <LabSlider
          label="城市负荷"
          value={cityMw}
          min={10}
          max={100}
          step={1}
          onChange={setCityMw}
          display={`${cityMw} MW`}
          hint="城市节点的用电功率"
          accent="#4f9cf0"
        />
        <LabSlider
          label="工业负荷"
          value={industryMw}
          min={10}
          max={90}
          step={1}
          onChange={setIndustryMw}
          display={`${industryMw} MW`}
          hint="工业节点的用电功率"
          accent="#8a78bd"
        />
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <LabMetric
          label="平衡节点出力"
          value={`${result.slackMw || 0} MW`}
          sub={
            result.slackMw > 0
              ? "补足差额"
              : result.slackMw < 0
                ? "吸收多余有功"
                : "其他节点的发电已满足负荷"
          }
        />
        <LabMetric
          label="最高线路负载率"
          value={loadingLabel(maxLoading)}
          sub={result.overloadCount ? "超过教学限额" : "在教学限额内"}
        />
        <LabMetric
          label="过载线路"
          value={`${result.overloadCount} 条`}
          sub={inactiveLine ? `全部运行时 ${baseline.overloadCount} 条` : "全部运行"}
        />
      </div>

      <table className="border-border-faint text-fg-secondary w-full table-fixed border text-left text-xs sm:text-sm">
        <caption className="text-fg-primary mb-2 text-left text-sm font-medium">
          {inactiveLine ? "相同出力和负荷下的线路对照" : "各线路的有功潮流"}
        </caption>
        <thead className="bg-bg-elevated text-fg-primary">
          <tr>
            <th scope="col" className="p-2">
              线路
            </th>
            {inactiveLine && (
              <th scope="col" className="p-2">
                全部运行
              </th>
            )}
            <th scope="col" className="p-2">
              当前方式
            </th>
          </tr>
        </thead>
        <tbody>
          {baseline.lineFlows.map((original) => {
            const flow = lineById.get(original.id);
            return (
              <tr key={original.id} className="border-border-faint border-t align-top">
                <th scope="row" className="text-fg-primary p-2 font-medium">
                  {lineName(original)}
                </th>
                {inactiveLine && (
                  <td className="p-2">
                    {flowLabel(original)}
                    <span className="mt-0.5 block">{loadingLabel(original.loading)}</span>
                  </td>
                )}
                {flow ? (
                  <td className="p-2">
                    {flowLabel(flow)}
                    <span className="mt-0.5 block">
                      {loadingLabel(flow.loading)}
                      {flow.overloaded ? " · 过载" : ""}
                    </span>
                  </td>
                ) : (
                  <td className="p-2">停用</td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
