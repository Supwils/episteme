// @vitest-environment happy-dom
import { useState } from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import type { GraphNode } from "../../data/types";
import { GraphPathNodePicker } from "../GraphPathNodePicker";

afterEach(cleanup);

const nodes = [
  { id: "physics:newton", label: "牛顿", domain: "physics", type: "figure" },
  { id: "physics:einstein", label: "爱因斯坦", domain: "physics", type: "figure" },
] as GraphNode[];

function Harness() {
  const [value, setValue] = useState<string | null>(null);
  return (
    <GraphPathNodePicker
      label="起点"
      value={value}
      nodes={nodes}
      excludedId={null}
      onSelect={setValue}
    />
  );
}

it("selects the chosen label so the next keystroke starts a new search", () => {
  render(<Harness />);
  const input = screen.getByRole<HTMLInputElement>("combobox", { name: "起点" });
  act(() => input.focus());
  fireEvent.change(input, { target: { value: "牛" } });
  fireEvent.keyDown(input, { key: "Enter" });

  expect(input.value).toBe("牛顿");
  expect(document.activeElement).toBe(input);
  expect([input.selectionStart, input.selectionEnd]).toEqual([0, "牛顿".length]);
});
