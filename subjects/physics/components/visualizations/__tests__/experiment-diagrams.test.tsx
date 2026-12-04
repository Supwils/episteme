// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { CircuitBuilder } from "../CircuitBuilder";
import { LensOptics } from "../LensOptics";
import { ZoomableExperimentDiagram } from "../ZoomableExperimentDiagram";

afterEach(cleanup);

function adjust(name: string, value: number) {
  fireEvent.change(screen.getByRole("slider", { name }), { target: { value: String(value) } });
}

it("places close object and virtual image labels outward on the concave lens graph", () => {
  render(<LensOptics />);
  fireEvent.click(screen.getByRole("button", { name: "凹透镜" }));
  adjust("物距 d_o", 20);
  adjust("焦距大小 |f|", 150);

  const graph = within(screen.getByRole("img", { name: /近轴薄透镜光路/ }));
  const object = graph.getByText("物体");
  const image = graph.getByText("虚像");
  expect(object.getAttribute("text-anchor")).toBe("end");
  expect(image.getAttribute("text-anchor")).toBe("start");
  expect(Number(image.getAttribute("x")) - Number(object.getAttribute("x"))).toBeGreaterThan(14);
  expect(screen.getByText("-17.6 mm")).toBeTruthy();

  fireEvent.click(screen.getByRole("button", { name: "凸透镜" }));
  expect(graph.getByText("物体").getAttribute("text-anchor")).toBe("start");
  expect(graph.getByText("虚像").getAttribute("text-anchor")).toBe("end");
});

it("keeps a near-focus object's arrowhead on its own side of the optical axis", () => {
  render(<LensOptics />);
  adjust("物距 d_o", 150);
  adjust("焦距大小 |f|", 145);
  adjust("物高 h_o", 120);

  const label = within(screen.getByRole("img", { name: /近轴薄透镜光路/ })).getByText("物体");
  const points = label.parentElement!.querySelector("polygon")!.getAttribute("points")!;
  const [tipY, baseY] = points.split(" ").map((point) => Number(point.split(",")[1]));
  expect(tipY).toBeLessThan(baseY!);
  expect(baseY).toBeLessThan(200);
});

it("reports small circuit results in engineering units and identifies rounding", () => {
  render(<CircuitBuilder />);
  adjust("电阻 (Ω)", 1000);
  const addResistor = screen.getByRole("button", { name: "添加 电阻" });
  fireEvent.click(addResistor);
  fireEvent.click(addResistor);
  fireEvent.click(screen.getByRole("button", { name: "删除V₁" }));
  expect(screen.getByText("I = V/R = 0 V / 2300 Ω = 0 A")).toBeTruthy();

  fireEvent.click(screen.getByRole("button", { name: "电池" }));
  adjust("电压 (V)", 1);
  fireEvent.click(screen.getByRole("button", { name: "添加 电池" }));
  expect(screen.getByText("I = V/R = 1 V / 2300 Ω ≈ 434.78 µA")).toBeTruthy();
  expect(screen.getByText("434.78 µA")).toBeTruthy();
  expect(screen.getByText("434.78 µW")).toBeTruthy();

  fireEvent.click(screen.getByRole("button", { name: "电阻" }));
  adjust("电阻 (Ω)", 10);
  fireEvent.click(screen.getByRole("button", { name: "添加 电阻" }));
  expect(screen.getByText("4.329 mV")).toBeTruthy();
});

it("keeps the zoom dialog reference valid and restores focus after closing", () => {
  const { container } = render(
    <ZoomableExperimentDiagram
      title="测试图"
      viewBoxWidth={300}
      viewBoxHeight={200}
      minimumFontSize={8}
    >
      <svg role="img" aria-label="测试图曲线" />
    </ZoomableExperimentDiagram>
  );
  const trigger = screen.getByRole("button", { name: "放大图示" });
  const dialog = document.getElementById(
    trigger.getAttribute("aria-controls")!
  ) as HTMLDialogElement;
  expect(dialog.open).toBe(false);
  expect(container.querySelectorAll("svg")).toHaveLength(1);
  const viewport = dialog.querySelector<HTMLElement>('[role="region"]')!;
  Object.defineProperties(viewport, {
    clientWidth: { value: 372 },
    scrollWidth: { value: 960 },
  });
  trigger.focus();
  fireEvent.click(trigger);
  expect(screen.getByRole("dialog", { name: "测试图" })).toBe(dialog);
  expect(dialog.open).toBe(true);
  expect(dialog.contains(screen.getByRole("img"))).toBe(true);
  expect(document.activeElement).toBe(screen.getByRole("button", { name: "关闭" }));
  expect(viewport.scrollLeft).toBe(294);
  expect(container.querySelectorAll("svg")).toHaveLength(1);

  fireEvent(dialog, new Event("cancel", { cancelable: true }));
  expect(dialog.open).toBe(false);
  expect(document.activeElement).toBe(trigger);
  expect(trigger.getAttribute("aria-expanded")).toBe("false");
  expect(document.documentElement.style.overflowY).toBe("");
});
