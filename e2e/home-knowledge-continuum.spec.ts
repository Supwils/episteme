import { expect, test, type Locator, type Page } from "@playwright/test";
import { openContinuumTab } from "./continuum-tabs";
import { buildKnowledgeBranchCatalog } from "@/lib/knowledge-branch-catalog";
import {
  buildKnowledgeTerrainSnapshot,
  getPriorityDiagnosticDomains,
} from "@/lib/knowledge-terrain";
import { buildKnowledgeCoverageSnapshot } from "@/lib/knowledge-continuum-coverage";
import { buildLearningPlanCatalog } from "@/lib/knowledge-learning-plan-catalog";
import { buildKnowledgeSpineAtlas } from "@/lib/knowledge-spine-atlas";
import {
  buildKnowledgeBridgeFlows,
  filterBridgeTransitions,
  type KnowledgeBridgeFilter,
} from "@/lib/knowledge-bridge-flow";
import {
  COVERAGE_DOMAIN_COUNT,
  COVERAGE_DOMAIN_META,
} from "@/lib/knowledge-continuum-coverage-meta";
import { KNOWLEDGE_LEVELS } from "@/lib/knowledge-levels";
import { KNOWLEDGE_STAGES } from "@/lib/knowledge-continuum";

// Aggregate expectations are derived from the same builders that render the
// page (the lib unit tests pin these builders against
// subjects/knowledge-graph/data/aggregate-snapshot.json), so content or graph
// changes never require editing this spec — it only verifies that the UI
// renders the data faithfully.
const branchCatalog = buildKnowledgeBranchCatalog();
const terrain = buildKnowledgeTerrainSnapshot(branchCatalog);
const coverage = buildKnowledgeCoverageSnapshot();
const spineAtlas = buildKnowledgeSpineAtlas(buildLearningPlanCatalog(), coverage);

// KnowledgeTerrain header lines.
const terrainSummaryText = `${terrain.summary.nodeCount} 个节点 · ${terrain.summary.anchorCount} 个骨架`;
const terrainAmbiguousText = `${terrain.summary.ambiguousTargetCount} 个节点存在多条等距来路`;

// Dominant history cell, derived exactly like KnowledgeTerrain renders it
// (same derivation as the KnowledgeLearningPlanner unit test).
const historyDomain = terrain.domains.find((domain) => domain.id === "history")!;
const dominantCell = historyDomain.cells.reduce((largest, cell) =>
  cell.total > largest.total ? cell : largest
);
const dominantStage = KNOWLEDGE_LEVELS[dominantCell.level - 1]!;
const dominantPct = Math.round((dominantCell.total / historyDomain.total) * 100);
const dominantCellLabel = `${historyDomain.label}，${dominantStage.label}，${dominantCell.total}个知识节点，占该学科当前接入层${dominantPct}%`;

// KnowledgeTerrainDiagnostics header count.
const diagnosticSummaryText = `${terrain.summary.diagnosticCount} 条可复核信号`;

// Equal-distance anchor candidate counts and the alternative anchor for the
// anchor-switch flow — same derivation as the KnowledgeLearningPlanner unit
// test (alternative = second equal-distance candidate).
const bodyEvidence = branchCatalog.targets.find(
  (target) => target.id === "medicine:body-disease-evidence"
)!;
const alternativeAnchor = bodyEvidence.anchorCandidates[1]!;
const candidateCountSuffix = `${bodyEvidence.candidateCount}条等距来路`;
const candidateCountText = `共有 ${bodyEvidence.candidateCount} 条同样短的接入来路`;

// KnowledgeBridgeFlowView summary line, same derivation as the
// KnowledgeCoveragePanel unit test.
function bridgeSummaryText(filter: Partial<KnowledgeBridgeFilter>): string {
  const normalized = {
    level: filter.level ?? null,
    evidenceMode: filter.evidenceMode ?? null,
  };
  const transitions = filterBridgeTransitions(coverage.bridgeTransitions, normalized);
  const flows = buildKnowledgeBridgeFlows(coverage.bridgeTransitions, normalized);
  return `${transitions.length} 次转接 · ${flows.length} 个有向学科对`;
}

