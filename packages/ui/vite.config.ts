import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import dts from "vite-plugin-dts";
import { resolve } from "node:path";

export default defineConfig({
  plugins: [
    react(),
    dts({
      insertTypesEntry: true,
      exclude: ["**/*.stories.tsx", "**/*.test.tsx", "**/*.stories.ts", "**/*.test.ts", "tests/**"],
    }),
  ],

  build: {
    lib: {
      entry: resolve(import.meta.dirname, "src/index.ts"),
      name: "NemoUI",
      fileName: "index",
      formats: ["es"],
    },
    cssCodeSplit: false,

    rollupOptions: {
      external: ["react", "react-dom", "react/jsx-runtime"],
      output: {
        // Entry ini memakai hook, context, dan portal, jadi harus dievaluasi di
        // Client Component. Tanpa direktif ini Next.js App Router melempar error
        // saat `import { Button } from "@nemo-ui/ui"` dipakai di Server Component.
        banner: '"use client";',
      },
    },
  },

  test: {
    environment: "jsdom",
    setupFiles: "./tests/setup.ts",
    globals: true,
    coverage: {
      provider: "v8",
      include: ["src/**/*.{ts,tsx}"],
      exclude: [
        "src/**/*.test.{ts,tsx}",
        "src/**/*.stories.{ts,tsx}",
        "src/**/*.types.ts",
        "src/index.ts",
        "src/global.d.ts",
      ],
      reporter: ["text", "html"],
      // Baseline terukur 2026-12-11 (424 test): statements 85.16, branches
      // 81.82, functions 86.16, lines 86.68. Threshold dipasang sedikit di
      // bawah baseline supaya tidak langsung merah; naikkan bertahap.
      thresholds: {
        statements: 80,
        branches: 75,
        functions: 80,
        lines: 80,
      },
    },
  },
});
