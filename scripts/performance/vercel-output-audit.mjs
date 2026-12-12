import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync, realpathSync, statSync } from "node:fs";
import { dirname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { FUNCTION_TRACE_BUDGET } from "./function-assets-audit.mjs";

function filesUnder(
  directory,
  errors,
  { prefix = "", ancestors = new Set(), skipFunctions = false } = {}
) {
  const files = new Map();
  try {
    const canonical = realpathSync(directory);
    if (ancestors.has(canonical)) throw new Error("directory cycle");
    const nextAncestors = new Set([...ancestors, canonical]);
    for (const name of readdirSync(directory).sort()) {
      const path = join(directory, name);
      const key = prefix ? `${prefix}/${name}` : name;
      if (statSync(path).isDirectory()) {
        if (skipFunctions && key.startsWith("functions/") && name.endsWith(".func")) continue;
        for (const entry of filesUnder(path, errors, {
          prefix: key,
          ancestors: nextAncestors,
          skipFunctions,
        }))
          files.set(...entry);
      } else files.set(key, path);
    }
  } catch (error) {
    errors.push(`Cannot inventory ${directory}: ${error.message}`);
  }
  return files;
}

function functionDirectories(directory, errors, ancestors = new Set()) {
  const found = [];
  if (!existsSync(directory)) return found;
  try {
    const canonical = realpathSync(directory);
    if (ancestors.has(canonical)) throw new Error("directory cycle");
    const nextAncestors = new Set([...ancestors, canonical]);
    for (const name of readdirSync(directory).sort()) {
      const path = join(directory, name);
      try {
        if (!statSync(path).isDirectory()) continue;
        if (name.endsWith(".func")) found.push(path);
        else found.push(...functionDirectories(path, errors, nextAncestors));
      } catch {
        errors.push(`Broken function entry: ${path}`);
      }
    }
  } catch (error) {
    errors.push(`Cannot inventory function directory ${directory}: ${error.message}`);
  }
  return found;
}

function functionFiles(directory, root, errors) {
  const files = filesUnder(directory, errors);
  let config;
  try {
    config = JSON.parse(readFileSync(join(directory, ".vc-config.json"), "utf8"));
  } catch {
    errors.push(`Missing or invalid function config: ${directory}`);
    return { files, config: {} };
  }
  // Vercel's serializer may leave sources in the repository and hydrate this
  // mapping at upload time. Auditing only the .func directory misses those bytes.
  for (const [destination, source] of Object.entries(config.filePathMap ?? {})) {
    if (typeof source !== "string") errors.push(`Invalid mapped file: ${destination}`);
    else files.set(destination, resolve(root, source));
  }
  const entry = config.runtime === "edge" ? config.entrypoint : config.handler;
  if (typeof entry !== "string" || !files.has(entry)) {
    errors.push(`Function entrypoint is not packaged: ${directory}`);
  }
  return { files, config };
}

export function auditVercelOutput(
  root,
  outputDir = resolve(root, ".vercel/output"),
  budget = FUNCTION_TRACE_BUDGET,
  nextDir = resolve(root, process.env.NEXT_DIST_DIR ?? ".next")
) {
  const errors = [];
  const fingerprint = createHash("sha256");
  const bytesByPath = new Map();
  function asset(path) {
    const canonical = realpathSync(path);
    let result = bytesByPath.get(canonical);
    if (!result) {
      const data = readFileSync(canonical);
      result = { bytes: data.length, hash: createHash("sha256").update(data).digest("hex") };
      bytesByPath.set(canonical, result);
    }
    return result;
  }
  try {
    const config = readFileSync(resolve(outputDir, "config.json"));
    if (JSON.parse(config).version !== 3) errors.push("Expected Vercel Build Output API version 3");
  } catch {
    errors.push("Missing or invalid Vercel output config");
  }

  const functionsDirectory = resolve(outputDir, "functions");
  const directories = functionDirectories(functionsDirectory, errors);
  if (!directories.length) errors.push("No packaged functions found");
  const canonicalFunctionsDirectory = directories.length
    ? realpathSync(functionsDirectory)
    : functionsDirectory;
  const functions = new Map();
  const shared = new Map();
  for (const directory of directories) {
    const name = relative(functionsDirectory, directory);
    const canonical = realpathSync(directory);
    let packaged = shared.get(canonical);
    if (!packaged) {
      packaged = functionFiles(directory, root, errors);
      let bytes = 0;
      for (const [destination, source] of packaged.files) {
        try {
          const value = asset(source);
          bytes += value.bytes;
          fingerprint.update(`function:${name}:${destination}:${value.hash}\n`);
        } catch {
          errors.push(`${name}: missing packaged file ${destination}`);
        }
      }
      packaged.bytes = bytes;
      if (bytes > budget) errors.push(`${name}: packaged bytes ${bytes} exceed ${budget}`);
      shared.set(canonical, packaged);
    }
    functions.set(name, packaged);
    // The name alone cannot detect a route that now resolves to another shared payload.
    const target = relative(canonicalFunctionsDirectory, canonical);
    fingerprint.update(`alias:${JSON.stringify([name, target])}\n`);
  }

  // Pre-rendered HTML/RSC, fallback files and routing metadata can sit outside
  // .func payloads. Include every output byte, not only public assets/chunks.
  // Function payloads and upload-time mappings were hashed above; do not walk
  // their many deduplicated aliases again.
  const outputFiles = filesUnder(outputDir, errors, { skipFunctions: true });
  for (const [name, source] of outputFiles) {
    try {
      fingerprint.update(`output:${name}:${asset(source).hash}\n`);
    } catch {
      errors.push(`Cannot fingerprint packaged file: ${name}`);
    }
  }

  const expectedStatic = [
    ...filesUnder(resolve(root, "public"), errors),
    ...[...filesUnder(resolve(nextDir, "static"), errors)].map(([name, path]) => [
      `_next/static/${name}`,
      path,
    ]),
  ];
  for (const [name, source] of expectedStatic) {
    if (name.split("/").some((part) => part.startsWith("."))) continue;
    try {
      const deployed = asset(resolve(outputDir, "static", name));
      if (deployed.hash !== asset(source).hash)
        errors.push(`Packaged static asset differs: ${name}`);
    } catch {
      errors.push(`Packaged static asset is missing: ${name}`);
    }
  }

  function packagedOutputPath(path) {
    function isInside(directory, file) {
      const child = relative(directory, file);
      return child !== "" && !isAbsolute(child) && child.split(sep)[0] !== "..";
    }
    if (!isInside(outputDir, path)) throw new Error("path escapes the Vercel output");
    const canonical = realpathSync(path);
    if (!isInside(realpathSync(outputDir), canonical)) {
      throw new Error("path escapes the Vercel output");
    }
    return canonical;
  }

  const requiredFallbacks = new Map([
    ["robots.txt", "metadata"],
    ["sitemap.xml", "metadata"],
    ["sprites/seals.svg", "sprite"],
    ["sprites/plates.svg", "sprite"],
  ]);
  const routesWithFallbackConfig = new Set(requiredFallbacks.keys());
  const suffix = ".prerender-config.json";
  for (const name of outputFiles.keys()) {
    if (name.startsWith("functions/") && name.endsWith(suffix)) {
      routesWithFallbackConfig.add(name.slice("functions/".length, -suffix.length));
    }
  }
  for (const route of routesWithFallbackConfig) {
    const kind = requiredFallbacks.get(route);
    if (kind && !functions.has(`${route}.func`)) {
      errors.push(`${route}: missing packaged ${kind} function`);
      continue;
    }
    try {
      const configPath = resolve(functionsDirectory, `${route}.prerender-config.json`);
      const config = JSON.parse(readFileSync(packagedOutputPath(configPath), "utf8"));
      // On-demand routes legitimately ship without a prebuilt response.
      if (!kind && config.fallback == null) continue;
      const path = config.fallback?.fsPath;
      if (
        config.type !== "Prerender" ||
        config.fallback?.type !== "FileFsRef" ||
        typeof path !== "string" ||
        !path ||
        isAbsolute(path)
      ) {
        throw new Error("expected a relative file reference");
      }
      const deployed = packagedOutputPath(resolve(dirname(configPath), path));
      if (!statSync(deployed).isFile()) throw new Error("fallback is not a file");
      if (!kind) continue;
      const source = resolve(nextDir, "server/app", `${route}.body`);
      if (asset(deployed).hash !== asset(source).hash) {
        errors.push(`${route}: packaged ${kind} fallback differs from Next`);
      }
    } catch (error) {
      errors.push(
        `${route}: cannot verify packaged ${kind ?? "prerender"} fallback: ${error.message}`
      );
    }
  }

  function requireAsset(route, name) {
    const files = functions.get(`${route}.func`)?.files;
    const source = files?.get(name);
    try {
      if (!source || asset(source).hash !== asset(resolve(root, name)).hash) {
        errors.push(`${route}: required runtime asset differs or is missing: ${name}`);
      }
    } catch {
      errors.push(`${route}: required runtime asset is missing: ${name}`);
    }
  }
  for (const route of ["api/search", "search"]) {
    requireAsset(route, "generated/corpus.txt");
    requireAsset(route, "generated/corpus-meta.json");
  }
  requireAsset("search", "public/search-index.json");
  requireAsset("random", "public/search-index.json");
  requireAsset("arts/methods/[slug]", "public/images/manifest.json");
  const learningTargets = "api/learning-targets";
  const learningModule = relative(root, resolve(nextDir, "server/app", learningTargets, "route.js"))
    .split(sep)
    .join("/");
  requireAsset(learningTargets, learningModule);
  const og = functions.get("api/og.func");
  if (typeof og?.config.runtime !== "string" || !og.config.runtime.startsWith("nodejs"))
    errors.push("Packaged OG function must use Node");
  // The 20 MiB OG budget covers the deduplicated NFT inputs, audited before
  // this step. Vercel can coalesce OG with other Node routes, so its shared
  // payload must use the packaged-function budget applied above to every route.
  try {
    const fonts = JSON.parse(readFileSync(resolve(root, "assets/og/fonts.json"), "utf8"));
    for (const font of fonts) {
      requireAsset("api/og", `assets/og/${font.file}`);
      requireAsset("api/og", `assets/og/${font.license}`);
    }
    requireAsset("api/og", "node_modules/@resvg/resvg-wasm/index_bg.wasm");
    requireAsset("api/og", "node_modules/harfbuzzjs/hb.wasm");
    requireAsset("api/og", "node_modules/harfbuzzjs/LICENSE");
  } catch {
    errors.push("Cannot read OG font manifest for packaged asset verification");
  }
  return {
    errors,
    functionCount: directories.length,
    uniqueFunctions: shared.size,
    ogBytes: og?.bytes ?? 0,
    fingerprint: fingerprint.digest("hex"),
  };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const result = auditVercelOutput(process.cwd());
  console.log(
    `Vercel output: ${result.functionCount} routes / ${result.uniqueFunctions} function payloads`
  );
  console.log(`Packaged OG function: ${(result.ogBytes / 1024 / 1024).toFixed(2)} MiB`);
  if (result.errors.length) {
    console.error(result.errors.join("\n"));
    process.exitCode = 1;
  } else console.log(`PASS: verified deployment payload sha256:${result.fingerprint}`);
}