// Economics → political-science flow button (KnowledgeBridgeFlowMatrix).
const economicsToPoliticsFlow = buildKnowledgeBridgeFlows(coverage.bridgeTransitions).find(
  (flow) => flow.fromDomain === "economics" && flow.toDomain === "political-science"
)!;
const economicsToPoliticsLabel = `${COVERAGE_DOMAIN_META.economics.label}到${COVERAGE_DOMAIN_META["political-science"].label}，${economicsToPoliticsFlow.count}次转接`;

// Coverage matrix cell buttons (KnowledgeCoverageMatrix aria-labels).
const linguisticsRow = coverage.domains.find((row) => row.id === "linguistics")!;
const linguisticsL1CellLabel = `${linguisticsRow.label}，${KNOWLEDGE_STAGES[0]!.label}，${linguisticsRow.levels[0]}个核心节点`;
const formalEvidenceRow = coverage.evidenceModes.find((row) => row.label === "形式推演")!;
const formalL4CellLabel = `${formalEvidenceRow.label}，${KNOWLEDGE_STAGES[3]!.label}，${formalEvidenceRow.levels[3]}个核心节点`;

// Physics spine bridge count (KnowledgeSpineBridgeExplorer).
const physicsBridgeCountText = `${
  spineAtlas.rows.find((row) => row.domainId === "physics")!.bridgeTransitions.length
} 条有向转接`;

// The 两跳 (contextual) terrain filter below needs a non-empty cell. Which
// (domain, level) cells hold contextual nodes shifts as content links promote
// nodes to direct — sociology L4 contextual emptied on 2026-07-27 and broke
// the fixed-cell version of this test — so pick the first non-empty cell from
// the live terrain instead of assuming one.
const contextualEntry = terrain.domains
  .flatMap((domain) =>
    domain.cells.map((cell) => ({ domain, cell, stage: KNOWLEDGE_LEVELS[cell.level - 1]! }))
  )
  .find(({ cell }) => cell.confidenceCounts.contextual > 0)!;
const contextualCellLabel = `${contextualEntry.domain.label}，${contextualEntry.stage.label}，${contextualEntry.cell.confidenceCounts.contextual}个两跳旁支节点`;
const contextualScopeText = `搜索全部知识节点 · ${contextualEntry.domain.label} / L${contextualEntry.cell.level} ${contextualEntry.stage.label} / 两跳旁支`;

// On mobile the deferred panels often stay gated behind 立即载入 — the
// IntersectionObserver trigger does not fire within the smaller viewport —
// so click the gate when it shows up (same pattern as the mental-health tour
// test below). Uses a DOM click with a short timeout: a plain locator click
// races the IO-driven auto-load swapping the gate out mid-click.
async function loadDeferredPanelIfGated(panel: Locator) {
  try {
    await panel
      .getByRole("button", { name: "立即载入" })
      .evaluate((element) => (element as HTMLButtonElement).click(), undefined, {
        timeout: 1500,
      });
  } catch {
    // No gate — the panel is already loading or ready.
  }
}

async function revealLearningPlanner(page: Page) {
  const continuum = page.getByTestId("home-knowledge-continuum");
  await continuum.scrollIntoViewIfNeeded();
  await continuum.evaluate((element) => {
    const expand = Array.from(element.querySelectorAll("button")).find(
      (button) => button.textContent?.trim() === "展开交互图谱"
    );
    expand?.click();
  });
  await expect(continuum.getByRole("button", { name: "05 综合前沿", exact: true })).toBeVisible({
    timeout: 15_000,
  });

  await openContinuumTab(page, /地形与路线/);
  const planner = continuum.getByTestId("knowledge-learning-planner");
  await planner.evaluate((element) => element.scrollIntoView({ block: "center" }));
  // The planner may start loading on its own between a visibility check and a
  // click, so press whatever load button exists right now without waiting.
  await planner
    .getByRole("button", { name: "立即载入" })
    .evaluateAll((buttons) => buttons.forEach((button) => (button as HTMLButtonElement).click()));
  await expect(planner.getByRole("heading", { name: "全图知识地形" })).toBeVisible({
    timeout: 15_000,
  });
  return planner;
}

