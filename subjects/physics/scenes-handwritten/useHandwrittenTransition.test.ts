// @vitest-environment happy-dom
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { useUniverseStore } from "../store/useUniverseStore";
import { useSyncTier } from "../hooks/useSyncTier";
import { useHandwrittenTransition } from "./useHandwrittenTransition";

const { push, motion } = vi.hoisted(() => ({ push: vi.fn(), motion: { reduced: false } }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));
vi.mock("@/lib/a11y", () => ({ prefersReducedMotion: () => motion.reduced }));

afterEach(() => {
  cleanup();
  useUniverseStore.setState(useUniverseStore.getInitialState(), true);
  vi.unstubAllGlobals();
  push.mockClear();
  motion.reduced = false;
});

it("allows the next route to sync after the transition owner unmounts", () => {
  vi.stubGlobal("requestAnimationFrame", () => 42);
  const cancel = vi.fn();
  vi.stubGlobal("cancelAnimationFrame", cancel);
  const owner = renderHook(useHandwrittenTransition);
  const idleControl = renderHook(useHandwrittenTransition);
  act(() => owner.result.current("T1"));
  idleControl.unmount();
  expect(useUniverseStore.getState().transition.active).toBe(true);
  owner.unmount();
  expect(cancel).toHaveBeenCalledWith(42);
  renderHook(() => useSyncTier("T3"));
  expect(useUniverseStore.getState().currentTier).toBe("T3");
});

it("navigates without scheduling a crossfade when reduced motion is enabled", () => {
  motion.reduced = true;
  const frame = vi.fn(() => 42);
  vi.stubGlobal("requestAnimationFrame", frame);
  const { result } = renderHook(useHandwrittenTransition);
  act(() => result.current("T1"));
  expect(push).toHaveBeenCalledWith("/universe-physics/universe/handwritten/cosmic-web");
  expect(frame).not.toHaveBeenCalled();
  expect(useUniverseStore.getState().transition.active).toBe(false);
});

it("does not finish or cancel a replacement transition owned by another control", () => {
  let frame!: FrameRequestCallback;
  vi.stubGlobal("requestAnimationFrame", (next: FrameRequestCallback) => {
    frame = next;
    return 42;
  });
  const owner = renderHook(useHandwrittenTransition);
  act(() => owner.result.current("T1"));
  const store = useUniverseStore.getState();
  act(() => {
    store.setTier("T3");
    store.startTransition("T3", "T4", "zoom");
  });
  act(() => frame(performance.now() + 1600));
  owner.unmount();
  expect(useUniverseStore.getState().transition).toMatchObject({
    active: true,
    from: "T3",
    to: "T4",
  });
});
