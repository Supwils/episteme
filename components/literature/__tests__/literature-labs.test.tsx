// @vitest-environment happy-dom
import React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { MeterLab } from "../MeterLab";
import { NarrativeGraph } from "../NarrativeGraph";
import { TranslationComparator } from "../TranslationComparator";
import { WorldTraditionsMap } from "../WorldTraditionsMap";

afterEach(cleanup);

describe("literature labs", () => {
  it("switches discourse order", () => {
    render(<NarrativeGraph />);
    fireEvent.click(screen.getByRole("button", { name: "从中段起" }));
    expect(screen.getByRole("button", { name: "从中段起" }).getAttribute("aria-pressed")).toBe(
      "true"
    );
    expect(screen.getByText(/先看见守株/)).toBeDefined();
  });

  it.each([
    ["故事次序", "情节 1 耕田、情节 2 触株、情节 3 守株、情节 4 不得"],
    ["从中段起", "情节 3 守株、情节 1 耕田、情节 2 触株、情节 4 不得"],
    ["先给结局", "情节 4 不得、情节 1 耕田、情节 2 触株、情节 3 守株"],
  ])("exposes the full diagram order for %s", (name, order) => {
    render(<NarrativeGraph />);
    fireEvent.click(screen.getByRole("button", { name }));
    expect(
      screen.queryByRole("img", {
        name: `守株待兔的${name}`,
        description: `讲述顺序依次为${order}。`,
      })
    ).toBeTruthy();
  });

  it("selects a seven-character line", () => {
    render(<MeterLab />);
    fireEvent.click(screen.getByRole("button", { name: "七言" }));
    expect(screen.getByText("鹂")).toBeDefined();
    expect(screen.getByText(/七言常见/)).toBeDefined();
  });

  it("filters traditions by epoch", () => {
    render(<WorldTraditionsMap />);
    fireEvent.click(screen.getByRole("button", { name: "现代" }));
    expect(screen.getByRole("button", { name: "呐喊" })).toBeDefined();
    expect(screen.queryByRole("button", { name: "荷马史诗" })).toBeNull();
  });

  it("keeps the selected tradition when reselecting the current epoch", () => {
    render(<WorldTraditionsMap />);
    const medieval = screen.getByRole("button", { name: "中古" });
    fireEvent.click(medieval);
    fireEvent.click(screen.getByRole("button", { name: "源氏物语" }));
    fireEvent.click(medieval);

    expect(screen.getByRole("button", { name: "源氏物语" }).getAttribute("aria-pressed")).toBe(
      "true"
    );
    expect(
      screen.getByRole("button", { name: "源氏物语示意位置" }).getAttribute("aria-pressed")
    ).toBe("true");
    expect(screen.getByText(/紫式部的物语/)).toBeTruthy();
  });

  it("keeps svg tradition names distinct from chips", () => {
    render(<WorldTraditionsMap />);
    fireEvent.click(screen.getByRole("button", { name: "荷马史诗示意位置" }));
    expect(
      screen.getByRole("button", { name: "荷马史诗示意位置" }).getAttribute("aria-pressed")
    ).toBe("true");
  });

  it("switches translation pairs and exposes the source and translation languages", () => {
    render(<TranslationComparator />);
    expect(screen.getByText(/床前明月光/).getAttribute("lang")).toBe("zh-Hans");
    expect(
      screen
        .getByText(/I wake, and moonbeams/)
        .closest("[lang]")
        ?.getAttribute("lang")
    ).toBe("en");
    expect(
      screen
        .getByText(/So bright a gleam/)
        .closest("[lang]")
        ?.getAttribute("lang")
    ).toBe("en");
    fireEvent.click(screen.getByRole("button", { name: "奥德赛起句" }));
    expect(screen.getByText(/^Ἄνδρα μοι/).getAttribute("lang")).toBe("grc");
    expect(
      screen
        .getAllByText(/^Tell me, O [Mm]use/)
        .map((line) => line.closest("[lang]")?.getAttribute("lang"))
    ).toEqual(["en", "en"]);
    expect(screen.getByText(/希腊文教学转写/).getAttribute("lang")).toBeNull();
    expect(screen.getByText(/Samuel Butler/)).toBeDefined();
    expect(screen.getByText(/The Odyssey, 1900/)).toBeDefined();
  });
});
