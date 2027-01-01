// @vitest-environment happy-dom
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  window.localStorage.clear();
  vi.resetModules();
});

beforeEach(() => {
  window.localStorage.clear();
  vi.resetModules();
});

describe("useLearningPlanProgress", () => {
  it("treats JSON null and arrays in storage as an empty map", async () => {
    window.localStorage.setItem("uk-learning-plan-progress", "null");
    const { useLearningPlanProgress } = await import("../learning-plan-progress");
    const { result } = renderHook(() => useLearningPlanProgress("plan-1"));
    expect(result.current).toEqual([]);
  });

  it("ignores a stored list that is not a progress object", async () => {
    window.localStorage.setItem("uk-learning-plan-progress", JSON.stringify(["plan-1"]));
    const { useLearningPlanProgress } = await import("../learning-plan-progress");
    const { result } = renderHook(() => useLearningPlanProgress("plan-1"));
    expect(result.current).toEqual([]);
  });

  it("drops a plan whose stored steps are not a list of strings", async () => {
    window.localStorage.setItem(
      "uk-learning-plan-progress",
      JSON.stringify({ "plan-1": 1, "plan-2": ["node-a", "node-b"] })
    );
    const { useLearningPlanProgress, setLearningPlanStepCompleted } =
      await import("../learning-plan-progress");
    const broken = renderHook(() => useLearningPlanProgress("plan-1"));
    expect(broken.result.current).toEqual([]);
    expect(() => act(() => setLearningPlanStepCompleted("plan-1", "node-a", true))).not.toThrow();
    const kept = renderHook(() => useLearningPlanProgress("plan-2"));
    expect(kept.result.current).toEqual(["node-a", "node-b"]);
  });

  it("preserves progress written by another tab before the storage event arrives", async () => {
    const { useLearningPlanProgress, setLearningPlanStepCompleted, resetLearningPlanProgress } =
      await import("../learning-plan-progress");
    const progress = renderHook(() => useLearningPlanProgress("universe-matter:L1:45"));
    const key = "uk-learning-plan-progress";
    window.localStorage.setItem(key, JSON.stringify({ "universe-matter:L1:45": ["scale"] }));

    act(() => setLearningPlanStepCompleted("people-institutions:L1:45", "rules", true));
    expect(JSON.parse(window.localStorage.getItem(key)!)).toEqual({
      "universe-matter:L1:45": ["scale"],
      "people-institutions:L1:45": ["rules"],
    });
    expect(progress.result.current).toEqual(["scale"]);

    window.localStorage.setItem(
      key,
      JSON.stringify({ "universe-matter:L1:45": ["scale", "matter"] })
    );
    act(() => resetLearningPlanProgress("people-institutions:L1:45"));
    expect(JSON.parse(window.localStorage.getItem(key)!)).toEqual({
      "universe-matter:L1:45": ["scale", "matter"],
    });
  });

  it("updates mounted routes when another tab writes or clears progress", async () => {
    const { useLearningPlanProgress } = await import("../learning-plan-progress");
    const { result } = renderHook(() => useLearningPlanProgress("plan-1"));
    const key = "uk-learning-plan-progress";
    window.localStorage.setItem(key, JSON.stringify({ "plan-1": ["step"] }));
    act(() =>
      window.dispatchEvent(new StorageEvent("storage", { key, storageArea: localStorage }))
    );
    expect(result.current).toEqual(["step"]);

    window.localStorage.clear();
    act(() => window.dispatchEvent(new StorageEvent("storage", { storageArea: localStorage })));
    expect(result.current).toEqual([]);
  });

  it("keeps steps in memory when writes are denied but reads still work", async () => {
    const { useLearningPlanProgress, setLearningPlanStepCompleted } =
      await import("../learning-plan-progress");
    const { result } = renderHook(() => useLearningPlanProgress("plan-1"));
    const spy = vi.spyOn(window.localStorage, "setItem").mockImplementation(() => {
      throw new Error("Storage quota exceeded");
    });
    act(() => setLearningPlanStepCompleted("plan-1", "first", true));
    act(() => setLearningPlanStepCompleted("plan-1", "second", true));
    expect(result.current).toEqual(["first", "second"]);

    spy.mockRestore();
    window.localStorage.setItem(
      "uk-learning-plan-progress",
      JSON.stringify({ "plan-2": ["other"] })
    );
    act(() => setLearningPlanStepCompleted("plan-1", "third", true));
    expect(JSON.parse(window.localStorage.getItem("uk-learning-plan-progress")!)).toEqual({
      "plan-1": ["first", "second", "third"],
      "plan-2": ["other"],
    });
  });

  it("does not replace another tab's progress when the latest copy cannot be read", async () => {
    const { useLearningPlanProgress, setLearningPlanStepCompleted } =
      await import("../learning-plan-progress");
    const { result } = renderHook(() => useLearningPlanProgress("plan-1"));
    const key = "uk-learning-plan-progress";
    const persisted = JSON.stringify({ "plan-1": ["remote"], "plan-2": ["other"] });
    window.localStorage.setItem(key, persisted);
    const read = vi.spyOn(window.localStorage, "getItem").mockImplementation(() => {
      throw new Error("Storage read unavailable");
    });
    act(() => setLearningPlanStepCompleted("plan-1", "first", true));
    expect(result.current).toEqual(["first"]);
    read.mockRestore();
    expect(window.localStorage.getItem(key)).toBe(persisted);

    act(() => setLearningPlanStepCompleted("plan-1", "second", true));
    expect(JSON.parse(window.localStorage.getItem(key)!)).toEqual({
      "plan-1": ["remote", "first", "second"],
      "plan-2": ["other"],
    });
  });

  it("reapplies a deferred plan reset before putting back newly completed steps", async () => {
    const { useLearningPlanProgress, setLearningPlanStepCompleted, resetLearningPlanProgress } =
      await import("../learning-plan-progress");
    const key = "uk-learning-plan-progress";
    window.localStorage.setItem(key, JSON.stringify({ "plan-1": ["old"] }));
    const { result } = renderHook(() => useLearningPlanProgress("plan-1"));
    const write = vi.spyOn(window.localStorage, "setItem").mockImplementation(() => {
      throw new Error("Storage write unavailable");
    });
    act(() => resetLearningPlanProgress("plan-1"));
    act(() => setLearningPlanStepCompleted("plan-1", "new", true));
    expect(result.current).toEqual(["new"]);

    write.mockRestore();
    window.localStorage.setItem(key, JSON.stringify({ "plan-1": ["old"], "plan-2": ["other"] }));
    act(() => setLearningPlanStepCompleted("plan-1", "later", true));
    expect(JSON.parse(window.localStorage.getItem(key)!)).toEqual({
      "plan-1": ["new", "later"],
      "plan-2": ["other"],
    });
  });
});

