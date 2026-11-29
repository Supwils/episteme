import { afterEach, expect, it, vi } from "vitest";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

it("joins metadata paths correctly when the configured site URL has trailing slashes", async () => {
  vi.stubEnv("NEXT_PUBLIC_SITE_URL", " https://episteme.example// ");
  const [{ SITE_URL }, { default: robots }] = await Promise.all([
    import("../constants"),
    import("@/app/robots"),
  ]);
  expect(SITE_URL).toBe("https://episteme.example");
  expect(robots().sitemap).toBe("https://episteme.example/sitemap.xml");
});

it("uses the normal production origin when the setting is empty", async () => {
  vi.stubEnv("NEXT_PUBLIC_SITE_URL", " ");
  const { SITE_URL, PRODUCTION_SITE_URL } = await import("../constants");
  expect(SITE_URL).toBe(PRODUCTION_SITE_URL);
});

it("uses an independent production origin and opts in only when requested", async () => {
  vi.stubEnv("NEXT_PUBLIC_SITE_URL", "http://localhost:3000");
  const [{ expectedProductionOrigin }, { PRODUCTION_SITE_URL }] = await Promise.all([
    import("../production-origin"),
    import("../constants"),
  ]);
  expect(expectedProductionOrigin(undefined)).toBeNull();
  expect(expectedProductionOrigin("default")).toBe(PRODUCTION_SITE_URL);
  expect(expectedProductionOrigin("https://books.example.com/")).toBe("https://books.example.com");
  for (const setting of [
    "",
    "http://books.example.com",
    "https://localhost./",
    "https://x.localhost",
    "https://127.1",
    "https://[::1]",
    "https://books.example.com/read",
    "https://books.example.com/?q=a",
    "https://books.example.com/#here",
    "https://reader@books.example.com",
  ]) {
    expect(() => expectedProductionOrigin(setting)).toThrow("production origin");
  }
});

it("accepts genuine canonicals and rejects wrong hosts, paths and tracking parameters", async () => {
  const { matchesProductionUrl } = await import("../production-origin");
  const origin = "https://books.example.com";
  expect(matchesProductionUrl(origin, origin, "/")).toBe(true);
  expect(
    matchesProductionUrl(
      `${origin}/philosophy/thinkers/socrates`,
      origin,
      "/philosophy/thinkers/socrates"
    )
  ).toBe(true);
  expect(matchesProductionUrl(`${origin}/read/路线`, origin)).toBe(true);
  expect(matchesProductionUrl(`${origin}/?utm_source=smoke`, origin, "/")).toBe(false);
  expect(matchesProductionUrl(`${origin}/#here`, origin, "/")).toBe(false);
  expect(matchesProductionUrl(`${origin}/read`, origin, "/")).toBe(false);
  expect(matchesProductionUrl("http://localhost:3000/read", origin)).toBe(false);
  expect(matchesProductionUrl("/read", origin)).toBe(false);
});
