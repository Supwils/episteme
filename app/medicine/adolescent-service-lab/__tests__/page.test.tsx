// @vitest-environment happy-dom

import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import Page from "../page";
import { ADOLESCENT_MENTAL_HEALTH_TOUR } from "@/subjects/knowledge-graph/data/adolescent-mental-health-tour";
import { resolveTourUrlState } from "@/subjects/knowledge-graph/lib/tour-url-state";

describe("adolescent service lab graph link", () => {
  it("opens the school's community service step and preserves the graph entry context", () => {
    const markup = document.createElement("div");
    markup.innerHTML = renderToStaticMarkup(<Page />);
    const link = [...markup.querySelectorAll("a")].find((anchor) =>
      anchor.textContent?.includes("在知识图谱定位服务步骤")
    );
    expect(link).toBeDefined();

    const url = new URL(link!.href, "https://episteme.test");
    const tour = ADOLESCENT_MENTAL_HEALTH_TOUR;
    const stepIds = tour.steps?.map((step) => step.nodeId) ?? tour.waypoints;
    const resolved = resolveTourUrlState(url.searchParams, [
      { id: tour.id, stepCount: stepIds.length },
    ]);
    expect(resolved.needsNormalization).toBe(false);
    expect(stepIds[resolved.state!.stepIndex]).toBe(
      "medicine:adolescent-mental-health-school-community-services"
    );
    expect(url.pathname).toBe("/knowledge-graph");
    url.searchParams.delete("step");
    expect(Object.fromEntries(url.searchParams)).toEqual({
      layout: "spatial",
      focus: "medicine:adolescent-mental-health-school-community-services",
      source: "adolescent-service-lab",
      tourId: "from-adolescent-development-to-continuous-support",
    });
  });
});
