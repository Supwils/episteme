import { expect, it } from "vitest";
import { HISTORY_SCENARIOS } from "@/subjects/history/components/simulations/catalog";
import { PHYSICS_EXPERIMENTS } from "@/subjects/physics/lib/experiments";
import { indexHistory } from "../history-index";
import { indexPhysics } from "../physics-index";

it("publishes searchable links to each physical experiment, without URL collisions", () => {
  const docs = indexPhysics([], [], { PHYSICS_EXPERIMENTS }, null, null);
  const byPath = new Map(docs.map((doc) => [doc.url, doc.title]));
  expect(byPath.size).toBe(PHYSICS_EXPERIMENTS.length + 1);
  expect(byPath.get("/universe-physics/experiments")).toBe("交互实验与物理模型");
  for (const { id, title } of PHYSICS_EXPERIMENTS) {
    expect(byPath.get(`/universe-physics/experiments?experiment=${id}`)).toBe(title);
  }
});

it("indexes current historical scenario titles and preserves topical search terms", () => {
  const docs = indexHistory({ EVENTS: [] }, null, { HISTORY_SCENARIOS }, null);
  expect(docs.map(({ title }) => title)).toEqual(HISTORY_SCENARIOS.map(({ title }) => title));
  expect(docs.find(({ url }) => url.endsWith("?sim=printing-never"))?.aliases).toContain("印刷术");
});
