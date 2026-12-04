"use client";

import { useState, type MouseEvent } from "react";
import { SVG_LAB_BUTTON_CLASS } from "@/components/domain/SvgLabFocusRing";
import {
  distanceToRouteSquared,
  EXCHANGE_PATHS,
  type ExchangePath,
} from "@/lib/arts/exchange-routes";

function routeAtClick(event: MouseEvent<SVGGElement>, clickedRoute: ExchangePath) {
  if (event.detail === 0) return clickedRoute;
  const transform = event.currentTarget.ownerSVGElement?.getScreenCTM();
  if (!transform) return clickedRoute;

  const { a, b, c, d, e, f } = transform.inverse();
  const point = {
    x: a * event.clientX + c * event.clientY + e,
    y: b * event.clientX + d * event.clientY + f,
  };
  let closest = clickedRoute;
  let distance = distanceToRouteSquared(point, closest);
  for (const route of EXCHANGE_PATHS) {
    const routeDistance = distanceToRouteSquared(point, route);
    if (routeDistance < distance) {
      closest = route;
      distance = routeDistance;
    }
  }
  return closest;
}

export function ArtExchangeMap() {
  const [active, setActive] = useState(EXCHANGE_PATHS[0]!);

  return (
    <div className="border-border-faint bg-bg-near rounded-2xl border p-4 sm:p-6">
      <svg
        viewBox="0 0 240 110"
        className="bg-bg-elevated mb-4 h-auto w-full rounded-xl"
        role="group"
        aria-label="全球艺术交流示意地图"
      >
        <image href="/arts/exchange-world-land.svg" width="240" height="110" opacity="0.36" />
        <path
          d="M 12 61 H 228"
          stroke="var(--color-border-faint)"
          strokeDasharray="2 3"
          pointerEvents="none"
        />
        {EXCHANGE_PATHS.map((route) => (
          <g
            key={route.id}
            role="button"
            tabIndex={0}
            aria-pressed={route.id === active.id}
            aria-label={`${route.name}路径`}
            className={SVG_LAB_BUTTON_CLASS}
            onClick={(event) => setActive(routeAtClick(event, route))}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setActive(route);
              }
            }}
          >
            <path
              d={route.path}
              fill="none"
              stroke="transparent"
              strokeWidth="14"
              strokeLinecap="round"
            />
            <path
              d={route.path}
              fill="none"
              stroke="var(--color-fg-secondary)"
              strokeWidth="7"
              className="pointer-events-none opacity-0 group-focus-visible:opacity-45"
            />
            <path
              d={route.path}
              fill="none"
              stroke="var(--color-fg-muted)"
              strokeWidth="1.05"
              strokeDasharray={route.comparison ? "2.2 1.7" : undefined}
              strokeLinecap="round"
              pointerEvents="none"
            />
          </g>
        ))}
        <g pointerEvents="none" aria-hidden="true">
          <path
            d={active.path}
            fill="none"
            stroke="var(--color-fg-primary)"
            strokeWidth="1.75"
            strokeDasharray={active.comparison ? "2.6 1.6" : undefined}
            strokeLinecap="round"
          />
          <circle
            cx={active.fromPoint.x}
            cy={active.fromPoint.y}
            r="2.4"
            fill="var(--color-bg-near)"
            stroke="var(--color-fg-primary)"
            strokeWidth="1.15"
          />
          <circle
            cx={active.toPoint.x}
            cy={active.toPoint.y}
            r="2.1"
            fill="var(--color-fg-primary)"
          />
          <g
            fill="var(--color-fg-primary)"
            stroke="var(--color-bg-elevated)"
            strokeWidth="1.55"
            paintOrder="stroke"
            strokeLinejoin="round"
            fontSize="6.8"
            fontWeight="650"
          >
            <text x={active.fromPoint.x} y={active.fromPoint.y - 5} textAnchor="end">
              {active.from.label}
            </text>
            <text x={active.toPoint.x} y={active.toPoint.y + 10} textAnchor="middle">
              {active.to.label}
            </text>
          </g>
        </g>
      </svg>
      <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="选择交流案例">
        {EXCHANGE_PATHS.map((route) => (
          <button
            key={route.id}
            type="button"
            aria-pressed={route.id === active.id}
            onClick={() => setActive(route)}
            className={`min-h-10 rounded-full border px-3 py-1.5 text-[13px] ${
              route.id === active.id
                ? "border-fg-secondary text-fg-primary bg-bg-elevated"
                : "border-border-faint text-fg-muted"
            }`}
          >
            {route.name}
          </button>
        ))}
      </div>
      <div className="border-border-faint border-t pt-4" aria-live="polite">
        <p className="text-fg-primary mb-2 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm font-semibold">
          <span>
            {active.from.label} {active.comparison ? "↔" : "→"} {active.to.label}
          </span>
          <span className="text-fg-muted text-xs font-normal">{active.era}</span>
        </p>
        <p className="text-fg-secondary text-[14.5px] leading-relaxed">{active.what}</p>
        <a
          className="text-fg-primary mt-3 inline-block text-sm underline underline-offset-4"
          href={active.source.href}
          target="_blank"
          rel="noreferrer"
        >
          {active.source.label}
          <span className="sr-only">（在新窗口打开）</span>
        </a>
      </div>
      <p className="text-fg-muted mt-4 text-xs leading-relaxed">
        曲线连接文献中的地点。虚线表示纹样对照。底图数据来自 Natural Earth。
      </p>
    </div>
  );
}
