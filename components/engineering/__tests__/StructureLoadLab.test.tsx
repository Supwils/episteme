// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { StructureLoadLab } from "../StructureLoadLab";

afterEach(cleanup);

it("reads both sides of a point-load shear jump and keeps the same cut when changing load mode", () => {
  render(<StructureLoadLab />);
  const section = screen.getByRole("status");
  expect(section.textContent).toContain("剪力左侧 48.0 kN，右侧 -32.0 kN");
  expect(section.textContent).toContain("弯矩 192.0 kN·m");
  fireEvent.click(screen.getByRole("button", { name: "均布荷载" }));
  expect(section.textContent).toContain("截面 x = 4.0 m。剪力 8.0 kN。弯矩 96.0 kN·m");
  expect(screen.getByRole("img", { name: /最大弯矩 100\.0 千牛米/ })).toBeDefined();
  fireEvent.click(screen.getByRole("button", { name: "两种叠加" }));
  expect(section.textContent).toContain("剪力左侧 56.0 kN，右侧 -24.0 kN");
  expect(section.textContent).toContain("弯矩 288.0 kN·m");
});
