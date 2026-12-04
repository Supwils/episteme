type Matrix<T> = readonly [T, T, T, T];
type Decimal = { coefficient: bigint; exponent: number };

export type MatrixDraft = Matrix<string>;
export type NumericMatrix = Matrix<number>;
export type ExactMatrix = Matrix<Decimal>;

export const IDENTITY_MATRIX: MatrixDraft = ["1", "0", "0", "1"];
export const SHEAR_MATRIX: MatrixDraft = ["1", "0.5", "0", "1"];

const ZERO: Decimal = { coefficient: 0n, exponent: 0 };
const MAX_COEFFICIENT = 1e70;

function parseDecimal(raw: string): Decimal | null {
  const value = raw.trim();
  const match = /^([+-]?)(\d*)(?:\.(\d*))?(?:e([+-]?\d+))?$/i.exec(value);
  if (!match || value.length > 64) return null;
  const [, sign, whole = "", fraction = "", power = "0"] = match;
  if (!whole && !fraction) return null;

  const approximate = Number(value);
  if (!Number.isFinite(approximate) || Math.abs(approximate) > MAX_COEFFICIENT) return null;
  const coefficient = BigInt((sign === "-" ? "-" : "") + whole + fraction);
  if (!coefficient) return ZERO;
  if (approximate === 0) return null;
  return { coefficient, exponent: Number(power) - fraction.length };
}

export function parseMatrix(draft: MatrixDraft): ExactMatrix | null {
  const [a, b, c, d] = draft.map(parseDecimal);
  return a && b && c && d ? [a, b, c, d] : null;
}

function add(a: Decimal, b: Decimal): Decimal {
  if (!a.coefficient) return b;
  if (!b.coefficient) return a;
  const exponent = Math.min(a.exponent, b.exponent);
  const coefficient =
    a.coefficient * 10n ** BigInt(a.exponent - exponent) +
    b.coefficient * 10n ** BigInt(b.exponent - exponent);
  return coefficient ? { coefficient, exponent } : ZERO;
}

function multiply(a: Decimal, b: Decimal): Decimal {
  return a.coefficient && b.coefficient
    ? { coefficient: a.coefficient * b.coefficient, exponent: a.exponent + b.exponent }
    : ZERO;
}

export function multiplyMatrices(
  [a, b, c, d]: ExactMatrix,
  [e, f, g, h]: ExactMatrix
): ExactMatrix {
  return [
    add(multiply(a, e), multiply(b, g)),
    add(multiply(a, f), multiply(b, h)),
    add(multiply(c, e), multiply(d, g)),
    add(multiply(c, f), multiply(d, h)),
  ];
}

function toNumber(value: Decimal): number {
  return Number(`${value.coefficient}e${value.exponent}`);
}

export function numericMatrix([a, b, c, d]: ExactMatrix): NumericMatrix {
  return [toNumber(a), toNumber(b), toNumber(c), toNumber(d)];
}

export function formatMatrixNumber(value: number): string {
  return String(Number(value.toPrecision(6)));
}

function formatDecimal({ coefficient, exponent }: Decimal): string {
  const value = toNumber({ coefficient, exponent });
  if (Math.abs(value) >= 2 ** -1022 || !coefficient) return formatMatrixNumber(value);

  // Read the exact digits directly when converting to a double would lose accuracy.
  const sign = coefficient < 0n ? "-" : "";
  const digits = (coefficient < 0n ? -coefficient : coefficient).toString();
  const [mantissa, shift] = Number(`${digits[0]}.${digits.slice(1, 16)}`)
    .toExponential(5)
    .split("e");
  return `${sign}${Number(mantissa)}e${exponent + digits.length - 1 + Number(shift)}`;
}

export function describeMatrix(matrix: ExactMatrix) {
  const [a, b, c, d] = matrix;
  const negative = multiply({ coefficient: -b.coefficient, exponent: b.exponent }, c);
  const determinant = add(multiply(a, d), negative);
  const direction = determinant.coefficient > 0n ? 1 : determinant.coefficient < 0n ? -1 : 0;
  const absolute =
    direction < 0 ? { ...determinant, coefficient: -determinant.coefficient } : determinant;

  return {
    determinant: formatDecimal(determinant),
    area: formatDecimal(absolute),
    rank: direction ? 2 : matrix.some((entry) => entry.coefficient !== 0n) ? 1 : 0,
    direction,
    basis1: [formatDecimal(a), formatDecimal(c)] as const,
    basis2: [formatDecimal(b), formatDecimal(d)] as const,
  };
}

export function rotationDraft(degrees: number): MatrixDraft {
  const angle = (degrees * Math.PI) / 180;
  const cleanZero = (value: number) => (Math.abs(value) < 1e-15 ? 0 : value);
  const cos = cleanZero(Math.cos(angle));
  const sin = cleanZero(Math.sin(angle));
  return [String(cos), String(-sin), String(sin), String(cos)];
}
