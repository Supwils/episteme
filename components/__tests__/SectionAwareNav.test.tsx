// @vitest-environment happy-dom
import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { SectionAwareNav } from "../SectionAwareNav";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));
vi.mock("../chrome/HeaderMenu", () => ({ HeaderMenu: () => null }));
vi.mock("../MobileNav", () => ({ MobileNav: () => null }));
vi.mock("../NoScriptNavigation", () => ({ NoScriptNavigation: () => null }));
vi.mock("../SearchTrigger", () => ({ SearchTrigger: () => null }));
vi.mock("../ThemeToggle", () => ({ ThemeToggle: () => null }));

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

it("marks the portal header as scrolled before the first paint", () => {
  vi.spyOn(window, "scrollY", "get").mockReturnValue(120);
  const { container } = render(<SectionAwareNav brandMark={null} />);
  expect(container.querySelector("header")?.getAttribute("data-scrolled")).toBe("true");
});