describe("learning plan selection storage", () => {
  it("returns a stored plan only when goal, level, and minutes are usable", async () => {
    const { loadLearningPlanSelection } = await import("../learning-plan-progress");
    window.localStorage.setItem(
      "uk-learning-plan-selection",
      JSON.stringify({ goalId: "universe-matter", startLevel: 1, minutes: 45 })
    );
    expect(loadLearningPlanSelection()).toEqual({
      goalId: "universe-matter",
      startLevel: 1,
      minutes: 45,
    });

    window.localStorage.setItem(
      "uk-learning-plan-selection",
      JSON.stringify({ goalId: "universe-matter", startLevel: 9, minutes: 45 })
    );
    expect(loadLearningPlanSelection()).toBeNull();
  });

  it("returns a stored target only when mode and ids have the expected types", async () => {
    const { loadLearningTargetSelection } = await import("../learning-plan-progress");
    window.localStorage.setItem(
      "uk-learning-target-selection",
      JSON.stringify({ mode: "all-nodes", targetId: "philosophy:ai-ethics", anchorNodeId: null })
    );
    expect(loadLearningTargetSelection()).toEqual({
      mode: "all-nodes",
      targetId: "philosophy:ai-ethics",
      anchorNodeId: null,
    });

    window.localStorage.setItem(
      "uk-learning-target-selection",
      JSON.stringify({ mode: "hybrid", targetId: 12 })
    );
    expect(loadLearningTargetSelection()).toBeNull();
  });
});