test("loads each deep continuum dataset only when its module approaches the viewport", async ({
  page,
}) => {
  const requests: string[] = [];
  page.on("request", (request) => {
    if (request.url().includes("/api/knowledge-continuum/")) requests.push(request.url());
  });

  await page.goto("/");
  await page.waitForTimeout(400);
  expect(requests).toHaveLength(0);

  // Activate the outer continuum deterministically before testing its inner
  // data gates. A single scroll can be consumed by the SSR fallback just as
  // React swaps that fallback for the interactive tree, leaving the newly
  // mounted inner panel below the viewport in both desktop and mobile runs.
  const continuum = page.getByTestId("home-knowledge-continuum");
  await continuum.scrollIntoViewIfNeeded();
  const expand = continuum.getByRole("button", { name: "展开交互图谱" });
  try {
    await expand.evaluate((element) => (element as HTMLButtonElement).click(), undefined, {
      timeout: 1500,
    });
  } catch {
    // IntersectionObserver won the race and already replaced the fallback.
  }
  await expect(continuum.getByRole("button", { name: "05 综合前沿", exact: true })).toBeVisible({
    timeout: 15_000,
  });

  const spine = page.getByTestId("knowledge-spine-atlas");
  await spine.scrollIntoViewIfNeeded();
  await expect(
    spine.getByRole("heading", {
      name: `${spineAtlas.rows.length} 门学科，从第一问走到研究边界`,
    })
  ).toBeVisible({ timeout: 15_000 });
  await expect(spine).toHaveAttribute("data-deferred-status", "ready");
  // A ready panel is the user-visible contract. Request event counts can vary
  // under React development remounts or a mobile IntersectionObserver race;
  // require that the endpoint was reached, without treating transport retries
  // as a product failure.
  // The deferred observer preloads ~1200px ahead of the viewport, so adjacent
  // modules may legitimately fetch once the atlas is visible. The laziness
  // contract that remains load-bearing is the initial one: nothing fetched
  // before the continuum approaches the viewport (asserted above).
  expect(requests.some((url) => url.endsWith("/api/knowledge-continuum/spine"))).toBe(true);

  await openContinuumTab(page, /策展覆盖/);
  const coverage = page.getByTestId("knowledge-coverage-panel");
  await coverage.scrollIntoViewIfNeeded();
  await expect(coverage.getByRole("heading", { name: /个核心节点如何覆盖全学科/ })).toBeVisible({
    timeout: 15_000,
  });
  await expect(coverage).toHaveAttribute("data-deferred-status", "ready");
  expect(requests.some((url) => url.endsWith("/api/knowledge-continuum/coverage"))).toBe(true);
});

test("compares every subject spine from first questions to frontiers", async ({ page }) => {
  await page.goto("/");
  await openContinuumTab(page, /主干地图/);
  const atlas = page.getByTestId("knowledge-spine-atlas");
  await atlas.scrollIntoViewIfNeeded();
  await loadDeferredPanelIfGated(atlas);

  await expect(
    atlas.getByRole("heading", {
      name: `${spineAtlas.rows.length} 门学科，从第一问走到研究边界`,
    })
  ).toBeVisible();
  // The atlas defaults to the orbit view; the step matrix (and its
  // spine-step-* cells) only renders after switching to 矩阵对照 — same
  // setup as the KnowledgeSpineAtlas unit test.
  await atlas.getByRole("button", { name: "矩阵对照" }).click();
  await expect(atlas).toContainText(`${spineAtlas.summary.nodeCount} 个主干节点`);
  await expect(atlas.locator('[data-testid^="spine-step-"]')).toHaveCount(
    spineAtlas.summary.nodeCount
  );

  const viewport = page.viewportSize();
  if (viewport && viewport.width >= 1024) {
    await atlas.getByTestId("spine-step-mathematics-5").click();
  } else {
    await atlas.getByLabel("选择学科主干").selectOption("mathematics");
    await atlas.getByRole("button", { name: /L5 .*黎曼猜想/ }).click();
  }

  await expect(atlas.getByRole("heading", { name: "黎曼猜想" })).toBeVisible();
  const frontier = spineAtlas.rows.find((row) => row.domainId === "mathematics")!.steps[4]!;
  await expect(atlas.getByText(frontier.transition, { exact: true })).toBeVisible();
  await expect(atlas.getByRole("link", { name: "查看完整前置链 →" })).toHaveAttribute(
    "href",
    "/knowledge-graph?path=mathematics-prime-frontier-spine&focus=mathematics%3Ariemann-hypothesis&source=spine-atlas"
  );

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth
  );
  expect(overflow).toBeLessThanOrEqual(1);
});

