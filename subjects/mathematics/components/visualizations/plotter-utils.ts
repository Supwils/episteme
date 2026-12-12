export type PresetFunction = {
  id: string;
  label: string;
  labelEn: string;
  fn: (x: number) => number;
  derivative: (x: number) => number;
  derivativeBreak?: number;
  discontinuity?: number;
  integral: (x: number) => number;
  domain: [number, number];
};

export const PRESETS: PresetFunction[] = [
  {
    id: "sin",
    label: "sin(x)",
    labelEn: "正弦函数",
    fn: Math.sin,
    derivative: Math.cos,
    integral: (x) => -Math.cos(x),
    domain: [-2 * Math.PI, 2 * Math.PI],
  },
  {
    id: "x2",
    label: "x²",
    labelEn: "抛物线",
    fn: (x) => x * x,
    derivative: (x) => 2 * x,
    integral: (x) => (x * x * x) / 3,
    domain: [-4, 4],
  },
  {
    id: "exp",
    label: "eˣ",
    labelEn: "指数函数",
    fn: Math.exp,
    derivative: Math.exp,
    integral: Math.exp,
    domain: [-4, 4],
  },
  {
    id: "ln",
    label: "ln(x)",
    labelEn: "对数函数",
    fn: Math.log,
    derivative: (x) => (x > 0 ? 1 / x : NaN),
    integral: (x) => x * Math.log(x) - x,
    domain: [0.1, 8],
  },
  {
    id: "inv",
    label: "1/x",
    labelEn: "反比例",
    fn: (x) => 1 / x,
    discontinuity: 0,
    derivative: (x) => -1 / (x * x),
    integral: (x) => Math.log(Math.abs(x)),
    domain: [-6, 6],
  },
  {
    id: "abs",
    label: "|x|",
    labelEn: "绝对值",
    fn: Math.abs,
    derivative: (x) => (x === 0 ? NaN : Math.sign(x)),
    derivativeBreak: 0,
    integral: (x) => (x * Math.abs(x)) / 2,
    domain: [-6, 6],
  },
];

export const SVG_WIDTH = 800;
export const SVG_HEIGHT = 500;
export const PADDING = 40;

export const COLORS = {
  fn: "#3b82f6",
  derivative: "#ef4444",
  integral: "#22c55e",
  grid: "rgba(99, 102, 241, 0.08)",
  gridMajor: "rgba(99, 102, 241, 0.15)",
  axis: "rgba(99, 102, 241, 0.4)",
  trace: "#f59e0b",
  bg: "var(--color-bg-near)",
};

export function niceStep(range: number): number {
  const raw = range / 8;
  const magnitude = Math.pow(10, Math.floor(Math.log10(raw)));
  const normalized = raw / magnitude;
  if (normalized <= 1) return magnitude;
  if (normalized <= 2) return 2 * magnitude;
  if (normalized <= 5) return 5 * magnitude;
  return 10 * magnitude;
}

export function formatNumber(n: number): string {
  if (Math.abs(n) < 1e-10) return "0";
  if (Math.abs(n - Math.round(n)) < 1e-10) return Math.round(n).toString();
  const s = n.toFixed(2);
  return s.replace(/\.?0+$/, "");
}

// One arrow-key press moves the trace a tenth of a grid step, snapped so readings land on round x.
export function stepTrace(
  from: number,
  direction: -1 | 1,
  gridStep: number,
  viewXMin: number,
  viewXMax: number
): number {
  const increment = gridStep / 10;
  const next = Math.round(from / increment + direction) * increment;
  return Math.min(viewXMax, Math.max(viewXMin, next));
}

export function traceDigits(gridStep: number): number {
  return Math.max(2, Math.ceil(-Math.log10(gridStep / 10)));
}

export function fixed(value: number, digits: number): string {
  const text = value.toFixed(digits);
  // toFixed keeps the sign of a value that rounds to zero.
  return Number(text) === 0 ? text.replace("-", "") : text;
}

