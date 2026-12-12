import { useFrame, type RootState } from "@react-three/fiber";
import { renderToStaticMarkup } from "react-dom/server";
import { ShaderMaterial, Texture, TextureLoader } from "three";
import { expect, it, vi } from "vitest";
import { Tier7Scene } from "./Tier7Scene";

vi.mock("@react-three/fiber", () => ({ useFrame: vi.fn() }));
// Only the frame callback and material uniforms are under test; the DOM renderer
// cannot mount React Three Fiber's host elements.
vi.mock("react/jsx-runtime", async (importOriginal) => {
  const runtime = await importOriginal<typeof import("react/jsx-runtime")>();
  return {
    ...runtime,
    jsx: (...args: Parameters<typeof runtime.jsx>) =>
      typeof args[0] === "string" ? null : runtime.jsx(...args),
    jsxs: (...args: Parameters<typeof runtime.jsxs>) =>
      typeof args[0] === "string" ? null : runtime.jsxs(...args),
  };
});
vi.mock("react/jsx-dev-runtime", async (importOriginal) => {
  const runtime = await importOriginal<typeof import("react/jsx-dev-runtime")>();
  return {
    ...runtime,
    jsxDEV: (...args: Parameters<typeof runtime.jsxDEV>) =>
      typeof args[0] === "string" ? null : runtime.jsxDEV(...args),
  };
});
vi.mock("@/subjects/physics/components/three/Planet", () => ({ Planet: () => null }));
vi.mock("../SceneMarkers", () => ({ SceneMarkers: () => null }));
vi.mock("three", async (importOriginal) => {
  const three = await importOriginal<typeof import("three")>();
  return {
    ...three,
    ShaderMaterial: vi.fn(function (...args: ConstructorParameters<typeof ShaderMaterial>) {
      return new three.ShaderMaterial(...args);
    }),
    TextureLoader: vi.fn(() => ({ load: vi.fn() })),
  };
});

it("replaces placeholder shader textures even after a cold first frame", () => {
  renderToStaticMarkup(<Tier7Scene />);
  const draw = vi.mocked(useFrame).mock.calls[0]![0];
  const earth = vi.mocked(ShaderMaterial).mock.results[0]!.value as ShaderMaterial;
  const clouds = vi.mocked(ShaderMaterial).mock.results[1]!.value as ShaderMaterial;
  const loader = vi.mocked(TextureLoader).mock.results[0]!.value as TextureLoader;
  const frame = { clock: { elapsedTime: 1 } } as RootState;
  draw(frame, 0.016);

  const day = new Texture();
  const night = new Texture();
  const cloud = new Texture();
  const loads = vi.mocked(loader.load).mock.calls;
  loads.find(([path]) => path.endsWith("earth-day.webp"))![1]!(day);
  draw(frame, 0.016);
  expect(earth.uniforms.uDayMap!.value).toBe(day);

  loads.find(([path]) => path.endsWith("earth-night.webp"))![1]!(night);
  loads.find(([path]) => path.endsWith("earth-clouds.webp"))![1]!(cloud);
  draw(frame, 0.016);
  expect(earth.uniforms.uNightMap!.value).toBe(night);
  expect(clouds.uniforms.uCloudsMap!.value).toBe(cloud);
});