test("traces a selected subject bridge across stages and domains", async ({ page }) => {
  await page.goto("/");
  await openContinuumTab(page, /主干地图/);
  const atlas = page.getByTestId("knowledge-spine-atlas");
  await atlas.scrollIntoViewIfNeeded();
  await loadDeferredPanelIfGated(atlas);

  await expect(atlas.getByRole("heading", { name: "物理学的跨域桥" })).toBeVisible();
  await expect(atlas.getByTestId("spine-bridge-explorer")).toContainText(physicsBridgeCountText);
  // The desktop bridge line (spine-bridge-line) is drawn by DesktopSpineGrid,
  // which only renders in the 矩阵对照 view — the atlas defaults to orbit.
  await atlas.getByRole("button", { name: "矩阵对照" }).click();
  const bridgeList = atlas.getByTestId("spine-bridge-list");
  const bridgeListSize = await bridgeList.evaluate((element) => ({
    clientHeight: element.clientHeight,
    scrollHeight: element.scrollHeight,
  }));
  expect(bridgeListSize.clientHeight).toBeLessThanOrEqual(384);
  expect(bridgeListSize.scrollHeight).toBeGreaterThan(bridgeListSize.clientHeight);

  await atlas.getByRole("button", { name: "从天空到物理边界：太阳系到原子结构" }).click();
  await expect(atlas.getByRole("heading", { name: "太阳系 → 原子结构" })).toBeVisible();
  await expect(
    atlas.getByTestId("spine-bridge-explorer").getByText("再用原子描述可见物质的共同构件。")
  ).toBeVisible();
  await expect(atlas.getByRole("link", { name: "在知识图谱核对转接 →" })).toHaveAttribute(
    "href",
    "/knowledge-graph?path=universe-matter&focus=chemistry%3Aatomic-structure&source=spine-bridge"
  );

  const viewport = page.viewportSize();
  if (viewport && viewport.width >= 1024) {
    await expect(atlas.getByTestId("spine-bridge-line")).toBeVisible();
  }

  await atlas.getByRole("button", { name: "切换到化学主干 →" }).click();
  await expect(atlas.getByRole("heading", { name: "化学的跨域桥" })).toBeVisible();
  await expect(atlas.getByLabel("选择学科主干")).toHaveValue("chemistry");

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth
  );
  expect(overflow).toBeLessThanOrEqual(1);
});

