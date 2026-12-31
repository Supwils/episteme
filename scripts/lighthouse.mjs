// Run against a production server: `pnpm build && pnpm start`, then `pnpm lighthouse`.
// Route-specific baselines intentionally leave a small variance margin while
// still failing material regressions in score, LCP, TBT, or CLS.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import lighthouse from "lighthouse";
import * as chromeLauncher from "chrome-launcher";
import { chromium } from "@playwright/test";
import { startCompressingProxy } from "./performance/compressing-proxy.mjs";
import {
  LIGHTHOUSE_CONFIRMATION_TRACES,
  LIGHTHOUSE_ROUTE_BUDGETS,
  evaluateLighthouseBudget,
  readLighthouseMetrics,
  shouldConfirmLighthouseBudget,
} from "./performance/lighthouse-budget.mjs";

const UPSTREAM = process.env.LH_BASE || "http://localhost:3000";
const globalMinPerformance = process.env.LH_PERF_MIN ? Number(process.env.LH_PERF_MIN) : undefined;

if (globalMinPerformance !== undefined && !Number.isFinite(globalMinPerformance)) {
  throw new Error("LH_PERF_MIN must be a finite number");
}

// Measure what the CDN serves (see compressing-proxy.mjs); LH_NO_CDN=1 measures
// `next start` as-is.
const proxy = process.env.LH_NO_CDN === "1" ? null : await startCompressingProxy(UPSTREAM);
const BASE = proxy?.base ?? UPSTREAM;

const formatScore = (score) => String(score).padStart(3);
const formatMs = (value) => `${Math.round(value)}ms`.padStart(7);
const formatInp = (value) =>
  value == null || !Number.isFinite(value) ? "    n/a" : formatMs(value);
const violations = [];
let diagnosticSequence = 0;

await withCleanup(checkRoutes, () => proxy?.close());

if (violations.length === 0) {
  console.log("\nPASS: all representative routes are within their performance budgets.");
}

async function checkRoutes() {
  console.log(`Lighthouse @ ${UPSTREAM}${proxy ? " (via CDN-like brotli proxy)" : ""}`);
  if (proxy) await warmUpRoutes();
  console.log(
    `${"route".padEnd(46)} perf  a11y  best  seo      LCP      TBT    CLS      INP  budget`
  );

  for (const budget of LIGHTHOUSE_ROUTE_BUDGETS) {
    let metrics = await measureRoute(budget);
    let routeViolations = evaluateLighthouseBudget(metrics, budget, globalMinPerformance);
    for (
      let confirmation = 1;
      confirmation <= LIGHTHOUSE_CONFIRMATION_TRACES &&
      shouldConfirmLighthouseBudget(metrics, budget, globalMinPerformance);
      confirmation += 1
    ) {
      console.warn(
        `${budget.route}: ${routeViolations.join(", ") || "invalid trace"}; running confirmation trace ${confirmation}`
      );
      metrics = await measureRoute(budget);
      routeViolations = evaluateLighthouseBudget(metrics, budget, globalMinPerformance);
    }
    violations.push(...routeViolations.map((message) => `${budget.route}: ${message}`));

    console.log(
      `${budget.route.padEnd(46)} ${formatScore(metrics.performance)}  ${formatScore(metrics.accessibility)}  ${formatScore(metrics.bestPractices)}  ${formatScore(metrics.seo)}  ${formatMs(metrics.lcpMs)}  ${formatMs(metrics.tbtMs)}  ${metrics.cls.toFixed(3).padStart(5)}  ${formatInp(metrics.inpMs)}  ${routeViolations.length === 0 ? "PASS" : "FAIL"}`
    );
  }

  if (violations.length > 0) {
    console.error(`\nFAIL: ${violations.length} Lighthouse budget violation(s):`);
    for (const violation of violations) console.error(`  - ${violation}`);
    process.exitCode = 1;
  }
}

async function withCleanup(run, cleanup) {
  let result;
  try {
    result = await run();
  } catch (error) {
    try {
      await cleanup();
    } catch (cleanupError) {
      console.warn("Lighthouse cleanup also failed:", cleanupError);
    }
    throw error;
  }
  await cleanup();
  return result;
}

async function measureRoute({ route, throttlingMethod }) {
  const chrome = await chromeLauncher.launch({
    chromeFlags: ["--headless=new", "--no-sandbox", "--disable-dev-shm-usage"],
  });
  return withCleanup(
    async () => {
      const result = await lighthouse(BASE + route, {
        port: chrome.port,
        output: "json",
        logLevel: "error",
        ...(throttlingMethod ? { throttlingMethod } : {}),
      });
      if (!result) throw new Error(`Lighthouse returned no result for ${route}`);
      const metrics = readLighthouseMetrics(result.lhr);
      try {
        await saveDiagnostics(route, result);
      } catch (error) {
        console.warn(`${route}: could not save Lighthouse diagnostics`, error);
      }
      return metrics;
    },
    () => chrome.kill()
  );
}

// Preserve the measured run, including failed confirmations: laptop timings
// cannot identify long tasks that only appear on a Linux CI runner.
async function saveDiagnostics(route, result) {
  const directory = process.env.LH_ARTIFACT_DIR;
  if (!directory) return;
  await mkdir(directory, { recursive: true });
  const name = `${++diagnosticSequence}-${route === "/" ? "home" : route.slice(1).replace(/[/?=]/g, "-")}`;
  await writeFile(join(directory, `${name}.lhr.json`), JSON.stringify(result.lhr));
  if (route.startsWith("/knowledge-graph?")) {
    await writeFile(join(directory, `${name}.trace.json`), JSON.stringify(result.artifacts.Trace));
    await writeFile(
      join(directory, `${name}.scripts.json`),
      JSON.stringify(result.artifacts.Scripts)
    );
  }
}

// One untimed visit per route so the proxy has CDN-quality bodies cached,
// including data fetched after hydration (the graph payload).
async function warmUpRoutes() {
  // System Chrome, like the smoke config: CI never downloads Playwright's own
  // Chromium, so the bundled browser only exists on machines that ran it before.
  const browser = await chromium.launch({ channel: "chrome" });
  await withCleanup(
    async () => {
      const page = await browser.newPage();
      for (const { route } of LIGHTHOUSE_ROUTE_BUDGETS) {
        await page.goto(BASE + route, { waitUntil: "networkidle", timeout: 120_000 });
      }
    },
    () => browser.close()
  );
  // Background max-quality compression of multi-MB bodies takes a few seconds.
  await new Promise((resolve) => setTimeout(resolve, 5000));
}
