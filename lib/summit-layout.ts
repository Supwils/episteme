/** 布局文件的节点步长：x, y, z, level, domainIndex, degree。坐标已乘 scale。 */
export const SUMMIT_NODE_STRIDE = 6;

export const SUMMIT_LAYOUT_VERSION = 1;
/** 版本 1 高度场的边长及覆盖的归一化半宽。 */
export const SUMMIT_GRID = 48;
export const SUMMIT_SPAN = 1.12;

export type SummitBeaconRecord = {
  id: string;
  title: string;
  x: number;
  y: number;
  z: number;
};

export type SummitLayoutFile = {
  v: number;
  revision?: string;
  scale: number;
  grid: number;
  span: number;
  height: number[];
  nodes: number[];
  beacons: SummitBeaconRecord[];
};

function isSummitBeacon(value: unknown): boolean {
  if (!value || typeof value !== "object") return false;
  const { id, title, x, y, z } = value as Partial<SummitBeaconRecord>;
  return typeof id === "string" && typeof title === "string" && [x, y, z].every(Number.isFinite);
}

export function parseSummitLayout(value: unknown): SummitLayoutFile | null {
  if (!value || typeof value !== "object") return null;
  const record = value as SummitLayoutFile;
  if (record.v !== SUMMIT_LAYOUT_VERSION) return null;
  if (
    !Array.isArray(record.nodes) ||
    record.nodes.length === 0 ||
    record.nodes.length % SUMMIT_NODE_STRIDE !== 0 ||
    !record.nodes.every(Number.isFinite)
  )
    return null;
  if (
    record.grid !== SUMMIT_GRID ||
    record.span !== SUMMIT_SPAN ||
    !Number.isFinite(record.scale) ||
    record.scale <= 0 ||
    !Array.isArray(record.height) ||
    record.height.length !== record.grid ** 2 ||
    !record.height.every(Number.isFinite)
  )
    return null;
  if (!Array.isArray(record.beacons) || !record.beacons.every(isSummitBeacon)) return null;
  return record;
}