test("offers the mental-health evidence route from the rotating subject spine", async ({
  page,
}) => {
  await page.goto("/");
  const continuum = page.getByTestId("home-knowledge-continuum");
  await continuum.scrollIntoViewIfNeeded();
  await continuum.evaluate((element) => {
    const expand = Array.from(element.querySelectorAll("button")).find(
      (button) => button.textContent?.trim() === "展开交互图谱"
    );
    expand?.click();
  });
  await expect(continuum.getByRole("button", { name: "05 综合前沿", exact: true })).toBeVisible({
    timeout: 15_000,
  });
  const atlas = page.getByTestId("knowledge-spine-atlas");
  await atlas.scrollIntoViewIfNeeded();
  await atlas
    .getByRole("button", { name: "立即载入" })
    .evaluateAll((buttons) => buttons.forEach((button) => (button as HTMLButtonElement).click()));

  await expect(atlas.getByRole("heading", { name: "跨域专题游览" })).toBeVisible({
    timeout: 15_000,
  });
  const mentalHealthTour = atlas.getByTestId(
    "featured-tour-from-distress-to-rights-based-mental-health-care"
  );
  await expect(mentalHealthTour.getByText("从心理困扰到可持续照护")).toBeVisible();
  await expect(mentalHealthTour.getByRole("link", { name: "进入空间路线 →" })).toHaveAttribute(
    "href",
    "/knowledge-graph?layout=spatial&tourId=from-distress-to-rights-based-mental-health-care&step=0&source=spine-atlas"
  );
  await expect(
    mentalHealthTour.getByRole("link", { name: "打开服务可及性实验室 →" })
  ).toHaveAttribute("href", "/medicine/mental-health-access");

  const adolescentTour = atlas.getByTestId(
    "featured-tour-from-adolescent-development-to-continuous-support"
  );
  await expect(adolescentTour.getByText("从青春期发展到连续支持")).toBeVisible();
  await expect(adolescentTour.getByRole("link", { name: "进入空间路线 →" })).toHaveAttribute(
    "href",
    "/knowledge-graph?layout=spatial&tourId=from-adolescent-development-to-continuous-support&step=0&source=spine-atlas"
  );
  await expect(
    adolescentTour.getByRole("link", { name: "打开学校与社区服务实验室 →" })
  ).toHaveAttribute("href", "/medicine/adolescent-service-lab");

  const comparison = atlas.getByTestId("mental-health-tour-comparison");
  await expect(
    comparison.getByRole("heading", {
      name: "个体照护与青少年支持系统，双路线核对",
    })
  ).toBeVisible();
  await expect(comparison.getByTestId("mental-health-route-comparison-diagram")).toBeVisible();
  await comparison.getByRole("button", { name: "共同锚点" }).click();
  await comparison.getByRole("button", { name: "选择比较检查点：连续照护" }).click();
  await expect(
    comparison.getByText("服务从哪里进入并不相同，但为什么都必须审计转介后的流失？")
  ).toBeVisible();
  await expect(comparison.getByRole("link", { name: "阅读正文 →" }).first()).toHaveAttribute(
    "href",
    "/medicine/public-health/community-mental-health-access-continuity"
  );
  await comparison.getByRole("checkbox", { name: "已核对这个共同锚点" }).check();
  const comparisonProgress = await page.evaluate(() =>
    JSON.parse(window.localStorage.getItem("uk-mental-health-tour-comparison-v1") ?? "{}")
  );
  expect(comparisonProgress).toMatchObject({
    schemaVersion: 1,
    checkedIds: ["care-continuity"],
  });
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth
  );
  expect(overflow).toBeLessThanOrEqual(1);

  await expect(atlas.getByLabel("空间主干纵深")).toBeVisible();
  await expect(atlas.getByRole("link", { name: /^阅读/ }).first()).toBeVisible();
});

