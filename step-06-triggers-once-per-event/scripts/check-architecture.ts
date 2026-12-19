/**
 * Rail 2: only the model port talks to a model.
 * Fails on any model-client import outside src/models/, however it is
 * written: a static import (either quote style), a dynamic import() or a
 * require(). Scans the whole step (except dependencies and build output),
 * so a new folder is covered without changing this file.
 *
 * scripts/check-architecture.sh wraps this for CI; the test calls
 * findViolations directly because a test cannot spawn a shell.
 */
import { readdirSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const SKIP_DIRS = new Set(["node_modules", "models", ".wrangler", "dist", ".cloudflare", ".git"]);
const EXTENSION = /\.(ts|mts|tsx)$/;
const PATTERN =
	/(?:from|import\(|require\()\s*["'](@earendil-works\/pi-ai|groq-sdk|@anthropic-ai\/sdk|@openai\/agents-openai|openai)(?:[/"'])/;

// A direct request to a model provider (fetch, base URL, endpoint) outside
// src/models/ - rail 2 covers web requests, not only imports.
const DIRECT_HOST = /api\.groq\.com|api\.openai\.com|api\.anthropic\.com|generativelanguage\.googleapis\.com/;

/** Every model-client import outside src/models/, as `path:line:source`. */
export function findViolations(root: string): string[] {
	const hits: string[] = [];
	const walk = (dir: string): void => {
		let entries;
		try {
			entries = readdirSync(dir, { withFileTypes: true });
		} catch {
			return;
		}
		for (const entry of entries) {
			if (entry.isDirectory()) {
				if (!SKIP_DIRS.has(entry.name)) walk(join(dir, entry.name));
			} else if (EXTENSION.test(entry.name)) {
				const path = join(dir, entry.name);
				const lines = readFileSync(path, "utf8").split("\n");
				lines.forEach((line, index) => {
					if (PATTERN.test(line) || DIRECT_HOST.test(line)) hits.push(`${path}:${index + 1}:${line.trim()}`);
				});
			}
		}
	};
	walk(root);
	return hits;
}

function main(): void {
	const root =
		process.argv[2] ?? process.env.ARCH_ROOT ?? dirname(dirname(fileURLToPath(import.meta.url)));
	const violations = findViolations(root);
	if (violations.length > 0) {
		console.error("FAIL: a model client is imported outside src/models/ (rail 2):");
		for (const hit of violations) console.error(hit);
		process.exit(1);
	}
	console.log("PASS: only src/models/ talks to a model");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
