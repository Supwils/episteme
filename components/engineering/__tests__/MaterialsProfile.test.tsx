// @vitest-environment happy-dom

import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { MaterialsProfile } from "../MaterialsProfile";

afterEach(cleanup);

describe("materials profile metric semantics", () => {
  it("keeps all four readings available when switching from steel to aluminum", () => {
    render(<MaterialsProfile />);
    const steel = within(screen.getByRole("group", { name: "结构钢与其他教学材料的性能条" }));
    expect(steel.getByText("7850 kg/m³")).toBeTruthy();

    const aluminum = screen.getByRole("button", { name: "铝合金" });
    fireEvent.click(aluminum);
    expect(aluminum.getAttribute("aria-pressed")).toBe("true");
    const aluminumMetrics = within(
      screen.getByRole("group", { name: "铝合金与其他教学材料的性能条" })
    );
    for (const [label, value] of [
      ["特征强度", "276 MPa"],
      ["密度", "2700 kg/m³"],
      ["弹性模量", "69 GPa"],
      ["比强度", "102 MPa / (g/cm³)"],
    ] as const) {
      expect(aluminumMetrics.getByText(label).nextElementSibling?.textContent?.trim()).toBe(value);
    }
  });
});