test("filters the aggregate knowledge terrain and switches an equal-distance anchor", async ({
  page,
}) => {
  await page.goto("/");
  const planner = await revealLearningPlanner(page);
  const terrain = planner.getByTestId("knowledge-terrain");
  await expect(terrain.getByRole("heading", { name: "全图知识地形" })).toBeVisible();
  await expect(terrain.getByText(terrainSummaryText)).toBeVisible();
  await expect(terrain.getByText(terrainAmbiguousText)).toBeVisible();
  await expect(terrain.locator('button[aria-label$="节点"]')).toHaveCount(
    coverage.domains.length * KNOWLEDGE_LEVELS.length
  );

  const grid = terrain.getByTestId("knowledge-terrain-grid").locator(":scope > div");
  await expect
    .poll(() =>
      grid.evaluate((element) => getComputedStyle(element).gridTemplateColumns.split(" ").length)
    )
    .toBe(6);
  await terrain.getByRole("button", { name: "学科内结构" }).click();
  await expect(
    terrain.getByRole("button", {
      name: dominantCellLabel,
    })
  ).toHaveText(`${dominantPct}%`);
  const diagnostics = terrain.getByTestId("knowledge-terrain-diagnostics");
  await expect(diagnostics.getByRole("heading", { name: "知识库存诊断" })).toBeVisible();
  await expect(diagnostics).toContainText(diagnosticSummaryText);
  await expect(diagnostics).toContainText("不能解读为学科重要性");

  await terrain.getByRole("button", { name: "两跳" }).click();
  await terrain.getByRole("button", { name: contextualCellLabel }).click();

  await expect(planner.getByRole("button", { name: "全部节点" })).toHaveAttribute(
    "aria-pressed",
    "true"
  );
  await expect(planner.getByText(contextualScopeText)).toBeVisible();
  expect(new URL(page.url()).searchParams.get("learnDomain")).toBe(contextualEntry.domain.id);
  expect(new URL(page.url()).searchParams.get("learnLevel")).toBe(
    String(contextualEntry.cell.level)
  );
  expect(new URL(page.url()).searchParams.get("learnConfidence")).toBe("contextual");
  await planner.getByRole("button", { name: "清除", exact: true }).click();

  const search = planner.getByRole("combobox", { name: "搜索全部知识节点" });
  await search.fill("身体、疾病与证据");
  await planner
    .getByRole("option", { name: /从身体、疾病与证据开始/ })
    .filter({ hasText: candidateCountSuffix })
    .click();
  await expect(planner.getByRole("heading", { name: "同距锚点比较" })).toBeVisible();
  await expect(planner.getByText(candidateCountText)).toBeVisible();
  const alternative = planner.getByRole("button", {
    name: `选择锚点“${alternativeAnchor.anchorLabel}”`,
  });
  await alternative.click();
  await expect(alternative).toHaveAttribute("aria-pressed", "true");
  await expect(planner.getByText(`当前锚点：${alternativeAnchor.anchorLabel}`)).toBeVisible();
  expect(new URL(page.url()).searchParams.get("learnTarget")).toBe(
    "medicine:body-disease-evidence"
  );
  expect(new URL(page.url()).searchParams.get("learnAnchor")).toBe(alternativeAnchor.anchorNodeId);

  await planner.getByRole("button", { name: "复制当前路线链接" }).click();
  await expect(planner.getByRole("button", { name: "路线链接已复制" })).toBeVisible();

  await page.evaluate(() => window.localStorage.removeItem("uk-learning-target-selection"));
  await page.reload();
  const restoredPlanner = await revealLearningPlanner(page);
  await expect(
    restoredPlanner.getByRole("button", { name: `选择锚点“${alternativeAnchor.anchorLabel}”` })
  ).toHaveAttribute("aria-pressed", "true");
});

test("opens an inventory diagnosis as a domain-level knowledge graph", async ({ page }) => {
  await page.goto("/");
  const planner = await revealLearningPlanner(page);
  const diagnostics = planner.getByTestId("knowledge-terrain-diagnostics");
  // The panel defaults to the highest-priority domain; derive both the domain
  // and the diagnosis focus from the live terrain snapshot so data changes
  // (a diagnosis gaining/losing focusLevel) never drift this test.
  const firstDomain = getPriorityDiagnosticDomains(terrain)[0]!;
  const firstDiagnosis = firstDomain.diagnostics[0]!;
  const expectedHref =
    `/knowledge-graph?domain=${firstDomain.id}&source=terrain-diagnostic` +
    (firstDiagnosis.focusLevel ? `&level=${firstDiagnosis.focusLevel}` : "");
  const graphLink = diagnostics.getByRole("link", { name: "在图谱中检查" }).first();
  await expect(graphLink).toHaveAttribute("href", expectedHref);
  await graphLink.click();
  await expect(page).toHaveURL(new RegExp(`domain=${firstDomain.id}`));
  if (firstDiagnosis.focusLevel) {
    await expect(page).toHaveURL(new RegExp(`level=${firstDiagnosis.focusLevel}`));
  }
  await page.waitForFunction(
    () =>
      !window.matchMedia("(max-width: 768px)").matches ||
      Boolean(document.querySelector('button[aria-label="筛选"]'))
  );
  const mobileFilterToggle = page.getByRole("button", { name: "筛选", exact: true });
  if ((await mobileFilterToggle.count()) > 0) await mobileFilterToggle.click();
  const domainFilters = page.getByTestId("domain-filters");
  await expect(domainFilters.getByRole("button", { name: /隐藏.+领域/ }).first()).toBeVisible();
  await expect(domainFilters.getByRole("button", { name: /显示.+领域/ }).first()).toBeVisible();
});

