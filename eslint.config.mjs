import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";
import tseslint from "typescript-eslint";
import { domainBoundaryRule } from "./scripts/eslint/domain-boundaries.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  // docs/ holds documentation and design-handoff artifacts (e.g. downloaded
  // design-tool support.js), not application source — not linted as code.
  // public/ holds static assets and vendored third-party bundles (e.g. the
  // self-hosted minified molstar.js) — not application source, not linted.
  {
    ignores: [
      ".next/",
      ".next-*/",
      ".vercel/",
      "node_modules/",
      "coverage/",
      "playwright-report/",
      "docs/",
      "public/**/*",
      "!public/sw.js",
      "!public/sw-reading.js",
    ],
  },
  ...compat.extends("next/core-web-vitals"),
  {
    files: ["**/MarkdownRenderer.tsx", "components/markdown/inline.tsx"],
    rules: {
      "@next/next/no-img-element": "off",
    },
  },
  {
    files: [
      "subjects/**/*.{ts,tsx}",
      "app/**/*.{ts,tsx}",
      "lib/**/*.{ts,tsx}",
      "components/**/*.{ts,tsx}",
    ],
    plugins: { "@typescript-eslint": tseslint.plugin },
    rules: {
      "@typescript-eslint/no-explicit-any": "error",
    },
  },
  {
    files: ["**/*.test.{ts,tsx}", "**/__tests__/**", "**/*.config.{ts,mts,mjs}"],
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
    },
  },
  {
    files: ["subjects/**/*.{ts,tsx,js,mjs}"],
    ignores: ["**/*.test.*", "**/__tests__/**"],
    plugins: { architecture: { rules: { "domain-boundaries": domainBoundaryRule } } },
    rules: { "architecture/domain-boundaries": "error" },
  },
  {
    files: ["public/sw.js", "public/sw-reading.js"],
    languageOptions: {
      globals: { self: "readonly", caches: "readonly", importScripts: "readonly" },
    },
  },
];

export default eslintConfig;
