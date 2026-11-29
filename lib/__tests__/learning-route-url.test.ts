import { describe, expect, it } from "vitest";
import {
  buildLearningRouteUrl,
  hasExplicitLearningRoute,
  hasLearningRouteUrlState,
  parseLearningRouteUrlState,
  updateLearningRouteSearchParams,
} from "@/lib/learning-route-url";

describe("learning route URL state", () => {
  it("only activates explicit learning targets or valid filters and respects confluence links", () => {
    for (const query of [
      "learnTarget=lifescience%3Adarwin",
      "learn=all&learnDomain=life-science",
    ]) {
      expect(hasExplicitLearningRoute(new URLSearchParams(query))).toBe(true);
    }
    for (const query of [
      "learn=all",
      "learnDomain=unknown&learnLevel=9&learnAnchor=orphan",
      "confluence=ai-governance&learnTarget=lifescience%3Adarwin",
    ]) {
      expect(hasExplicitLearningRoute(new URLSearchParams(query))).toBe(false);
    }
  });

  it.each(["__proto__", "constructor", "toString"])("ignores inherited enum key %s", (key) => {
    for (const parameter of ["learnDomain", "learnConfidence"]) {
      const state = parseLearningRouteUrlState(new URLSearchParams({ [parameter]: key }));
      expect(state.filter).toBeNull();
      expect(state.mode).toBe("curated");
    }
  });

  it("round-trips a filtered target, alternative anchor and route settings", () => {
    const params = updateLearningRouteSearchParams(new URLSearchParams("utm_source=test"), {
      mode: "all-nodes",
      filter: { domainId: "philosophy", level: 2, confidence: "contextual" },
      targetId: "philosophy:pragmatism",
      anchorNodeId: "philosophy:philosophy-of-mind",
      startLevel: 3,
      minutes: 20,
    });
    expect(params.get("utm_source")).toBe("test");
    expect(hasLearningRouteUrlState(params)).toBe(true);
    expect(parseLearningRouteUrlState(params)).toEqual({
      mode: "all-nodes",
      filter: { domainId: "philosophy", level: 2, confidence: "contextual" },
      targetId: "philosophy:pragmatism",
      anchorNodeId: "philosophy:philosophy-of-mind",
      startLevel: 3,
      minutes: 20,
    });
  });

  it("ignores malformed dimensions and orphaned anchors", () => {
    const state = parseLearningRouteUrlState(
      new URLSearchParams(
        "learn=all&learnDomain=unknown&learnLevel=8&learnConfidence=guess&learnAnchor=orphan&learnStart=3&learnMinutes=90"
      )
    );
    expect(state).toEqual({
      mode: "all-nodes",
      filter: null,
      targetId: null,
      anchorNodeId: null,
    });
  });

  it("ignores duplicate share settings independently", () => {
    const state = parseLearningRouteUrlState(
      new URLSearchParams(
        "learnTarget=lifescience%3Adarwin&learnStart=2&learnStart=3&learnMinutes=20"
      )
    );
    expect(state.startLevel).toBeUndefined();
    expect(state.minutes).toBe(20);
  });

  it("removes learning parameters without disturbing unrelated URL state", () => {
    const url = buildLearningRouteUrl(
      "https://episteme.test/?utm_campaign=continuum&learn=all&learnTarget=old&learnStart=3&learnMinutes=20#continuum",
      { mode: "curated", filter: null, targetId: null, anchorNodeId: null }
    );
    expect(url).toBe("https://episteme.test/?utm_campaign=continuum#continuum");
  });
});
