// @vitest-environment happy-dom
import { act, cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { universePhysicsKB } from "@/lib/universe-physics-kb";
import { PHYSICS_EXPERIMENTS } from "@/subjects/physics/lib/experiments";
import ExperimentsClient from "../ExperimentsClient";
import { PhysicsExperimentLinks } from "../PhysicsExperimentLinks";

vi.mock("next/dynamic", () => ({
  default: () => () => <button type="button">实验控制</button>,
}));

vi.mock("next/navigation", async () => {
  const { useSyncExternalStore } = await import("react");
  function subscribe(callback: () => void) {
    window.addEventListener("popstate", callback);
    return () => window.removeEventListener("popstate", callback);
  }
  return {
    useSearchParams: () =>
      new URLSearchParams(useSyncExternalStore(subscribe, () => window.location.search)),
  };
});

function navigate(href: string) {
  act(() => {
    window.history.replaceState(null, "", href);
    window.dispatchEvent(new PopStateEvent("popstate"));
  });
}

beforeEach(() => navigate("/universe-physics/experiments"));
afterEach(cleanup);

it("opens a shared experiment address and renders the selected experiment only", () => {
  navigate("/universe-physics/experiments?from=article&experiment=wave-visualizer");
  render(<ExperimentsClient />);
  const experiment = screen.getByRole("region", { name: "波动与电磁谱" });
  expect(within(experiment).getByRole("button", { name: "实验控制" })).toBeTruthy();
  expect(within(experiment).getByRole("link", { name: "返回实验列表" }).getAttribute("href")).toBe(
    "/universe-physics/experiments?from=article"
  );
  expect(screen.queryByRole("list", { name: "实验列表" })).toBeNull();
});

it("focuses the heading and restores the matching card when navigation returns to the list", () => {
  navigate("/universe-physics/experiments?from=atlas");
  render(<ExperimentsClient />);
  const card = screen.getByRole("link", { name: "力与加速度" });
  const href = card.getAttribute("href")!;
  expect(href).toBe("/universe-physics/experiments?from=atlas&experiment=force-diagram");

  navigate(href);
  const heading = screen.getByRole("heading", { name: "力与加速度" });
  expect(document.activeElement).toBe(heading);
  navigate("/universe-physics/experiments?from=atlas");
  expect(document.activeElement).toBe(screen.getByRole("link", { name: "力与加速度" }));
});

it("shows the experiment catalog for an unknown address", () => {
  navigate("/universe-physics/experiments?experiment=unknown");
  render(<ExperimentsClient />);
  const links = within(screen.getByRole("list", { name: "实验列表" })).getAllByRole("link");
  expect(links).toHaveLength(PHYSICS_EXPERIMENTS.length);
  expect(links[0]?.getAttribute("href")).toBe(
    "/universe-physics/experiments?experiment=miller-urey"
  );
});

it("links real knowledge articles and experiment addresses in both directions", () => {
  const readings = PHYSICS_EXPERIMENTS.flatMap(({ reading }) => (reading ? [reading.slug] : []));
  for (const slug of new Set(readings))
    expect(universePhysicsKB.getArticleBySlug(slug)?.slug).toBe(slug);

  render(<PhysicsExperimentLinks articleSlug="经典物理--牛顿三大定律" />);
  const links = within(screen.getByRole("navigation", { name: "相关物理实验" })).getAllByRole(
    "link"
  );
  expect(links.map((link) => link.getAttribute("href"))).toEqual([
    "/universe-physics/experiments?experiment=galileos-ramp",
    "/universe-physics/experiments?experiment=force-diagram",
  ]);
});
