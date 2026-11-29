// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { SummitPanel } from "../SummitPanel";
import type { SummitPanelNode } from "@/lib/summit-cards";

afterEach(cleanup);

it("lets a native dialog on top handle its own Escape", () => {
  const onClose = vi.fn();
  const node: SummitPanelNode = {
    index: 0,
    label: "物理节点",
    level: 1,
    domainId: "universe-physics",
    dek: null,
    href: null,
    prereq: [],
    neighbors: [],
  };
  render(
    <>
      <SummitPanel node={node} onClose={onClose} onOpen={vi.fn()} />
      <dialog open aria-label="搜索">
        <button type="button">搜索结果</button>
      </dialog>
    </>
  );

  expect(
    fireEvent.keyDown(screen.getByRole("button", { name: "搜索结果" }), { key: "Escape" })
  ).toBe(true);
  expect(onClose).not.toHaveBeenCalled();

  expect(fireEvent.keyDown(screen.getByRole("button", { name: "关闭" }), { key: "Escape" })).toBe(
    false
  );
  expect(onClose).toHaveBeenCalledOnce();
});
