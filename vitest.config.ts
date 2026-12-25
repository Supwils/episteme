import { defineConfig } from "vitest/config";
import path from "path";

export default defineConfig({
  resolve: {
    alias: {
      "@": path.resolve(__dirname),
    },
  },
  test: {
    include: ["**/*.test.ts", "**/*.test.tsx", "**/*.test.mjs"],
    exclude: [
      "e2e/**",
      "**/node_modules/**",
      ".next/**",
      ".next-*/**",
      ".pnpm-store/**",
      "reference/**",
    ],
    globals: true,
    // Only catches a hung test. Tests that load the real corpus take 2 s here and up to
    // 5 s on a slow CI runner, which is the default limit.
    testTimeout: 15_000,
  },
  esbuild: {
    jsx: "automatic",
    jsxImportSource: "react",
  },
});
