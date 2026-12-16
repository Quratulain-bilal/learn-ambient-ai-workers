import { defineConfig } from "vite";

// The sandbox sources Worker is built by Vite (its fixtures uses
// import.meta.glob, which only Vite resolves), then deployed with wrangler.
export default defineConfig({
	build: {
		target: "es2022",
		outDir: "dist",
		emptyOutDir: true,
		minify: false,
		lib: {
			entry: "src/index.ts",
			formats: ["es"],
			fileName: () => "index.js",
		},
		rollupOptions: { external: [/^node:/] },
	},
});

