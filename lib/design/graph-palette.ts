import type { RenderConfig } from "@/lib/graph-engine";
import { PALETTE, type ThemeName } from "@/lib/design/palette";

type GraphPalette = Pick<
  RenderConfig,
  | "backgroundColor"
  | "edgeColor"
  | "highlightColor"
  | "labelColor"
  | "labelHalo"
  | "nodeRing"
  | "tokens"
>;

/** Canvas colours per theme: ink on paper by day, chalk lines on night ink by night. */
export const GRAPH_PALETTE: Record<ThemeName, GraphPalette> = {
  light: {
    backgroundColor: PALETTE.light.surface.base,
    edgeColor: "rgba(30, 38, 56, 0.07)",
    highlightColor: PALETTE.light.brass.mark,
    labelColor: PALETTE.light.fg.primary,
    labelHalo: "rgba(250, 246, 239, 0.92)",
    nodeRing: PALETTE.light.surface.base,
    tokens: {
      "@plain": "rgba(30, 38, 56, 0.07)",
      "@domain-link": "rgba(30, 38, 56, 0.13)",
      "@reference": "rgba(121, 87, 25, 0.12)",
      "@bridge": "rgba(121, 87, 25, 0.16)",
      "@bridge-label": PALETTE.light.brass.ink,
      "@guide": "rgba(30, 38, 56, 0.3)",
      "@guide-label": PALETTE.light.fg.muted,
    },
  },
  dark: {
    backgroundColor: PALETTE.dark.surface.deep,
    edgeColor: "rgba(232, 223, 201, 0.06)",
    highlightColor: PALETTE.dark.brass.mark,
    labelColor: PALETTE.dark.fg.primary,
    labelHalo: "rgba(10, 15, 24, 0.9)",
    nodeRing: PALETTE.dark.surface.deep,
    tokens: {
      "@plain": "rgba(232, 223, 201, 0.06)",
      "@domain-link": "rgba(232, 223, 201, 0.12)",
      "@reference": "rgba(195, 154, 69, 0.12)",
      "@bridge": "rgba(195, 154, 69, 0.17)",
      "@bridge-label": PALETTE.dark.brass.ink,
      "@guide": "rgba(232, 223, 201, 0.2)",
      "@guide-label": PALETTE.dark.fg.muted,
    },
  },
};

export const GRAPH_LABEL_FONT = '"Songti SC", "Noto Serif SC", "Source Han Serif SC", serif';
