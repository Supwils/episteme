// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CosmologicalDistanceLab } from "./CosmologicalDistanceLab";

const path = "/cosmology/distance-ladder";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  window.history.replaceState(null, "", "/");
});

describe("redshift lab links", () => {
  it("opens a specific curve and restores a changed history entry", () => {
    window.history.replaceState(null, "", `${path}?z=6&distance=luminosity#redshift-distances`);
    render(<CosmologicalDistanceLab />);
    expect(screen.getByRole("img", { name: /光度距离.*57.73 Gpc/ })).toBeTruthy();
    expect(screen.getByText(/49.00 倍/)).toBeTruthy();

    window.history.replaceState(null, "", `${path}?z=0.05&distance=comoving`);
    fireEvent.popState(window);

    expect(screen.getByRole("img", { name: /共动距离.*211.7 Mpc/ })).toBeTruthy();
    expect(screen.getByRole("button", { name: "共动距离" }).getAttribute("aria-pressed")).toBe(
      "true"
    );
  });

  it("offers the same reloadable URL for manual copying after a clipboard rejection", async () => {
    window.history.replaceState(null, "", `${path}?from=lab`);
    const writeText = vi.fn().mockRejectedValue(new Error("clipboard denied"));
    vi.stubGlobal("navigator", { clipboard: { writeText } });
    render(<CosmologicalDistanceLab />);
    fireEvent.click(screen.getByRole("button", { name: "z = 1.6" }));
    fireEvent.click(screen.getByRole("button", { name: "复制当前参数链接" }));

    const field = await screen.findByRole<HTMLInputElement>("textbox", { name: "当前参数链接" });
    const sharingUrl = new URL(field.value);
    expect(field.readOnly).toBe(true);
    expect(sharingUrl.pathname).toBe(path);
    expect(Object.fromEntries(sharingUrl.searchParams)).toEqual({
      from: "lab",
      z: "1.6",
      distance: "angular",
    });
    expect(sharingUrl.hash).toBe("#redshift-distances");
    expect(sharingUrl.href).toBe(window.location.href);
    expect(writeText).toHaveBeenCalledWith(sharingUrl.href);
  });
});
