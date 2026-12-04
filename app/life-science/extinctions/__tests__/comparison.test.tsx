// @vitest-environment happy-dom

import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ExtinctionComparison } from "@/subjects/life-science/components/ExtinctionComparison";
import { BIG_FIVE_ESTIMATES, getAllExtinctions } from "@/subjects/life-science/lib/extinctions";

afterEach(cleanup);

describe("extinction comparisons", () => {
  it("toggles all five events between species and genus loss without changing links", () => {
    const events = getAllExtinctions();
    render(<ExtinctionComparison events={events} />);
    const comparison = screen.getByRole("region", { name: "五次大灭绝的损失比较" });
    const permianLink = within(comparison).getByRole("link", { name: /二叠纪-三叠纪大灭绝/ });

    expect(within(comparison).getAllByRole("listitem")).toHaveLength(5);
    expect(within(permianLink).getByText("96%")).toBeTruthy();
    expect(
      within(comparison).getByRole("link", { name: BIG_FIVE_ESTIMATES.label }).getAttribute("href")
    ).toBe(BIG_FIVE_ESTIMATES.href);

    fireEvent.click(within(comparison).getByRole("button", { name: "属的损失", pressed: false }));
    expect(
      within(comparison).getByRole("button", { name: "属的损失", pressed: true })
    ).toBeTruthy();
    expect(within(permianLink).getByText("56%")).toBeTruthy();
    expect(within(permianLink).queryByText("96%")).toBeNull();
    expect(permianLink.getAttribute("href")).toBe("/life-science/extinctions/permian");
    for (const event of events) {
      const card = within(comparison).getByRole("link", { name: new RegExp(event.name) });
      expect(within(card).getByText(`${event.generaLostPercent}%`)).toBeTruthy();
    }

    fireEvent.click(within(comparison).getByRole("button", { name: "物种损失", pressed: false }));
    expect(within(permianLink).getByText("96%")).toBeTruthy();
  });
});
