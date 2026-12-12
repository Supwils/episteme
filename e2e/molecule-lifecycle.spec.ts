import { join } from "node:path";
import { expect, test } from "@playwright/test";
import { MOLECULES } from "@/lib/molecules";

const myoglobin = MOLECULES.find((molecule) => molecule.pdbId === "1MBN")!;
// RCSB PDB 1MBN. The fixed response keeps this test independent of external service health.
const structure = join(process.cwd(), "e2e", "fixtures", "myoglobin-1mbn.bcif");

test.use({ launchOptions: { args: ["--enable-unsafe-swiftshader"] } });

test("releases the Mol* interface and graphics context on same-document exits", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  let structureRequests = 0;
  await page.route(/^https:\/\/models\.rcsb\.org\/1mbn\.bcif$/i, async (route) => {
    structureRequests++;
    await route.fulfill({
      path: structure,
      contentType: "application/octet-stream",
      headers: { "access-control-allow-origin": "*" },
    });
  });
  await page.addInitScript(() => {
    const probe = { documentId: Math.random(), viewerKeyupListeners: 0 };
    Reflect.set(window, "__moleculeLifecycleProbe", probe);

    // The root's snapshotted controls register on window, outside the host DOM.
    const watched = new WeakSet<EventListenerOrEventListenerObject>();
    const add = window.addEventListener;
    const remove = window.removeEventListener;
    window.addEventListener = function (
      type: string,
      listener: EventListenerOrEventListenerObject,
      options?: boolean | AddEventListenerOptions
    ) {
      if (
        type === "keyup" &&
        listener &&
        !watched.has(listener) &&
        new Error().stack?.includes("/vendor/molstar/molstar.js")
      ) {
        watched.add(listener);
        probe.viewerKeyupListeners++;
      }
      add.call(this, type, listener, options);
    };
    window.removeEventListener = function (
      type: string,
      listener: EventListenerOrEventListenerObject,
      options?: boolean | EventListenerOptions
    ) {
      if (type === "keyup" && listener && watched.delete(listener)) {
        probe.viewerKeyupListeners--;
      }
      remove.call(this, type, listener, options);
    };
  });

  const readProbe = () =>
    page.evaluate(
      () =>
        Reflect.get(window, "__moleculeLifecycleProbe") as {
          documentId: number;
          viewerKeyupListeners: number;
        }
    );
  const readLayout = () =>
    page.evaluate(() => ({
      viewport: document.querySelector<HTMLMetaElement>('meta[name="viewport"]')?.content,
      position: document.body.style.position,
      overflow: document.body.style.overflow,
    }));

  await page.goto("/molecules");
  const card = page.getByRole("article").filter({
    has: page.getByRole("heading", { name: myoglobin.title, exact: true }),
  });
  const documentId = (await readProbe()).documentId;

  // Leave through a real Next link once, then exercise browser history with the same document.
  await card.getByRole("link", { name: /延伸阅读/ }).click();
  await expect(page).toHaveURL((url) => decodeURIComponent(url.pathname) === myoglobin.relatedHref);
  expect((await readProbe()).documentId).toBe(documentId);

  for (const expanded of [false, true, false]) {
    await page.goBack();
    await expect(page.getByRole("heading", { name: "分子图鉴", level: 1 })).toBeVisible();
    const original = await readLayout();
    const requestsBefore = structureRequests;
    const toggle = card.getByRole("button", { name: /查看 3D 结构|重试/ });
    await toggle.click();
    await expect(toggle).toHaveCount(0);
    expect(structureRequests).toBeGreaterThan(requestsBefore);

    const host = card.getByLabel(myoglobin.title + " 的三维分子结构");
    const canvas = host.locator("canvas");
    await expect(canvas).toBeVisible();
    const detachedHost = await host.evaluateHandle((element) => element);
    const contextState = await canvas.evaluateHandle((element) => {
      const state = { lost: false };
      element.addEventListener("webglcontextlost", () => (state.lost = true), { once: true });
      return state;
    });
    expect((await readProbe()).viewerKeyupListeners).toBeGreaterThan(0);

    try {
      if (expanded) {
        await card.getByTitle("Toggle Expanded Viewport", { exact: true }).click();
        await expect.poll(async () => (await readLayout()).position).toBe("fixed");
        expect((await readLayout()).viewport).toBe(original.viewport);
        expect(
          await page.evaluate(() =>
            Boolean(document.elementFromPoint(innerWidth / 2, 10)?.closest(".msp-layout-expanded"))
          )
        ).toBe(true);
      }

      await page.goForward();
      await expect(page).toHaveURL(
        (url) => decodeURIComponent(url.pathname) === myoglobin.relatedHref
      );
      expect((await readProbe()).documentId).toBe(documentId);
      await expect.poll(async () => (await readProbe()).viewerKeyupListeners).toBe(0);
      await expect
        .poll(() =>
          detachedHost.evaluate((element) => element.isConnected || element.hasChildNodes())
        )
        .toBe(false);
      await expect.poll(() => contextState.evaluate((state) => state.lost)).toBe(true);
      await expect.poll(readLayout).toEqual(original);
    } finally {
      await contextState.dispose();
      await detachedHost.dispose();
    }
  }
  expect(errors).toEqual([]);
});
