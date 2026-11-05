import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import ts from "typescript";

const referenceCache = new Map<string, string[]>();
const SOURCE_EXTENSION = /\.(?:[cm]?[jt]s|[jt]sx)$/;
const SCRIPT_SUBSTITUTIONS: Record<string, readonly string[]> = {
  ".js": [".ts", ".tsx"],
  ".jsx": [".tsx"],
  ".mjs": [".mts"],
  ".cjs": [".cts"],
};

function moduleCandidates(base: string): string[] {
  const scriptExtension = base.match(/\.(?:[cm]?js|jsx)$/)?.[0];
  const substitutions = scriptExtension
    ? (SCRIPT_SUBSTITUTIONS[scriptExtension] ?? []).map(
        (extension) => base.slice(0, -scriptExtension.length) + extension
      )
    : [];
  return [
    base,
    ...substitutions,
    ...[".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".mts", ".cts"].map((ext) => base + ext),
    ...["index.ts", "index.tsx", "index.js"].map((name) => join(base, name)),
  ];
}

export function sourceModules(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    if (["node_modules", "__tests__"].includes(entry.name)) return [];
    const file = join(directory, entry.name);
    if (entry.isDirectory()) return sourceModules(file);
    return SOURCE_EXTENSION.test(file) && !/\.(?:test|spec)\./.test(file) ? [file] : [];
  });
}

function parseModule(source: string, filename: string): ts.SourceFile {
  return ts.createSourceFile(filename, source, ts.ScriptTarget.Latest, true);
}

export function isClientModule(source: string, filename = "module.tsx"): boolean {
  for (const statement of parseModule(source, filename).statements) {
    if (!ts.isExpressionStatement(statement) || !ts.isStringLiteral(statement.expression))
      return false;
    if (statement.expression.text === "use client") return true;
  }
  return false;
}

function runtimeImport(node: ts.ImportDeclaration): boolean {
  const clause = node.importClause;
  if (clause?.isTypeOnly) return false;
  const bindings = clause?.namedBindings;
  return (
    !bindings ||
    !ts.isNamedImports(bindings) ||
    Boolean(clause?.name) ||
    bindings.elements.length === 0 ||
    bindings.elements.some((element) => !element.isTypeOnly)
  );
}

function runtimeExport(node: ts.ExportDeclaration): boolean {
  if (node.isTypeOnly) return false;
  const bindings = node.exportClause;
  return (
    !bindings ||
    !ts.isNamedExports(bindings) ||
    bindings.elements.length === 0 ||
    bindings.elements.some((element) => !element.isTypeOnly)
  );
}

function moduleUrlReference(node: ts.NewExpression): string | undefined {
  if (!ts.isIdentifier(node.expression) || node.expression.text !== "URL") return;
  const [specifier, base] = node.arguments ?? [];
  if (
    specifier &&
    ts.isStringLiteralLike(specifier) &&
    base &&
    ts.isPropertyAccessExpression(base) &&
    base.name.text === "url" &&
    ts.isMetaProperty(base.expression) &&
    base.expression.keywordToken === ts.SyntaxKind.ImportKeyword
  )
    return specifier.text;
}

export function moduleReferences(source: string, filename = "module.tsx"): string[] {
  const file = parseModule(source, filename);
  const imports: string[] = [];
  function collect(node: ts.Node) {
    if (ts.isImportDeclaration(node) && runtimeImport(node)) {
      if (ts.isStringLiteralLike(node.moduleSpecifier)) imports.push(node.moduleSpecifier.text);
    } else if (
      ts.isExportDeclaration(node) &&
      runtimeExport(node) &&
      node.moduleSpecifier &&
      ts.isStringLiteralLike(node.moduleSpecifier)
    ) {
      imports.push(node.moduleSpecifier.text);
    } else if (
      ts.isCallExpression(node) &&
      (node.expression.kind === ts.SyntaxKind.ImportKeyword ||
        (ts.isIdentifier(node.expression) && node.expression.text === "require"))
    ) {
      const specifier = node.arguments[0];
      if (specifier && ts.isStringLiteralLike(specifier)) imports.push(specifier.text);
    } else if (ts.isNewExpression(node)) {
      const specifier = moduleUrlReference(node);
      if (specifier) imports.push(specifier);
    }
    ts.forEachChild(node, collect);
  }
  collect(file);
  return imports;
}

export function importClosure(entry: string, root = process.cwd()): Set<string> {
  const seen = new Set<string>();
  const queue = [resolve(entry)];
  while (queue.length) {
    const file = queue.pop()!;
    if (seen.has(file)) continue;
    seen.add(file);
    // JSON and other imported assets are leaves, not TypeScript source.
    if (!SOURCE_EXTENSION.test(file)) continue;
    let references = referenceCache.get(file);
    if (!references) {
      references = moduleReferences(readFileSync(file, "utf8"), file);
      referenceCache.set(file, references);
    }
    for (const specifier of references) {
      const base = specifier.startsWith("@/")
        ? resolve(root, specifier.slice(2))
        : specifier.startsWith(".")
          ? resolve(dirname(file), specifier)
          : null;
      if (!base) continue;
      const target = moduleCandidates(base).find(
        (candidate) => existsSync(candidate) && statSync(candidate).isFile()
      );
      if (target) queue.push(target);
    }
  }
  return seen;
}
