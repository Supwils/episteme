import { COLORS, fixed, traceCoordinate } from "./plotter-utils";

type TracePoint = { x: number; y: number; mathX: number; mathY: number };

interface PlotterStatusBarProps {
  presetLabel: string;
  digits: number;
  showDerivative: boolean;
  showIntegral: boolean;
  tracePoint: TracePoint | null;
  derivativeTraceY: number | null;
}

export function PlotterStatusBar({
  presetLabel,
  digits,
  showDerivative,
  showIntegral,
  tracePoint,
  derivativeTraceY,
}: PlotterStatusBarProps) {
  return (
    <div className="border-border-faint flex flex-wrap items-center gap-4 border-t px-4 py-2.5">
      <div className="flex items-center gap-2">
        <span className="h-0.5 w-4" style={{ backgroundColor: COLORS.fn }} />
        <span className="text-fg-muted font-mono text-[11px]">f(x) = {presetLabel}</span>
      </div>
      {showDerivative && (
        <div className="flex items-center gap-2">
          <span
            className="h-0.5 w-4 border-b border-dashed"
            style={{ borderColor: COLORS.derivative }}
          />
          <span className="font-mono text-[11px]" style={{ color: COLORS.derivative }}>
            f&apos;(x)
          </span>
        </div>
      )}
      {showIntegral && (
        <div className="flex items-center gap-2">
          <span
            className="inline-block h-3 w-4 rounded-sm"
            style={{ backgroundColor: COLORS.integral, opacity: 0.3 }}
          />
          <span className="font-mono text-[11px]" style={{ color: COLORS.integral }}>
            ∫f(x)dx
          </span>
        </div>
      )}
      <div className="flex-1" />
      {tracePoint && (
        <div className="flex items-center gap-3">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: COLORS.trace }}
          />
          <span className="font-mono text-[11px] text-[#f59e0b]">
            ({traceCoordinate(tracePoint.mathX, digits)},{" "}
            {traceCoordinate(tracePoint.mathY, digits, tracePoint.mathX)})
          </span>
          {showDerivative && derivativeTraceY !== null && (
            <>
              <span className="text-fg-disabled">|</span>
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{ backgroundColor: COLORS.derivative }}
              />
              <span className="font-mono text-[11px] text-[#ef4444]">
                f&apos;({traceCoordinate(tracePoint.mathX, digits)}) = {fixed(derivativeTraceY, 3)}
              </span>
            </>
          )}
        </div>
      )}
    </div>
  );
}
