// @vitest-environment happy-dom
import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { GraphCanvasViewport } from "../GraphCanvasViewport";

afterEach(cleanup);

const noop = () => {};

function renderViewport(reducedMotion: boolean) {
  return render(
    <GraphCanvasViewport
      state={{
        activeDomains: new Set(),
        canvasRef: { current: null },
        containerRef: { current: null },
        filteredEdges: [],
        filteredNodes: [],
        hoveredNodeConnectedCount: 0,
        hoveredNodeId: null,
        isLoading: true,
        minimapNodes: [],
        nodeMap: new Map(),
        selectedNodeId: null,
        setShowMinimap: noop,
        showMinimap: false,
        tooltipNode: null,
        tooltipPos: { x: 0, y: 0 },
        viewport: { x: 0, y: 0, width: 1, height: 1 },
        worldBounds: { minX: 0, maxX: 1, minY: 0, maxY: 1 },
      }}
      interactions={{
        handleCanvasBlur: noop,
        handleCanvasFocus: noop,
        handleCanvasKeyDown: noop,
        handleFitToScreen: noop,
        handleMinimapNavigate: noop,
        handleSearchSelect: noop,
        handleZoomIn: noop,
        handleZoomOut: noop,
      }}
      layoutMode="force"
      knowledgeLevel={null}
      isMobile={false}
      reducedMotion={reducedMotion}
      spatialProjection={undefined}
      spatialSummary={null}
      spatialMinimap={null}
      spatialRotation={0}
      spatialLevel={null}
      setSpatialRotation={noop}
      handleSpatialLevelChange={noop}
      legend={null}
    />
  );
}

it("spins the layout loader only when motion is allowed", () => {
  const spinning = renderViewport(false);
  expect(spinning.container.querySelector(".animate-spin")).toBeTruthy();
  cleanup();

  const still = renderViewport(true);
  expect(still.getByText("正在计算力导向布局…")).toBeTruthy();
  expect(still.container.querySelector(".animate-spin")).toBeNull();
});
