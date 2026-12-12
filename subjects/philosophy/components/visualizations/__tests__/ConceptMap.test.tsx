// @vitest-environment happy-dom
import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ConceptMap } from "../ConceptMap";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
}));

vi.mock("@/lib/use-prefers-reduced-motion", () => ({
  usePrefersReducedMotion: () => true,
}));

function nodeGroup(): SVGGElement {
  const node = document.querySelector("[data-node]");
  if (!(node instanceof SVGGElement)) throw new Error("concept node missing");
  return node;
}

afterEach(cleanup);

describe("ConceptMap drag cursor", () => {
  it("returns the node cursor to grab after the pointer is released", () => {
    if (typeof ResizeObserver === "undefined") {
      vi.stubGlobal(
        "ResizeObserver",
        class {
          observe() {}
          disconnect() {}
        }
      );
    }
    render(<ConceptMap articleLinks={{ existence: "/philosophy/concepts/being" }} />);
    expect(nodeGroup().style.cursor).toBe("grab");

    fireEvent.pointerDown(nodeGroup(), { clientX: 20, clientY: 20, pointerId: 1 });
    expect(nodeGroup().style.cursor).toBe("grabbing");

    fireEvent.pointerUp(nodeGroup().ownerSVGElement!);
    expect(nodeGroup().style.cursor).toBe("grab");
  });

  it("selects a tapped node and leaves a dragged node unselected", () => {
    if (typeof ResizeObserver === "undefined") {
      vi.stubGlobal(
        "ResizeObserver",
        class {
          observe() {}
          disconnect() {}
        }
      );
    }
    const { unmount } = render(
      <ConceptMap articleLinks={{ existence: "/philosophy/concepts/being" }} />
    );
    const svg = nodeGroup().ownerSVGElement!;
    fireEvent.pointerDown(nodeGroup(), { clientX: 20, clientY: 20, pointerId: 1 });
    fireEvent.pointerMove(svg, { clientX: 90, clientY: 90, pointerId: 1 });
    fireEvent.pointerUp(svg);
    fireEvent.click(nodeGroup());
    expect(document.body.textContent?.includes("查看详情")).toBe(false);

    unmount();
    render(<ConceptMap articleLinks={{ existence: "/philosophy/concepts/being" }} />);
    fireEvent.pointerDown(nodeGroup(), { clientX: 20, clientY: 20, pointerId: 1 });
    fireEvent.pointerUp(nodeGroup().ownerSVGElement!);
    fireEvent.click(nodeGroup());
    expect(document.querySelector('a[href="/philosophy/concepts/being"]')?.textContent).toContain(
      "查看详情"
    );
  });
});

const openMap = () =>
  render(<ConceptMap articleLinks={{ existence: "/philosophy/concepts/being" }} />);

it("captures a node drag and stops on lost capture outside the map", () => {
  openMap();
  const node = nodeGroup();
  node.setPointerCapture = vi.fn();
  fireEvent.pointerDown(node, { pointerId: 3 });
  expect(node.setPointerCapture).toHaveBeenCalledWith(3);
  fireEvent.lostPointerCapture(node, { pointerId: 3 });
  expect(node.style.cursor).toBe("grab");
});

it("does not consume a fresh tap after cancelling a drag", () => {
  openMap();
  const node = nodeGroup();
  node.setPointerCapture = vi.fn();
  fireEvent.pointerDown(node, { pointerId: 1, clientX: 20, clientY: 20 });
  fireEvent.pointerMove(node, { pointerId: 1, clientX: 80, clientY: 80 });
  fireEvent.pointerCancel(node, { pointerId: 1 });
  fireEvent.pointerDown(node, { pointerId: 2 });
  fireEvent.pointerUp(node, { pointerId: 2 });
  fireEvent.click(node);
  expect(document.body.textContent).toContain("查看详情");
});

it("opens concept details with Enter", () => {
  openMap();
  fireEvent.keyDown(nodeGroup(), { key: "Enter" });
  expect(document.body.textContent).toContain("查看详情");
  expect(nodeGroup().getAttribute("tabindex")).toBe("0");
});

it("dismisses a concept excluded by the search", () => {
  const { container } = openMap();
  fireEvent.click(nodeGroup());
  fireEvent.change(container.querySelector("input")!, { target: { value: "no-such-concept" } });
  expect(container.textContent).not.toContain("查看详情");
});

it("brings an off-screen concept into view on keyboard focus", () => {
  openMap();
  const node = nodeGroup();
  const viewport = node.ownerSVGElement!.parentElement!;
  Object.defineProperties(viewport, { clientWidth: { value: 200 }, clientHeight: { value: 150 } });
  node.setPointerCapture = vi.fn();
  fireEvent.pointerDown(node, { pointerId: 1, clientX: 20, clientY: 20 });
  fireEvent.pointerMove(node, { pointerId: 1, clientX: 500, clientY: 500 });
  fireEvent.pointerUp(node, { pointerId: 1 });
  expect(node.getAttribute("transform")).toBe("translate(500, 500)");
  fireEvent.focus(node);
  expect(node.parentElement!.getAttribute("transform")).toBe("translate(-400, -425) scale(1)");
});
