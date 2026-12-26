import type { AtlasEra, ClickPulse } from "@/subjects/history/types/atlas";

export function drawMain(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  pan: { x: number; y: number },
  zoom: number,
  level: number,
  ATLAS_ERAS: readonly AtlasEra[],
  activeEra: AtlasEra | null,
  hoveredEra: string | null,
  hoveredTopic: string | null,
  sr: number,
  showHelp: boolean,
  clickPulse: ClickPulse | null
): void;
