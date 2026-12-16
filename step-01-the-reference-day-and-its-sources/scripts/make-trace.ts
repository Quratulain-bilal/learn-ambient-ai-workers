/**
 * Renders trace.png: one real level-0 eval run as a per-call timeline.
 *
 *   node --experimental-strip-types scripts/make-trace.ts <promptfoo-output.json>
 *
 * The run: `npm run eval` (the supplies duty, a direct question answered from
 * the shop's records with a tool) on two live Groq models through the port.
 * Each row is one outbound model call: a bar as long as its latency, coloured
 * green when its assertions passed and red when they failed, with its tokens
 * and its cost from the run's own output JSON. No key is in the image.
 */
import { readFileSync } from "node:fs";
import { basename, join } from "node:path";
import sharp from "sharp";

interface EvalResult {
	provider?: { label?: string };
	success: boolean;
	latencyMs: number;
	tokenUsage?: { total?: number };
	cost?: number;
}
interface EvalOutput {
	results: { results: EvalResult[] };
}

const path = process.argv[2];
if (!path) throw new Error("usage: make-trace.ts <promptfoo-output.json>");
const data = JSON.parse(readFileSync(path, "utf8")) as EvalOutput;
const rows = data.results.results;

const W = 980;
const rowH = 30;
const top = 100;
const H = top + rows.length * rowH + 40;

const esc = (s: unknown): string =>
	String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const maxLatency = Math.max(...rows.map((r) => r.latencyMs));
const barMax = 340;
const totalTokens = rows.reduce((s, r) => s + (r.tokenUsage?.total ?? 0), 0);
const totalCost = rows.reduce((s, r) => s + (r.cost ?? 0), 0);
const passed = rows.filter((r) => r.success).length;

const rowsSvg = rows
	.map((r, i) => {
		const y = top + i * rowH;
		const w = Math.max(2, (r.latencyMs / maxLatency) * barMax);
		const c = r.success ? "#22c55e" : "#ef4444";
		const label = esc(r.provider?.label ?? "?");
		return `
    <text x="30" y="${y + 18}" fill="#e2e8f0" font-family="monospace" font-size="12">${label}</text>
    <rect x="320" y="${y + 8}" width="${w.toFixed(1)}" height="14" rx="3" fill="${c}" opacity="0.9"/>
    <text x="${320 + w + 10}" y="${y + 18}" fill="#94a3b8" font-family="monospace" font-size="11">${r.latencyMs} ms · ${r.tokenUsage?.total ?? 0} tok · $${(r.cost ?? 0).toFixed(5)}${r.success ? "" : " · FAILED"}</text>`;
	})
	.join("");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="#020617"/>
  <text x="30" y="34" fill="#e2e8f0" font-family="monospace" font-size="19" font-weight="bold">Step 01 level-0 run - outbound model calls</text>
  <text x="30" y="56" fill="#64748b" font-family="monospace" font-size="12">${esc(basename(path))} · ${rows.length} calls · ${passed} passed · ${totalTokens} tokens · $${totalCost.toFixed(5)} total · no key shown</text>
  <text x="30" y="76" fill="#64748b" font-family="monospace" font-size="12">each bar = one call's latency, from the run's own output JSON</text>
  <line x1="30" y1="88" x2="${W - 30}" y2="88" stroke="#1e293b" stroke-width="2"/>
  ${rowsSvg}
</svg>`;

await sharp(Buffer.from(svg)).png().toFile(join(process.cwd(), "trace.png"));
console.log(`wrote trace.png (${rows.length} calls, ${passed} passed, $${totalCost.toFixed(5)})`);