export function traceCoordinate(value: number, digits: number, x = value): string {
  const rounded = fixed(value, digits);
  if (value !== 0 && Number(rounded) === 0 && (digits > 2 || Number(fixed(x, digits)) !== 0)) {
    return String(Number(value.toPrecision(4)));
  }
  return rounded;
}

export function describeTrace(
  preset: PresetFunction,
  x: number,
  digits: number,
  withDerivative: boolean
): string {
  const y = preset.fn(x);
  const parts = [
    `x = ${traceCoordinate(x, digits)}`,
    Number.isFinite(y) ? `f(x) = ${traceCoordinate(y, digits, x)}` : "f(x) 在这一点没有定义",
  ];
  if (withDerivative) {
    const slope = preset.derivative(x);
    parts.push(Number.isFinite(slope) ? `f′(x) = ${fixed(slope, 3)}` : "f′(x) 在这一点没有定义");
  }
  return parts.join("，");
}

type Point = { x: number; y: number };

function mapCoordX(x: number, viewXMin: number, viewXMax: number): number {
  return PADDING + ((x - viewXMin) / (viewXMax - viewXMin)) * (SVG_WIDTH - 2 * PADDING);
}

function mapCoordY(y: number, viewYMin: number, viewYMax: number): number {
  return (
    SVG_HEIGHT - PADDING - ((y - viewYMin) / (viewYMax - viewYMin)) * (SVG_HEIGHT - 2 * PADDING)
  );
}

function pointsToPath(
  points: Point[],
  viewXMin: number,
  viewXMax: number,
  viewYMin: number,
  viewYMax: number
): string {
  return points
    .map(
      (p, i) =>
        `${i === 0 ? "M" : "L"}${mapCoordX(p.x, viewXMin, viewXMax).toFixed(2)},${mapCoordY(p.y, viewYMin, viewYMax).toFixed(2)}`
    )
    .join(" ");
}

function sampleSegments(
  fn: (x: number) => number,
  xMin: number,
  xMax: number,
  steps: number,
  breakAt?: number
): Point[][] {
  const segments: Point[][] = [];
  let currentSegment: Point[] = [];

  const dx = (xMax - xMin) / steps;
  for (let i = 0; i <= steps; i++) {
    const x = xMin + i * dx;
    let y: number;
    try {
      y = fn(x);
    } catch {
      y = NaN;
    }

    const previous = currentSegment.at(-1);
    const crossesBreak = breakAt !== undefined && previous && previous.x < breakAt && x >= breakAt;
    const drawable = Number.isFinite(y) && Math.abs(y) <= 1e6;
    if (!drawable || crossesBreak) {
      if (currentSegment.length > 1) {
        segments.push(currentSegment);
      }
      currentSegment = [];
    }
    if (drawable) currentSegment.push({ x, y });
  }

  if (currentSegment.length > 1) {
    segments.push(currentSegment);
  }

  return segments;
}

export function buildPath(
  fn: (x: number) => number,
  xMin: number,
  xMax: number,
  viewXMin: number,
  viewXMax: number,
  viewYMin: number,
  viewYMax: number,
  steps = 400,
  breakAt?: number
): string {
  return sampleSegments(fn, xMin, xMax, steps, breakAt)
    .map((points) => pointsToPath(points, viewXMin, viewXMax, viewYMin, viewYMax))
    .join(" ");
}

export function buildIntegralPath(
  fn: (x: number) => number,
  a: number,
  b: number,
  viewXMin: number,
  viewXMax: number,
  viewYMin: number,
  viewYMax: number,
  breakAt?: number
): string {
  const zeroY = mapCoordY(0, viewYMin, viewYMax).toFixed(2);
  return sampleSegments(fn, a, b, 200, breakAt)
    .map((points) => {
      const top = pointsToPath(points, viewXMin, viewXMax, viewYMin, viewYMax);
      const firstX = mapCoordX(points[0]!.x, viewXMin, viewXMax).toFixed(2);
      const lastX = mapCoordX(points.at(-1)!.x, viewXMin, viewXMax).toFixed(2);
      return `${top} L${lastX},${zeroY} L${firstX},${zeroY} Z`;
    })
    .join(" ");
}
