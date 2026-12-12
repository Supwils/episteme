import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { describe, expect, it } from "vitest";
import { auditRenderingStrategy } from "./rendering-strategy-audit.mjs";

function fixture({ omitCoverage = false } = {}) {
  const root = mkdtempSync(join(tmpdir(), "episteme-rendering-"));
  mkdirSync(join(root, "server"), { recursive: true });
  const routes = {};
  for (const [route, seconds] of [
    ["/", 3600],
    ["/api/knowledge-continuum/spine", 86400],
    ["/api/knowledge-continuum/planner", 86400],
    ["/api/knowledge-continuum/confluences", 86400],
    ...(!omitCoverage ? [["/api/knowledge-continuum/coverage", 86400]] : []),
    ...[
      "ai-governance",
      "urban-climate-adaptation",
      "population-ageing",
      "macro-fiscal-governance",
      "public-health-priority",
    ].flatMap((id) => [
      [`/knowledge-confluence/${id}`, 86400],
      [`/api/knowledge-confluences/${id}`, 86400],
    ]),
  ]) {
    routes[route] = { initialRevalidateSeconds: seconds };
  }
  routes["/knowledge-graph"] = { initialRevalidateSeconds: false };
  routes["/knowledge-summit"] = { initialRevalidateSeconds: false };
  routes["/read/western-philosophy"] = { initialRevalidateSeconds: false };

  const dynamicRoutes = Object.fromEntries(
    [
      "/chemistry/concepts/[slug]",
      "/computer-science/concepts/[slug]",
      "/earth-science/concepts/[slug]",
      "/linguistics/sounds-and-signs/[slug]",
      "/medicine/concepts/[slug]",
      "/political-science/concepts/[slug]",
      "/sociology/concepts/[slug]",
      "/psychology/methods/[slug]",
    ].map((route) => [route, { fallback: null }])
  );
  dynamicRoutes["/knowledge-confluence/[id]"] = { fallback: false };
  dynamicRoutes["/api/knowledge-confluences/[id]"] = { fallback: false };

  const appPaths = Object.fromEntries(
    [
      "/api/daily/route",
      "/api/daily/home/route",
      "/api/daily/shuffle/route",
      "/api/search/route",
      "/api/knowledge-frontier/route",
      "/api/knowledge-frontier/journeys/route",
      "/api/knowledge-frontier/plan/route",
      "/api/knowledge-frontier/relation-review/route",
      "/api/learning-targets/route",
      "/api/og/route",
    ].map((route) => [route, `${route}.js`])
  );

  appPaths["/daily/page"] = "/daily/page.js";
  appPaths["/search/page"] = "/search/page.js";
  appPaths["/random/page"] = "/random/page.js";
  appPaths["/labs/page"] = "/labs/page.js";
  writeFileSync(join(root, "prerender-manifest.json"), JSON.stringify({ routes, dynamicRoutes }));
  writeFileSync(join(root, "server/app-paths-manifest.json"), JSON.stringify(appPaths));
  return root;
}