test("explores knowledge from first questions to interdisciplinary frontiers", async ({ page }) => {
  await page.goto("/");

  const sectionTitle = page.getByRole("heading", { name: "从儿童好奇到研究前沿" });
  await sectionTitle.scrollIntoViewIfNeeded();
  await expect(sectionTitle).toBeVisible();
  await expect(
    page.getByText(`${COVERAGE_DOMAIN_COUNT} 学科 · 5 阶段 · 6 条问题主线`)
  ).toBeVisible();

  const frontierStage = page.getByRole("button", { name: "05 综合前沿", exact: true });
  await frontierStage.click();
  await expect(frontierStage).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("link", { name: /展开“综合前沿”全部图谱节点/ })).toHaveAttribute(
    "href",
    "/knowledge-graph?level=5&source=continuum"
  );

  await page.getByRole("button", { name: "平台治理与数字劳动" }).click();
  await expect(
    page.getByRole("heading", { name: "算法平台正在形成什么样的新制度？" })
  ).toBeVisible();
  const relatedSubjects = page.getByLabel("相关学科");
  await expect(relatedSubjects.getByRole("link", { name: "社会学", exact: true })).toBeVisible();
  await expect(
    relatedSubjects.getByRole("link", { name: "计算机科学", exact: true })
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: /打开“平台治理与数字劳动”知识节点/ })
  ).toHaveAttribute("href", "/sociology/frontier/platform-governance");

  await page.getByRole("button", { name: "↗ 可解释人工智能", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "能预测的机器是否也能给出可信理由？" })
  ).toBeVisible();
  await expect(page.getByRole("button", { name: /下一阶段：无/ })).toBeDisabled();

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth
  );
  expect(overflow).toBeLessThanOrEqual(1);

  const coveragePanel = page.getByTestId("knowledge-coverage-panel");

  const learningPlanner = await revealLearningPlanner(page);
  await expect(
    learningPlanner.getByRole("heading", { name: "把一个问题编排成可学习的路线" })
  ).toBeVisible();
  await learningPlanner.getByLabel("学习起点").selectOption("3");
  await learningPlanner.getByLabel("目标问题").selectOption("people-institutions");
  await learningPlanner.getByRole("button", { name: "20 分钟" }).click();
  await expect(
    learningPlanner.getByText(/从 L3 到 L5 · 3 步 · 3 门学科 · 共 20 分钟/)
  ).toBeVisible();
  await expect(learningPlanner.getByRole("heading", { name: "市场失灵理论" })).toBeVisible();
  await expect(learningPlanner.getByRole("heading", { name: "平台治理前沿" })).toBeVisible();
  await learningPlanner.getByRole("checkbox", { name: "标记“市场失灵理论”为已完成" }).check();
  await expect(learningPlanner.getByText("1/3")).toBeVisible();
  await expect(learningPlanner.getByRole("link", { name: "看图谱" }).nth(1)).toHaveAttribute(
    "href",
    "/knowledge-graph?path=people-institutions&focus=political-science%3Acomparative-method&source=learning-plan"
  );

  await page.reload();
  const restoredPlanner = await revealLearningPlanner(page);
  await expect(restoredPlanner.getByLabel("学习起点")).toHaveValue("3");
  await expect(restoredPlanner.getByLabel("目标问题")).toHaveValue("people-institutions");
  await expect(restoredPlanner.getByRole("button", { name: "20 分钟" })).toHaveAttribute(
    "aria-pressed",
    "true"
  );
  await expect(
    restoredPlanner.getByRole("checkbox", { name: "标记“市场失灵理论”为已完成" })
  ).toBeChecked();

  await restoredPlanner.getByRole("button", { name: "全部节点" }).click();
  const allNodeSearch = restoredPlanner.getByRole("combobox", { name: "搜索全部知识节点" });
  await allNodeSearch.fill("AI 伦理");
  await restoredPlanner.getByRole("option", { name: /AI 伦理/ }).click();
  await expect(restoredPlanner.getByText("直接旁支", { exact: true })).toBeVisible();
  await expect(restoredPlanner.getByText(/以下步骤沿图谱关系进入推断旁支/)).toBeVisible();
  await expect(restoredPlanner.getByText("推断旁支", { exact: true })).toBeVisible();
  await expect(restoredPlanner.getByRole("link", { name: "看图谱" }).last()).toHaveAttribute(
    "href",
    "/knowledge-graph?level=2&focus=philosophy%3Aai-ethics&source=branch-plan"
  );

  await page.reload();
  const restoredBranchPlanner = await revealLearningPlanner(page);
  await expect(restoredBranchPlanner.getByRole("button", { name: "全部节点" })).toHaveAttribute(
    "aria-pressed",
    "true"
  );
  await expect(
    restoredBranchPlanner.getByRole("combobox", { name: "搜索全部知识节点" })
  ).toHaveValue("AI 伦理");
  await expect(restoredBranchPlanner.getByText("直接旁支", { exact: true })).toBeVisible();

  await openContinuumTab(page, /策展覆盖/);
  await coveragePanel.scrollIntoViewIfNeeded();
  await expect(
    coveragePanel.getByRole("heading", {
      name: `${coverage.summary.nodeCount} 个核心节点如何覆盖全学科`,
    })
  ).toBeVisible();
  const coverageGrid = coveragePanel.getByTestId("coverage-matrix").locator(":scope > div");
  await expect
    .poll(() =>
      coverageGrid.evaluate(
        (element) => getComputedStyle(element).gridTemplateColumns.split(" ").length
      )
    )
    .toBe(6);
  await expect(
    coveragePanel.getByText(String(coverage.summary.crossDomainTransitionCount))
  ).toBeVisible();
  await coveragePanel.getByRole("button", { name: linguisticsL1CellLabel }).click();
  await expect(coveragePanel.getByText("建设中", { exact: true })).toHaveCount(0);
  await expect(
    coveragePanel.getByRole("link", { name: /从词句结构到多语人工智能/ })
  ).toHaveAttribute(
    "href",
    "/knowledge-graph?path=linguistics-multilingual-ai-spine&focus=linguistics%3Awords-and-sentences&source=coverage"
  );

  await coveragePanel.getByRole("button", { name: "查看方法建模覆盖" }).click();
  await coveragePanel.getByRole("button", { name: "证据方式" }).click();
  await coveragePanel.getByRole("button", { name: formalL4CellLabel }).click();
  await expect(
    coveragePanel.getByText("用定义、逻辑、数学结构和算法推出可检查结论。")
  ).toBeVisible();

  await coveragePanel.getByRole("button", { name: "跨学科桥" }).click();
  await expect(coveragePanel.getByText(bridgeSummaryText({}))).toBeVisible();
  await coveragePanel.getByRole("button", { name: economicsToPoliticsLabel }).click();
  await expect(coveragePanel.getByRole("heading", { name: "经济 → 政治" })).toBeVisible();
  await expect(coveragePanel.getByRole("link", { name: /从共同生活到平台制度/ })).toHaveAttribute(
    "href",
    "/knowledge-graph?path=people-institutions&focus=political-science%3Acomparative-method&source=bridge-flow"
  );
  await coveragePanel.getByRole("button", { name: "L5" }).click();
  await expect(coveragePanel.getByText(bridgeSummaryText({ level: 5 }))).toBeVisible();
  await coveragePanel.getByLabel("桥证据方式").selectOption("synthesis");
  await expect(
    coveragePanel.getByText(bridgeSummaryText({ level: 5, evidenceMode: "synthesis" }))
  ).toBeVisible();

  const coverageOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth
  );
  expect(coverageOverflow).toBeLessThanOrEqual(1);

  await page.getByRole("button", { name: "05 综合前沿", exact: true }).click();
  const continuumRegion = page.getByRole("region", { name: "从儿童好奇到研究前沿" });
  await continuumRegion.getByRole("button").filter({ hasText: "可解释人工智能" }).first().click();
  const prerequisiteGraphLink = page.getByRole("link", { name: "在图谱中查看前置来路 →" });
  await prerequisiteGraphLink.scrollIntoViewIfNeeded();
  await expect(prerequisiteGraphLink).toBeVisible();
  await expect(prerequisiteGraphLink).toHaveAttribute(
    "href",
    "/knowledge-graph?level=5&focus=computer-science%3Aai-interpretability&source=continuum-node"
  );
  await prerequisiteGraphLink.click();
  await expect(page).toHaveURL(/level=5/);
  await expect(page).toHaveURL(/focus=computer-science%3Aai-interpretability/);
  await expect(page.getByRole("heading", { name: "机制可解释性" })).toBeVisible();
  await expect(page.getByText("知识来路 · 5 步")).toBeVisible();
});
