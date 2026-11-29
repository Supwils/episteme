export type ControlPosition = { x: number; y: number };

const EDGE = 8;
const PUCK_SIZE = 48;
const PANEL_WIDTH = 232;

export function fitViewControl(position: ControlPosition, width: number, height: number) {
  const x = Math.max(EDGE, Math.min(position.x, width - PUCK_SIZE - EDGE));
  const y = Math.max(EDGE, Math.min(position.y, height - PUCK_SIZE - EDGE));
  const panelWidth = Math.min(PANEL_WIDTH, width - 2 * EDGE);
  const panelX = Math.max(
    EDGE,
    Math.min(x + (PUCK_SIZE - panelWidth) / 2, width - panelWidth - EDGE)
  );
  const above = y - EDGE;
  const below = height - y - PUCK_SIZE - EDGE;
  return {
    position: { x, y },
    panelStyle: {
      left: panelX - x,
      width: panelWidth,
      maxHeight: Math.max(above, below),
      ...(above > below ? { bottom: PUCK_SIZE } : { top: PUCK_SIZE }),
    },
  };
}

/** Stored puck coordinates. NaN and Infinity are numbers, but they cannot be laid out. */
export function parseControlPosition(
  raw: string | null,
  fallback: ControlPosition
): ControlPosition {
  if (!raw) return fallback;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return fallback;
    const x = (parsed as { x?: unknown }).x;
    const y = (parsed as { y?: unknown }).y;
    if (
      typeof x === "number" &&
      typeof y === "number" &&
      Number.isFinite(x) &&
      Number.isFinite(y)
    ) {
      return { x, y };
    }
  } catch {
    // Corrupt storage falls back to the default corner.
  }
  return fallback;
}
