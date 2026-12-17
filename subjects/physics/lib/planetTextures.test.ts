import { ClampToEdgeWrapping, Texture, TextureLoader } from "three";
import { expect, it, vi } from "vitest";
import { getPlanetTexture, isPlanetTextureLoading, preloadPlanetTextures } from "./planetTextures";

it("retries a transient texture failure on reentry, never on each frame", () => {
  const loaded = new Texture();
  let finish!: () => void;
  const load = vi
    .spyOn(TextureLoader.prototype, "load")
    .mockImplementationOnce((_, __, ___, fail) => {
      fail?.(new Error("offline"));
      return new Texture();
    })
    .mockImplementationOnce((_, resolve) => {
      finish = () => resolve?.(loaded);
      return loaded;
    });
  try {
    const placeholder = getPlanetTexture("earthDay");
    const release = vi.spyOn(placeholder, "dispose");
    expect(isPlanetTextureLoading("earthDay")).toBe(false);
    expect(getPlanetTexture("earthDay")).toBe(placeholder);
    expect(load).toHaveBeenCalledTimes(1);
    preloadPlanetTextures(["earthDay"]);
    expect(load).toHaveBeenCalledTimes(2);
    expect(getPlanetTexture("earthDay") === placeholder).toBe(true);
    expect(release).not.toHaveBeenCalled();
    finish();
    expect(getPlanetTexture("earthDay")).toBe(loaded);
    expect(release).toHaveBeenCalledOnce();
  } finally {
    load.mockRestore();
  }
});

it("samples the two edges of the ring independently", () => {
  const strip = new Texture();
  const load = vi.spyOn(TextureLoader.prototype, "load").mockImplementationOnce((_, resolve) => {
    resolve?.(strip);
    return strip;
  });
  try {
    expect(getPlanetTexture("saturnRing")).toBe(strip);
    expect(strip.wrapS).toBe(ClampToEdgeWrapping);
  } finally {
    load.mockRestore();
  }
});
