// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, it, expect, vi } from "vitest";
import { GraphDetailPanel } from "../GraphDetailPanel";

afterEach(cleanup);

function openPanel() {
  const close = vi.fn();
  render(
    <GraphDetailPanel
      isMobile
      node={{
        id: "physics:gravity",
        label: "引力",
        domain: "physics",
        type: "concept",
        slug: "gravity",
        tags: [],
        description: "重力",
      }}
      onClose={close}
      onNodeClick={vi.fn()}
      onTraceStepClick={vi.fn()}
      connectedNodes={[]}
      connectedEdges={[]}
      prerequisitePathNodes={[]}
      sceneNodeIds={new Set()}
    />
  );
  const panel = screen.getByRole("dialog");
  return { panel, close };
}

it("keeps the graph details open when Escape belongs to native search", () => {
  const { close } = openPanel();
  const search = document.createElement("dialog");
  search.open = true;
  document.body.append(search);
  fireEvent.keyDown(search, { key: "Escape" });
  search.remove();
  expect(close).not.toHaveBeenCalled();
});

it("reserves swipe-to-close for the grab handle so the article can scroll", () => {
  const { panel, close } = openPanel();
  const swipe = (target: Element) => {
    fireEvent.touchStart(target, { touches: [{ clientY: 180 }] });
    fireEvent.touchMove(target, { touches: [{ clientY: 335 }] });
    fireEvent.touchEnd(target, { changedTouches: [{ clientY: 335 }] });
  };
  swipe(panel.querySelector(".overflow-y-auto")!);
  expect(close).not.toHaveBeenCalled();
  swipe(panel.querySelector("[aria-hidden].justify-center")!);
  expect(close).toHaveBeenCalledOnce();
});
