// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it } from "vitest";
import { GeologicTimeScale } from "../GeologicTimeScale";
import {
  CHART_SPAN_MA,
  GEOLOGIC_EONS,
  geologicDuration,
  type GeologicUnit,
} from "@/lib/earth-science/geologic-time";

afterEach(cleanup);

describe("geologic time scale", () => {
  it("partitions each parent interval without gaps or rounded cumulative ages", () => {
    function check(group: readonly GeologicUnit[], span: number) {
      expect(group.reduce((total, unit) => total + geologicDuration(unit), 0)).toBeCloseTo(
        span,
        10
      );
      group.forEach((unit, index) => {
        expect(geologicDuration(unit)).toBeGreaterThan(0);
        if (index > 0) expect(group[index - 1]?.younger).toBe(unit.older);
        if (unit.children) check(unit.children, geologicDuration(unit));
      });
    }
    check(GEOLOGIC_EONS, CHART_SPAN_MA);
  });

  it("keeps narrow periods selectable and reports 11,700 years in the Holocene", () => {
    render(<GeologicTimeScale />);
    fireEvent.change(screen.getByRole("combobox", { name: "选择代" }), {
      target: { value: "cenozoic" },
    });
    fireEvent.change(screen.getByRole("combobox", { name: "选择纪" }), {
      target: { value: "quaternary" },
    });
    fireEvent.change(screen.getByRole("combobox", { name: "选择世" }), {
      target: { value: "holocene" },
    });
    expect(screen.getByRole("heading", { name: "全新世" })).toBeTruthy();
    expect(screen.getByText("距今 11,700 年")).toBeTruthy();
    expect(screen.getByText("0.000256%")).toBeTruthy();
    const holocene = screen.getByRole("button", { name: /全新世，占这一行/ });
    expect(holocene.getAttribute("aria-pressed")).toBe("true");
    expect(Number.parseFloat((holocene as HTMLElement).style.width)).toBeCloseTo(0.45349, 4);

    fireEvent.change(screen.getByRole("combobox", { name: "选择宙" }), {
      target: { value: "archean" },
    });
    expect(screen.getByRole("heading", { name: "太古宙" })).toBeTruthy();
    expect(screen.queryByRole("combobox", { name: "选择世" })).toBeNull();
    expect(screen.getAllByText("4,031 ± 3 Ma").length).toBeGreaterThan(0);
  });

  it("enables native period controls only when their change events can update the chart", () => {
    const serverMarkup = renderToString(<GeologicTimeScale />);
    expect(serverMarkup).toMatch(/<select[^>]+aria-label="选择宙"[^>]+disabled=""/);
    render(<GeologicTimeScale />);
    expect(screen.getByRole("combobox", { name: "选择宙" }).hasAttribute("disabled")).toBe(false);
  });

  it("retains the current chart's Cretaceous and Triassic boundary estimates", () => {
    render(<GeologicTimeScale />);
    fireEvent.change(screen.getByRole("combobox", { name: "选择代" }), {
      target: { value: "mesozoic" },
    });
    fireEvent.change(screen.getByRole("combobox", { name: "选择纪" }), {
      target: { value: "cretaceous" },
    });
    expect(screen.getByText("约 143.1 ± 0.6 Ma")).toBeTruthy();
    fireEvent.change(screen.getByRole("combobox", { name: "选择纪" }), {
      target: { value: "triassic" },
    });
    expect(screen.getAllByText("251.902 ± 0.024 Ma").length).toBeGreaterThan(0);
  });
});
