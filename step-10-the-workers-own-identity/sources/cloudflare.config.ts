import { defineConfig } from "cf/config";

export default defineConfig(() => ({
  worker: {
    name: "ambient-step-10-sources",
    compatibilityDate: "2026-08-22",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint: "sources/src/index.ts",
    observability: {
      enabled: true,
    },
  },
}));
