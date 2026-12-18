/**
 * Renders trace.png for step 18: cost and contribution per workload,
 * computed by the workload model itself (src/billing/workload.ts) with the
 * same placeholder inputs as benchmarks/workload.md.
 *
 *   node --experimental-transform-types scripts/make-workload-trace.ts
 *
 * Every cell is "estimated" until a live run fills it - the chart says so.
 * No model is called.
 */
import sharp from "sharp";
import { contributionTable, type WorkloadPoint } from "../src/billing/workload.ts";

const base = { floorUsd: 1, costPerAcceptedUsd: 0.01, label: "estimated" } as const;
const workloads: WorkloadPoint[] = [
	{ ...base, id: "1x-tasks", axis: "tasks", scale: 1, costVariant: "baseline", acceptedTasks: 10, urgentTasks: 0 },
	{ ...base, id: "3x-tasks", axis: "tasks", scale: 3, costVariant: "baseline", acceptedTasks: 25, urgentTasks: 0 },
	{ ...base, id: "10x-tasks", axis: "tasks", scale: 10, costVariant: "baseline", acceptedTasks: 45, urgentTasks: 5 },
	{ ...base, id: "10x-tasks-stress", axis: "tasks", scale: 10, costVariant: "stress", acceptedTasks: 45, urgentTasks: 5, costPerAcceptedUsd: 0.02 },
];
const table = contributionTable({ workloads, prices: [{ priceUsd: 2, plan: "Standard" }], allowance: 30 })[0]!;

const width = 1000;
const left = 200;
const groupW = 170;
const maxUsd = 2;
const chartH = 420;
const scale = (usd: number) => (usd / maxUsd) * chartH;

let body = "";
table.rows.forEach((r, i) => {
	const x = left + i * groupW;
	const costH = scale(r.costUsd);
	const contribH = scale(Math.max(r.contributionUsd, 0));
	const baseline = 500;
	body += `<rect x="${x}" y="${baseline - costH}" width="38" height="${costH}" rx="3" fill="#f9a825"/>`;
	body += `<text x="${x + 19}" y="${baseline - costH - 8}" font-size="14" text-anchor="middle" fill="#263238">$${r.costUsd.toFixed(2)}</text>`;
	body += `<rect x="${x + 46}" y="${baseline - contribH}" width="38" height="${contribH}" rx="3" fill="#2e7d32"/>`;
	body += `<text x="${x + 65}" y="${baseline - contribH - 8}" font-size="14" text-anchor="middle" fill="#263238">$${r.contributionUsd.toFixed(2)}</text>`;
	body += `<text x="${x + 42}" y="${baseline + 22}" font-size="14" text-anchor="middle" fill="#263238" font-weight="600">${r.workload}</text>`;
	body += `<text x="${x + 42}" y="${baseline + 42}" font-size="13" text-anchor="middle" fill="#546e7a">done ${r.completed}, deferred ${r.deferred}</text>`;
});
body += `<line x1="${left - 20}" y1="500" x2="${left + 4 * groupW}" y2="500" stroke="#90a4ae" stroke-width="2"/>`;
body += `<text x="${left - 30}" y="505" font-size="14" text-anchor="end" fill="#546e7a">$0</text>`;
body += `<text x="${left - 30}" y="${500 - scale(1)}" font-size="14" text-anchor="end" fill="#546e7a">$1</text>`;
body += `<text x="${left - 30}" y="${500 - scale(2)}" font-size="14" text-anchor="end" fill="#546e7a">$2</text>`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="620">
<rect width="100%" height="100%" fill="#fafafa"/>
<text x="20" y="42" font-size="24" font-weight="700" fill="#111">Step 18 - the workload model (Standard, $2, allowance 30)</text>
<text x="20" y="70" font-size="15" fill="#546e7a">Computed by src/billing/workload.ts; every cell estimated until a live run.</text>
<rect x="${left}" y="95" width="14" height="14" fill="#f9a825"/><text x="${left + 20}" y="107" font-size="14" fill="#263238">cost</text>
<rect x="${left + 80}" y="95" width="14" height="14" fill="#2e7d32"/><text x="${left + 100}" y="107" font-size="14" fill="#263238">contribution</text>
${body}
</svg>`;
await sharp(Buffer.from(svg)).png().toFile("trace.png");
console.log(`wrote trace.png (${table.rows.length} workloads, evidence: ${table.evidence})`);