describe("rendering strategy audit", () => {
  it("accepts the intended production route contracts", () => {
    expect(auditRenderingStrategy(fixture()).errors).toEqual([]);
  });

  it("fails when an ISR API disappears from the build", () => {
    expect(auditRenderingStrategy(fixture({ omitCoverage: true })).errors).toContain(
      "/api/knowledge-continuum/coverage: missing from prerender manifest"
    );
  });

  it.each(["/daily", "/search", "/labs"])(
    "fails when runtime page %s disappears from the build",
    (route) => {
      const root = fixture();
      const file = join(root, "server/app-paths-manifest.json");
      const manifest = JSON.parse(readFileSync(file, "utf8"));
      delete manifest[`${route}/page`];
      writeFileSync(file, JSON.stringify(manifest));
      expect(auditRenderingStrategy(root).errors).toEqual([
        `${route}: missing runtime page from app paths manifest`,
      ]);
    }
  );

  it("fails when an on-demand route prerenders a page despite retaining a blocking fallback", () => {
    const root = fixture();
    const file = join(root, "prerender-manifest.json");
    const manifest = JSON.parse(readFileSync(file, "utf8"));
    const route = "/earth-science/concepts/[slug]";
    manifest.routes["/earth-science/concepts/plate-boundaries"] = {
      srcRoute: route,
      initialRevalidateSeconds: false,
    };
    writeFileSync(file, JSON.stringify(manifest));
    expect(auditRenderingStrategy(root).errors).toEqual([
      `${route}: expected empty static params, found prerendered pages`,
    ]);
  });

  it("rejects a fixed ISR API cached as a 404 in the aggregate manifest", () => {
    const root = fixture();
    try {
      const file = join(root, "prerender-manifest.json");
      const manifest = JSON.parse(readFileSync(file, "utf8"));
      const route = "/api/knowledge-confluences/ai-governance";
      manifest.routes[route].initialStatus = 404;
      writeFileSync(file, JSON.stringify(manifest));
      expect(auditRenderingStrategy(root).errors).toContain(
        `${route}: expected HTTP 200, received 404`
      );
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it("accepts Next Turbopack split manifests and build artifacts", () => {
    const { nextDir, appDir } = splitTurbopackFixture();
    expect(auditRenderingStrategy(nextDir, appDir).errors).toEqual([]);
  });

  it("requires a per-request random redirect in the aggregate manifest", () => {
    const root = fixture();
    try {
      expect(auditRenderingStrategy(root).errors).toEqual([]);
      const file = join(root, "prerender-manifest.json");
      const manifest = JSON.parse(readFileSync(file, "utf8"));
      manifest.routes["/random"] = {
        initialRevalidateSeconds: false,
        initialStatus: 307,
        initialHeaders: { location: "/philosophy/thinkers/socrates" },
      };
      writeFileSync(file, JSON.stringify(manifest));
      expect(auditRenderingStrategy(root).errors).toEqual([
        "/random: expected per-request rendering, found in prerender manifest",
      ]);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it("rejects a lab catalog frozen at build time, which would ignore its query filters", () => {
    const root = fixture();
    const split = splitTurbopackFixture();
    try {
      const file = join(root, "prerender-manifest.json");
      const manifest = JSON.parse(readFileSync(file, "utf8"));
      manifest.routes["/labs"] = { initialRevalidateSeconds: false };
      writeFileSync(file, JSON.stringify(manifest));
      expect(auditRenderingStrategy(root).errors).toEqual([
        "/labs: expected per-request rendering, found in prerender manifest",
      ]);

      split.writeArtifact("/labs", "page", { withMetadata: true });
      expect(auditRenderingStrategy(split.nextDir, split.appDir).errors).toEqual([
        "/labs: expected per-request rendering, found a prerendered HTML artifact",
      ]);
    } finally {
      rmSync(root, { recursive: true, force: true });
      rmSync(dirname(split.nextDir), { recursive: true, force: true });
    }
  });

  it("requires a per-request random redirect and its module in split output", () => {
    const { nextDir, appDir, writeArtifact } = splitTurbopackFixture();
    try {
      expect(auditRenderingStrategy(nextDir, appDir).errors).toEqual([]);
      writeArtifact("/random", "page", { withMetadata: true });
      writeFileSync(
        join(nextDir, "server/app/random.meta"),
        JSON.stringify({ status: 307, headers: { location: "/philosophy/thinkers/socrates" } })
      );
      expect(auditRenderingStrategy(nextDir, appDir).errors).toEqual([
        "/random: expected per-request rendering, found a prerendered HTML artifact",
      ]);
      rmSync(join(nextDir, "server/app/random.html"));
      rmSync(join(nextDir, "server/app/random.meta"));
      rmSync(join(nextDir, "server/app/random/page.js"));
      expect(auditRenderingStrategy(nextDir, appDir).errors).toEqual([
        "/random: missing server page module",
      ]);
    } finally {
      rmSync(dirname(nextDir), { recursive: true, force: true });
    }
  });

  it("requires one production CSP for each default split output path", () => {
    const { nextDir, appDir } = splitTurbopackFixture();
    try {
      expect(auditRenderingStrategy(nextDir, appDir).errors).toEqual([]);
      const file = join(nextDir, "routes-manifest.json");
      const { headers } = JSON.parse(readFileSync(file, "utf8"));
      const defaultRule = headers.find((rule) => new RegExp(rule.regex).test("/"));
      const moleculeRule = headers.find((rule) => new RegExp(rule.regex).test("/molecules"));
      const evalRule = { ...defaultRule, headers: moleculeRule.headers };
      writeFileSync(file, JSON.stringify({ headers: [moleculeRule, evalRule] }));
      expect(auditRenderingStrategy(nextDir, appDir).errors).toEqual([
        "/: split output default CSP permits unsafe-eval",
        "/sw.js: split output default CSP permits unsafe-eval",
      ]);

      writeFileSync(file, JSON.stringify({ headers: [moleculeRule] }));
      expect(auditRenderingStrategy(nextDir, appDir).errors).toEqual([
        "/: expected one unconditional CSP in split output",
        "/sw.js: expected one unconditional CSP in split output",
      ]);

      const duplicate = { ...defaultRule, source: "/SW.JS", regex: "^/SW\\.JS$" };
      writeFileSync(file, JSON.stringify({ headers: [...headers, duplicate] }));
      expect(auditRenderingStrategy(nextDir, appDir).errors).toEqual([
        "/sw.js: expected one unconditional CSP in split output",
      ]);

      const conditional = { ...defaultRule, has: [{ type: "host", value: "example.com" }] };
      writeFileSync(file, JSON.stringify({ headers: [moleculeRule, conditional] }));
      expect(auditRenderingStrategy(nextDir, appDir).errors).toEqual([
        "/: expected one unconditional CSP in split output",
        "/sw.js: expected one unconditional CSP in split output",
      ]);
    } finally {
      rmSync(dirname(nextDir), { recursive: true, force: true });
    }
  });

  it("requires readable ISR API metadata in split output", () => {
    const { nextDir, appDir } = splitTurbopackFixture();
    try {
      expect(auditRenderingStrategy(nextDir, appDir).errors).toEqual([]);
      for (const route of [
        "/api/knowledge-continuum/coverage",
        "/api/knowledge-confluences/ai-governance",
      ]) {
        const file = join(nextDir, "server/app", `${route.slice(1)}.meta`);
        const goodMetadata = readFileSync(file, "utf8");
        rmSync(file);
        const expected = [`${route}: missing or invalid prerendered route metadata`];
        expect(auditRenderingStrategy(nextDir, appDir).errors).toEqual(expected);

        for (const badMetadata of ["{", "null", '{"headers":[]}', '{"headers":{},"status":700}']) {
          writeFileSync(file, badMetadata);
          expect(auditRenderingStrategy(nextDir, appDir).errors).toEqual(expected);
        }
        const headers = { "X-Fixture": "available" };
        for (const status of [201, 204, 205, 304, 404, 599]) {
          writeFileSync(file, JSON.stringify({ headers, status }));
          expect(auditRenderingStrategy(nextDir, appDir).errors).toEqual(expected);
        }
        for (const status of [undefined, 200]) {
          writeFileSync(file, JSON.stringify({ headers, status }));
          expect(auditRenderingStrategy(nextDir, appDir).errors).toEqual([]);
        }
        writeFileSync(file, goodMetadata);
      }

      const body = join(nextDir, "server/app/api/knowledge-continuum/coverage.body");
      rmSync(body);
      mkdirSync(body);
      expect(auditRenderingStrategy(nextDir, appDir).errors).toEqual([
        "/api/knowledge-continuum/coverage: missing prerendered body artifact",
      ]);
    } finally {
      rmSync(dirname(nextDir), { recursive: true, force: true });
    }
  });

  it("rejects a runtime API missing its module despite a split manifest entry", () => {
    const { nextDir, appDir } = splitTurbopackFixture();
    const route = "api/knowledge-frontier/relation-review";
    rmSync(join(nextDir, "server", "app", route, "route.js"));

    expect(auditRenderingStrategy(nextDir, appDir).errors).toEqual([
      `/${route}: missing server route module`,
    ]);
  });

  it.each(['export const dynamic = "force-dynamic";', "export const revalidate = 0;"])(
    "rejects an on-demand route set to render per request in split output (%s)",
    (config) => {
      const { nextDir, appDir, writeSource } = splitTurbopackFixture();
      const route = "/earth-science/concepts/[slug]";
      writeSource(
        route,
        "page",
        `${config}\nexport function generateStaticParams() { return []; }`
      );

      expect(auditRenderingStrategy(nextDir, appDir).errors).toEqual([
        `${route}: expected empty static params with blocking on-demand generation`,
      ]);
    }
  );

  it("rejects an on-demand article prerendered in split Turbopack output", () => {
    const { nextDir, appDir, writeArtifact, writeSource } = splitTurbopackFixture();
    const route = "/earth-science/concepts/[slug]";
    writeSource(
      route,
      "page",
      'export function generateStaticParams() { if (preview) return [{ slug: "plate-boundaries" }]; return []; }'
    );
    writeArtifact("/earth-science/concepts/plate-boundaries", "page", { withMetadata: true });

    expect(auditRenderingStrategy(nextDir, appDir).errors).toEqual([
      `${route}: expected empty static params, found prerendered pages`,
    ]);
  });

  it("ignores index, independent routes and unrelated HTML in split Turbopack output", () => {
    const { nextDir, appDir, writeArtifact } = splitTurbopackFixture();
    const section = "/earth-science/concepts";
    writeArtifact(section, "page", { withMetadata: true });
    writeArtifact(`${section}/glossary`, "page", { withMetadata: true });
    writeArtifact(`${section}/glossary/sources`, "page", { withMetadata: true });
    writeArtifact(`${section}/notes`, "page");

    const manifestPath = join(nextDir, "app-path-routes-manifest.json");
    const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
    manifest[`${section}/glossary/page`] = `${section}/glossary`;
    writeFileSync(manifestPath, JSON.stringify(manifest));

    expect(auditRenderingStrategy(nextDir, appDir).errors).toEqual([]);
  });

  it.each(["/daily", "/api/daily", "/api/daily/home"])(
    "rejects a cached calendar snapshot at %s",
    (route) => {
      const root = fixture();
      const file = join(root, "prerender-manifest.json");
      const manifest = JSON.parse(readFileSync(file, "utf8"));
      manifest.routes[route] = { initialRevalidateSeconds: 3600 };
      writeFileSync(file, JSON.stringify(manifest));
      expect(auditRenderingStrategy(root).errors.join("\n")).toContain(`${route}: expected`);
    }
  );
});

function splitTurbopackFixture() {
  const root = mkdtempSync(join(tmpdir(), "episteme-rendering-turbopack-"));
  const nextDir = join(root, ".next");
  const appDir = join(root, "app");
  mkdirSync(join(nextDir, "server", "app"), { recursive: true });
  writeFileSync(
    join(nextDir, "prerender-manifest.json"),
    JSON.stringify({ routes: {}, dynamicRoutes: {} })
  );
  writeFileSync(
    join(nextDir, "routes-manifest.json"),
    JSON.stringify({
      headers: [
        {
          source: "/molecules/:path*",
          regex: "^/molecules(?:/((?:[^/]+?)(?:/(?:[^/]+?))*))?(?:/)?$",
          headers: [{ key: "Content-Security-Policy", value: "script-src 'self' 'unsafe-eval'" }],
        },
        {
          source: "/((?!(?:medicine|chemistry|molecules|human-history)(?:/|$)).*)",
          regex: "^(?:/((?!(?:medicine|chemistry|molecules|human-history)(?:/|$)).*))(?:/)?$",
          headers: [{ key: "content-security-policy", value: "script-src 'self' 'unsafe-inline'" }],
        },
      ],
    })
  );

  const routeManifest = {};
  for (const route of [
    "/api/daily/route",
    "/api/daily/home/route",
    "/api/daily/shuffle/route",
    "/api/search/route",
    "/api/knowledge-frontier/route",
    "/api/knowledge-frontier/journeys/route",
    "/api/knowledge-frontier/plan/route",
    "/api/knowledge-frontier/relation-review/route",
    "/api/learning-targets/route",
    "/api/og/route",
  ]) {
    routeManifest[route] = route.replace(/\/route$/, "");
    const serverModule = join(nextDir, "server", "app", `${route.slice(1)}.js`);
    mkdirSync(join(serverModule, ".."), { recursive: true });
    writeFileSync(serverModule, "module");
  }
  writeFileSync(join(nextDir, "app-path-routes-manifest.json"), JSON.stringify(routeManifest));

  const writeSource = (route, kind, source) => {
    const routePath = route === "/" ? "" : route.slice(1);
    const directory = join(appDir, routePath);
    mkdirSync(directory, { recursive: true });
    writeFileSync(join(directory, `${kind}.tsx`), source);
  };
  const writeArtifact = (route, kind, { withMetadata = false } = {}) => {
    const routePath = route === "/" ? "index" : route.slice(1);
    const extension = kind === "route" ? ".body" : ".html";
    const file = join(nextDir, "server", "app", `${routePath}${extension}`);
    mkdirSync(join(file, ".."), { recursive: true });
    writeFileSync(file, "prerendered");
    if (kind === "route") {
      writeFileSync(
        join(nextDir, "server", "app", `${routePath}.meta`),
        JSON.stringify({ status: 200, headers: { "content-type": "application/json" } })
      );
    } else if (withMetadata) {
      writeFileSync(join(nextDir, "server", "app", `${routePath}.meta`), "{}");
    }
  };

  for (const [route, seconds] of [
    ["/", 3600],
    ["/api/knowledge-continuum/spine", 86400],
    ["/api/knowledge-continuum/planner", 86400],
    ["/api/knowledge-continuum/confluences", 86400],
    ["/api/knowledge-continuum/coverage", 86400],
  ]) {
    const kind = route.startsWith("/api/") ? "route" : "page";
    writeSource(route, kind, `export const revalidate = ${seconds};`);
    writeArtifact(route, kind);
  }

  for (const route of ["/knowledge-graph", "/knowledge-summit", "/read/western-philosophy"]) {
    writeArtifact(route, "page");
  }

  for (const route of [
    "/chemistry/concepts/[slug]",
    "/computer-science/concepts/[slug]",
    "/earth-science/concepts/[slug]",
    "/linguistics/sounds-and-signs/[slug]",
    "/medicine/concepts/[slug]",
    "/political-science/concepts/[slug]",
    "/sociology/concepts/[slug]",
    "/psychology/methods/[slug]",
  ]) {
    writeSource(route, "page", "export function generateStaticParams() { return []; }");
    const serverModule = join(nextDir, "server", "app", route.slice(1), "page.js");
    mkdirSync(join(serverModule, ".."), { recursive: true });
    writeFileSync(serverModule, "module");
  }

  // Runtime pages have server modules and no prerendered HTML.
  {
    for (const route of ["search", "daily", "random", "labs"]) {
      const serverModule = join(nextDir, "server", "app", route, "page.js");
      mkdirSync(join(serverModule, ".."), { recursive: true });
      writeFileSync(serverModule, "module");
    }
  }

  for (const [route, kind] of [
    ["/knowledge-confluence/[id]", "page"],
    ["/api/knowledge-confluences/[id]", "route"],
  ]) {
    writeSource(
      route,
      kind,
      "export const dynamicParams = false; export const revalidate = 86400; export function generateStaticParams() { return ids.map((id) => ({ id })); }"
    );
  }

  for (const id of [
    "ai-governance",
    "urban-climate-adaptation",
    "population-ageing",
    "macro-fiscal-governance",
    "public-health-priority",
  ]) {
    writeArtifact(`/knowledge-confluence/${id}`, "page");
    writeArtifact(`/api/knowledge-confluences/${id}`, "route");
  }

  return { nextDir, appDir, writeArtifact, writeSource };
}
