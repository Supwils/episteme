import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { getPathMatch } from "next/dist/shared/lib/router/utils/path-match";
import nextConfig from "../../next.config";

function cspFor(pathname: string): string {
  const rule = headers.find((entry) => getPathMatch(entry.source)(pathname));
  const csp = rule?.headers.find((header) => header.key === "Content-Security-Policy")?.value;
  if (!csp) throw new Error(`missing CSP for ${pathname}`);
  return csp;
}

const headers = await nextConfig.headers!();

describe("route-scoped Content-Security-Policy", () => {
  it.each([
    "/",
    "/search",
    "/api/search",
    "/medicine-extra",
    "/chemistry2",
    "/molecules-old/viewer",
    "/human-history",
    "/human-history/timeline",
    "/human-historyish",
    "/MEDICINE-EXTRA",
  ])("applies the default security headers to %s", (pathname) => {
    const matching = headers.filter((rule) => getPathMatch(rule.source)(pathname));
    expect(matching).toHaveLength(1);
    const applied = matching[0]!.headers;
    expect(applied).toEqual(
      expect.arrayContaining([
        { key: "X-Frame-Options", value: "DENY" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
      ])
    );
    const csp = applied.find((header) => header.key === "Content-Security-Policy")!.value;
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).not.toContain("rcsb.org");
    expect(csp).not.toContain("iconify");
  });

  it.each(["medicine", "chemistry", "molecules"])(
    "matches only the dedicated policy for the %s route and its descendants",
    (domain) => {
      for (const pathname of [`/${domain}`, `/${domain}/`, `/${domain}/concepts/article`]) {
        const matching = headers.filter((rule) => getPathMatch(rule.source)(pathname));
        expect(matching).toHaveLength(1);
        expect(matching[0]!.source).toBe(`/${domain}/:path*`);
      }
    }
  );

  it("keeps Iconify off the default policy", () => {
    const csp = cspFor("/");
    expect(csp).not.toContain("iconify");
    expect(csp).not.toContain("unisvg");
    expect(csp).not.toContain("simpleicons");
  });

  // A policy stays with the document across soft navigation, so a script host
  // allowed only on /human-history was blocked for readers arriving by a link.
  it("gives human-history the default policy, with no script host of its own", () => {
    const csp = cspFor("/human-history/timeline");
    expect(csp).toBe(cspFor("/"));
    expect(csp).toMatch(/script-src 'self'(?: 'unsafe-eval')? 'unsafe-inline';/);
  });

  it("keeps Mol* RCSB hosts on molecule routes and Iconify off them", () => {
    const csp = cspFor("/molecules");
    expect(csp).toContain("https://models.rcsb.org");
    expect(csp).not.toContain("iconify");
  });

  it("scopes production eval and third parties to the routes that embed them", () => {
    const child = path.join(
      path.dirname(fileURLToPath(import.meta.url)),
      "csp-production-child.ts"
    );
    const result = spawnSync(process.execPath, ["--import", "tsx", child], {
      cwd: process.cwd(),
      env: { ...process.env, NODE_ENV: "production" },
      encoding: "utf8",
    });
    expect(result.stderr).toBe("");
    expect(result.status).toBe(0);
    const report = JSON.parse(result.stdout) as Record<
      string,
      {
        eval: boolean;
        rcsb: boolean;
        iconify: boolean;
        scriptHost: boolean;
        blobWorker: boolean;
      }
    >;
    for (const name of ["home", "search", "medicineExtra", "history"]) {
      expect(report[name]).toMatchObject({
        eval: false,
        rcsb: false,
        iconify: false,
        scriptHost: false,
        blobWorker: true,
      });
    }
    for (const name of ["medicine", "chemistry", "molecules"]) {
      expect(report[name]).toMatchObject({
        eval: true,
        rcsb: true,
        iconify: false,
        scriptHost: false,
        blobWorker: true,
      });
    }
  });

  it("loads no external script from the human-history layout", () => {
    const layout = readFileSync("app/human-history/layout.tsx", "utf-8");
    expect(layout).not.toContain("next/script");
    expect(layout).not.toMatch(/<script/i);
    expect(layout).not.toContain("iconify");
  });
});
