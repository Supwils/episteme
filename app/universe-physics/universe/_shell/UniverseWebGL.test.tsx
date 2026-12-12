// @vitest-environment happy-dom
import { act, cleanup, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { UniverseWebGL } from "./UniverseWebGL";

let create: (state: { gl: { domElement: HTMLCanvasElement } }) => void;
vi.mock("@react-three/fiber", () => ({
  Canvas: ({ onCreated }: { onCreated: typeof create }) => {
    create = onCreated;
    return null;
  },
}));
vi.mock("@/subjects/physics/camera/CameraRig", () => ({ CameraRig: () => null }));
vi.mock("@/subjects/physics/scenes/ActiveScene", () => ({ ActiveScene: () => null }));
vi.mock("@/subjects/physics/components/hud/FloatingViewControl", () => ({
  FloatingViewControl: () => null,
}));
vi.mock("@/subjects/physics/components/hud/HudShell", () => ({ HudShell: () => null }));
vi.mock("@/subjects/physics/components/hud/KeyboardNav", () => ({ KeyboardNav: () => null }));
vi.mock("@/subjects/physics/components/hud/TierAriaLive", () => ({ TierAriaLive: () => null }));
vi.mock("@/subjects/physics/components/knowledge/HoverTooltip", () => ({
  HoverTooltip: () => null,
}));
vi.mock("@/subjects/physics/components/knowledge/KnowledgePanel", () => ({
  KnowledgePanel: () => null,
}));
afterEach(cleanup);

it("ignores context loss caused by retiring a renderer but handles the live canvas", () => {
  const lost = vi.fn();
  const old = document.createElement("canvas");
  const next = document.createElement("canvas");
  const view = render(<UniverseWebGL initialTier="T7" onContextLost={lost} />);
  act(() => create({ gl: { domElement: old } }));
  act(() => create({ gl: { domElement: next } }));
  old.dispatchEvent(new Event("webglcontextlost"));
  expect(lost).not.toHaveBeenCalled();
  next.dispatchEvent(new Event("webglcontextlost"));
  expect(lost).toHaveBeenCalledOnce();
  const last = document.createElement("canvas");
  act(() => create({ gl: { domElement: last } }));
  view.unmount();
  last.dispatchEvent(new Event("webglcontextlost"));
  expect(lost).toHaveBeenCalledOnce();
});
