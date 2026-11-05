import path from "node:path";

function subjectOf(file, root) {
  const parts = path.relative(root, file).split(path.sep);
  return parts[0] === "subjects" ? parts[1] : null;
}

export const domainBoundaryRule = {
  meta: {
    type: "problem",
    schema: [],
    messages: {
      crossDomain:
        "领域 {{source}} 不得直接引用 {{target}} 私有模块；共享逻辑应归属 lib/ 或 components/。",
    },
  },
  create(context) {
    const root = context.cwd;
    const filename = context.filename;
    const source = subjectOf(filename, root);
    function inspect(node) {
      if (!source || typeof node?.value !== "string") return;
      const specifier = node.value;
      const targetPath = specifier.startsWith("@/")
        ? path.resolve(root, specifier.slice(2))
        : specifier.startsWith(".")
          ? path.resolve(path.dirname(filename), specifier)
          : null;
      if (!targetPath) return;
      const target = subjectOf(targetPath, root);
      if (target && target !== source) {
        context.report({ node, messageId: "crossDomain", data: { source, target } });
      }
    }
    return {
      ImportDeclaration: (node) => inspect(node.source),
      ExportNamedDeclaration: (node) => inspect(node.source),
      ExportAllDeclaration: (node) => inspect(node.source),
      ImportExpression: (node) => inspect(node.source),
      NewExpression(node) {
        const base = node.arguments[1];
        const moduleUrl =
          base?.type === "MemberExpression" &&
          !base.computed &&
          base.property.type === "Identifier" &&
          base.property.name === "url" &&
          base.object.type === "MetaProperty" &&
          base.object.meta.name === "import";
        if (moduleUrl && node.callee.type === "Identifier" && node.callee.name === "URL") {
          inspect(node.arguments[0]);
        }
      },
      CallExpression(node) {
        if (node.callee.type === "Identifier" && node.callee.name === "require") {
          inspect(node.arguments[0]);
        }
      },
    };
  },
};
