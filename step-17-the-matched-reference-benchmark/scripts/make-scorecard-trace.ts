/**
 * Renders trace.png for step 17 from benchmarks/scorecard.md: our side next
 * to the reference side, row by row. Our side is filled where the record has
 * evidence; the reference side is empty because no matched run happened -
 * drawn empty, never filled to look complete.
 *
 *   node --experimental-transform-types scripts/make-scorecard-trace.ts
 *
 * No model is called.
 */
import { readFileSync } from "node:fs";
import sharp from "sharp";

const text = readFileSync("benchmarks/scorecard.md", "utf8");
const rows = text
	.split("\n")
	.filter((l) => /^\| \d+ \|/.test(l))
	.map((l) => {
		const cells = l.split("|").map((c) => c.trim());
		return { n: Number(cells[1]), capability: cells[2]!, ours: cells[3]!, verdict: cells[4]! };
	});

const width = 1100;
const rowH = 24;
const top = 110;
let body = "";
rows.forEach((r, i) => {
	const y = top + i * rowH;
	const oursColor = r.ours.includes("measured") ? "#2e7d32" : r.ours.includes("documented") ? "#f9a825" : "#90a4ae";
	body += `<text x="20" y="${y + 14}" font-size="13" fill="#263238">${r.n}</text>`;
	body += `<text x="46" y="${y + 14}" font-size="13" fill="#263238">${r.capability}</text>`;
	body += `<rect x="330" y="${y + 2}" width="16" height="16" rx="3" fill="${oursColor}"/>`;
	body += `<rect x="366" y="${y + 2}" width="16" height="16" rx="3" fill="none" stroke="#90a4ae" stroke-width="2" stroke-dasharray="3,2"/>`;
	body += `<text x="400" y="${y + 14}" font-size="13" fill="#c62828" font-weight="600">${r.verdict.replaceAll("*", "")}</text>`;
});

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${top + rows.length * rowH + 70}">
<rect width="100%" height="100%" fill="#fafafa"/>
<text x="20" y="42" font-size="24" font-weight="700" fill="#111">Step 17 - the meet-or-beat scorecard (generated from the records)</text>
<text x="20" y="70" font-size="15" fill="#546e7a">Filled = our side has a record. Dashed = the reference side, empty because no matched run happened.</text>
<rect x="330" y="82" width="14" height="14" fill="#2e7d32"/><text x="350" y="94" font-size="13" fill="#263238">ours (measured)</text>
<rect x="470" y="82" width="14" height="14" fill="none" stroke="#90a4ae" stroke-width="2" stroke-dasharray="3,2"/><text x="490" y="94" font-size="13" fill="#263238">reference (no matched run)</text>
${body}
<text x="20" y="${top + rows.length * rowH + 40}" font-size="14" fill="#546e7a">${rows.length} rows, ${rows.filter((r) => r.verdict.includes("Not enough evidence")).length} Not enough evidence - the true table, not a filled one.</text>
</svg>`;
await sharp(Buffer.from(svg)).png().toFile("trace.png");
console.log(`wrote trace.png (${rows.length} rows)`);
