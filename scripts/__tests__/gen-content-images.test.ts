import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import {
  mkdtempSync,
  mkdirSync,
  readFileSync,
  rmSync,
  statSync,
  utimesSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import sharp from "sharp";
import { afterEach, expect, it } from "vitest";

const require = createRequire(import.meta.url);
const generator = resolve("scripts/gen-content-images.ts");
const audit = resolve("scripts/audit-image-rights.ts");
const loader = pathToFileURL(require.resolve("tsx")).href;
const directories: string[] = [];

afterEach(() => {
  for (const directory of directories.splice(0))
    rmSync(directory, { recursive: true, force: true });
});

function generate(root: string) {
  const result = spawnSync(process.execPath, ["--import", loader, generator], {
    cwd: root,
    encoding: "utf8",
    env: { ...process.env, TSX_DISABLE_CACHE: "1" },
  });
  expect(result.status, result.stderr).toBe(0);
  return JSON.parse(readFileSync(join(root, "public/images/manifest.json"), "utf8"));
}

async function imageFixture() {
  const root = mkdtempSync(join(tmpdir(), "episteme-image-generation-"));
  directories.push(root);
  const source = join(root, "content-assets/images");
  mkdirSync(source, { recursive: true });
  const rightsPath = join(source, "sample.json");
  const rights = {
    title: "原题",
    author: "作者",
    sourceUrl: "https://example.org/image",
    license: "public-domain",
    attribution: "原署名",
    provenance: "原图",
  };
  writeFileSync(rightsPath, JSON.stringify(rights));
  await sharp({ create: { width: 1280, height: 720, channels: 3, background: "#335577" } })
    .png()
    .toFile(join(source, "sample.src.png"));
  const first = generate(root);
  const variantPath = join(root, "public/images", first.sample.variants[0].file);
  const bytes = readFileSync(variantPath);
  const modified = statSync(variantPath).mtimeMs;
  return { root, source, rights, rightsPath, first, variantPath, bytes, modified };
}

it("refreshes rights metadata and removes an old attribution without re-encoding fresh variants", async () => {
  const { root, rights, rightsPath, variantPath, bytes, modified } = await imageFixture();

  writeFileSync(
    rightsPath,
    JSON.stringify({ ...rights, title: "更正题名", attribution: "更正署名" })
  );
  const updated = generate(root);
  expect(updated.sample).toMatchObject({ title: "更正题名", attribution: "更正署名" });
  expect(readFileSync(variantPath)).toEqual(bytes);
  expect(statSync(variantPath).mtimeMs).toBe(modified);

  writeFileSync(rightsPath, JSON.stringify({ ...rights, attribution: undefined }));
  const cleared = generate(root);
  expect(cleared.sample).not.toHaveProperty("attribution");
  expect(generate(root)).toEqual(cleared);
}, 15_000);

it("regenerates changed source bytes even when the original timestamp is preserved", async () => {
  const { root, source, variantPath, bytes } = await imageFixture();
  const original = join(source, "sample.src.png");
  const timestamp = statSync(original);
  await sharp({ create: { width: 1280, height: 720, channels: 3, background: "#993311" } })
    .png()
    .toFile(original);
  utimesSync(original, timestamp.atime, timestamp.mtime);
  generate(root);
  expect(readFileSync(variantPath)).not.toEqual(bytes);
}, 15_000);

it("repairs a corrupted derivative instead of trusting its timestamp and filename", async () => {
  const { root, variantPath, bytes } = await imageFixture();
  writeFileSync(variantPath, Buffer.alloc(bytes.length));
  generate(root);
  expect(readFileSync(variantPath)).toEqual(bytes);
}, 15_000);

it("reports stale public captions before the metadata projection is regenerated", async () => {
  const { root, rightsPath, rights } = await imageFixture();
  writeFileSync(rightsPath, JSON.stringify({ ...rights, title: "更正题名" }));
  const result = spawnSync(process.execPath, ["--import", loader, audit], {
    cwd: root,
    encoding: "utf8",
    env: { ...process.env, TSX_DISABLE_CACHE: "1" },
  });
  expect(result.status).toBe(1);
  expect(result.stderr).toContain("题名或署名");
}, 15_000);
