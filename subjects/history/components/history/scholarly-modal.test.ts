// @vitest-environment happy-dom
import { screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanupScholarly, renderScholarly } from "../../page-renderers/scholarly";

beforeEach(() => {
  vi.spyOn(window, "matchMedia").mockReturnValue({ matches: true } as MediaQueryList);
  document.body.innerHTML = '<div id="app"></div>';
  renderScholarly();
});

afterEach(() => {
  cleanupScholarly();
  document.body.replaceChildren();
  vi.restoreAllMocks();
});

describe("history lecture dialog focus", () => {
  it("returns the reader to the trigger after navigating the real lecture and closing", async () => {
    const trigger = screen.getByRole("button", { name: /农业革命/ });
    expect(trigger.textContent).toContain("9页");
    expect(screen.getByRole("button", { name: /启蒙运动/ }).textContent).toContain("2页");
    expect(document.querySelector(".scholarly-header .section-sub")?.textContent).toContain(
      "按主题分节"
    );
    trigger.focus();
    trigger.click();
    const modeToggle = await screen.findByRole("button", { name: "切换阅读模式" });
    await waitFor(() =>
      expect(
        document.activeElement === document.querySelector(".scholarly-overlay .modal-close")
      ).toBe(true)
    );
    expect(document.querySelector(".sch-head-title")?.textContent).toBe("农业革命");

    modeToggle.click();
    await waitFor(() =>
      expect(
        document.activeElement === document.querySelector(".scholarly-modal--scroll .modal-close")
      ).toBe(true)
    );

    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    expect(document.querySelector(".scholarly-overlay")).toBeNull();
    expect(document.activeElement === trigger).toBe(true);
  });

  it("keeps focus on the current article control if it is already outside the dialog", async () => {
    const trigger = screen.getByRole("button", { name: /农业革命/ });
    const articleControl = document.createElement("button");
    document.body.appendChild(articleControl);
    trigger.focus();
    trigger.click();
    await screen.findByRole("button", { name: "切换阅读模式" });
    await waitFor(() =>
      expect(
        document.activeElement === document.querySelector(".scholarly-overlay .modal-close")
      ).toBe(true)
    );
    articleControl.focus();

    document.querySelector<HTMLButtonElement>(".scholarly-overlay .modal-close")!.click();
    expect(document.querySelector(".scholarly-overlay")).toBeNull();
    expect(document.activeElement === articleControl).toBe(true);
  });

  it("lets an open native search dialog handle its own Escape key", async () => {
    screen.getByRole("button", { name: /农业革命/ }).click();
    await screen.findByRole("button", { name: "切换阅读模式" });
    const search = document.createElement("dialog");
    search.setAttribute("open", "");
    const input = document.createElement("input");
    search.appendChild(input);
    document.body.appendChild(search);

    input.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    expect(Boolean(document.querySelector(".scholarly-overlay"))).toBe(true);

    search.remove();
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    expect(document.querySelector(".scholarly-overlay")).toBeNull();
  });
});
