// @vitest-environment happy-dom
import { renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useUniverseStore } from "@/subjects/physics/store/useUniverseStore";
import { registerCameraRig, type CameraRigApi } from "../cameraRegistry";
import { useTierTransition } from "../useTierTransition";

type TimelineVars = {
  onUpdate: (this: { progress: () => number }) => void;
  onComplete: () => void;
};

const timelines: Array<{
  vars: TimelineVars;
  duration: number | null;
  kill: ReturnType<typeof vi.fn>;
}> = [];
const reducedMotion = vi.hoisted(() => ({ value: false }));

vi.mock("gsap", () => ({
  default: {
    timeline: (vars: TimelineVars) => {
      const entry: (typeof timelines)[number] = { vars, duration: null, kill: vi.fn() };
      timelines.push(entry);
      return {
        kill: entry.kill,
        to: (_target: object, tween: { duration: number }) => {
          entry.duration = tween.duration;
        },
      };
    },
  },
}));

vi.mock("@/lib/a11y", () => ({ prefersReducedMotion: () => reducedMotion.value }));

function fakeRig(): CameraRigApi {
  return {
    flyTo: vi.fn(),
    jumpTo: vi.fn(),
    setUserControl: vi.fn(),
    dollyBy: vi.fn(),
    spinAroundTarget: vi.fn(),
    settleForTier: vi.fn(),
  };
}

async function startTransition(to: "T4" | "T7") {
  const { result } = renderHook(() => useTierTransition());
  result.current(to);
  await vi.waitFor(() => expect(timelines).toHaveLength(1));
  return timelines[0]!;
}

describe("useTierTransition", () => {
  let rig: CameraRigApi;
  let unregister: () => void;

  beforeEach(() => {
    timelines.length = 0;
    reducedMotion.value = false;
    useUniverseStore.setState(useUniverseStore.getInitialState(), true);
    rig = fakeRig();
    unregister = registerCameraRig(rig);
  });

  afterEach(() => unregister());

  it("marks the transition active before the animation module resolves", () => {
    const { result } = renderHook(() => useTierTransition());
    result.current("T1");

    expect(useUniverseStore.getState().transition).toMatchObject({
      active: true,
      from: "T0",
      to: "T1",
      progress: 0,
    });
    expect(timelines).toHaveLength(0);
  });

  it("moves the camera with a plain tuple target and settles on completion", async () => {
    useUniverseStore.getState().setTier("T3");
    const timeline = await startTransition("T4");

    expect(useUniverseStore.getState().transition.kind).toBe("zoom");
    expect(rig.flyTo).toHaveBeenCalledWith([0, 0, 0], 3, { duration: 1.2 });
    expect(timeline.duration).toBe(1.2);

    timeline.vars.onUpdate.call({ progress: () => 0.5 });
    expect(useUniverseStore.getState().transition.progress).toBe(0.5);

    timeline.vars.onComplete();
    expect(useUniverseStore.getState()).toMatchObject({
      currentTier: "T4",
      transition: { active: false },
    });
    expect(rig.settleForTier).toHaveBeenCalledWith("T4", 0.35);
  });

  it("skips camera motion and snaps to the final framing under reduced motion", async () => {
    reducedMotion.value = true;
    const timeline = await startTransition("T7");

    expect(timeline.duration).toBe(0.2);
    expect(rig.flyTo).not.toHaveBeenCalled();
    expect(rig.dollyBy).not.toHaveBeenCalled();
    expect(rig.spinAroundTarget).not.toHaveBeenCalled();

    timeline.vars.onComplete();
    expect(useUniverseStore.getState().currentTier).toBe("T7");
    expect(rig.settleForTier).toHaveBeenCalledWith("T7", 0);
  });

  it("ignores physics tiers and repeated requests during a transition", async () => {
    const { result } = renderHook(() => useTierTransition());
    result.current("P0");
    expect(useUniverseStore.getState().transition.active).toBe(false);

    result.current("T1");
    result.current("T3");
    await vi.waitFor(() => expect(timelines).toHaveLength(1));
    await Promise.resolve();

    expect(timelines).toHaveLength(1);
    expect(useUniverseStore.getState().transition.to).toBe("T1");
  });

  it("lands on the target tier when setting up the animation throws", async () => {
    useUniverseStore.getState().setTier("T3");
    vi.mocked(rig.flyTo).mockImplementation(() => {
      throw new Error("camera lost");
    });
    const { result } = renderHook(() => useTierTransition());
    result.current("T4");

    await vi.waitFor(() => expect(useUniverseStore.getState().transition.active).toBe(false));
    expect(useUniverseStore.getState().currentTier).toBe("T4");
    expect(rig.settleForTier).toHaveBeenCalledWith("T4", 0);
    expect(timelines).toHaveLength(0);
  });

  it("cancels an owned transition on unmount before the lazy module loads", async () => {
    const { result, unmount } = renderHook(() => useTierTransition());
    result.current("T7");
    unmount();
    await vi.dynamicImportSettled();

    expect(useUniverseStore.getState().transition.active).toBe(false);
    expect(timelines).toHaveLength(0);
  });

  it("kills an active timeline on unmount and ignores its late callbacks", async () => {
    const { result, unmount } = renderHook(() => useTierTransition());
    result.current("T7");
    await vi.waitFor(() => expect(timelines).toHaveLength(1));
    const timeline = timelines[0]!;
    unmount();

    expect(timeline.kill).toHaveBeenCalledOnce();
    expect(useUniverseStore.getState().transition.active).toBe(false);
    useUniverseStore.getState().startTransition("T0", "T1", "zoom");
    const next = useUniverseStore.getState().transition;
    timeline.vars.onUpdate.call({ progress: () => 0.5 });
    timeline.vars.onComplete();
    expect(useUniverseStore.getState().transition).toBe(next);
    expect(rig.settleForTier).not.toHaveBeenCalled();
  });
});
