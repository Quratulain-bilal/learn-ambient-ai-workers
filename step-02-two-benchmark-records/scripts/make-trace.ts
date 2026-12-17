/**
 * Renders trace.png: step 02's product record, measure by measure.
 *
 *   node --experimental-strip-types scripts/make-trace.ts
 *
 * Step 2 is the two record formats and the first baseline - and with no
 * Duet access the baseline is honestly unavailable. The trace shows each
 * measure of the record with its label, so the picture of this step is the
 * rule itself: an unavailable cell stays empty, never filled from a claim.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";
import { parse } from "yaml";

const md = readFileSync(join(process.cwd(), "benchmarks", "product", "2026-12-14-reference-day.md"), "utf8");
const block = /```yaml\n([\s\S]*?)```/.exec(md)?.[1] ?? "";
const record = parse(block) as {
  measures: Record<string, { label: string; counts?: { numerator: number; denominator: number }; value?: number; note?: string }>;
};
const rows = Object.entries(record.measures);

const W = 980;
const rowH = 34;
const top = 110;
const H = top + rows.length * rowH + 40;

const esc = (s: unknown): string =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const rowsSvg = rows
  .map(([name, m], i) => {
    const y = top + i * rowH;
    const colour = m.label === "measured" ? "#22c55e" : m.label === "documented" ? "#f59e0b" : "#64748b";
    const shown =
      m.counts !== undefined
        ? `${m.counts.numerator}/${m.counts.denominator}`
        : m.value !== undefined
          ? String(m.value)
          : "(empty)";
    return `
    <text x="30" y="${y + 18}" fill="#e2e8f0" font-family="monospace" font-size="12">${esc(name)}</text>
    <rect x="320" y="${y + 8}" width="120" height="14" rx="3" fill="${colour}" opacity="0.9"/>
    <text x="450" y="${y + 18}" fill="#94a3b8" font-family="monospace" font-size="11">${esc(m.label)} · ${esc(shown)}${m.note ? " · " + esc(m.note.slice(0, 60)) : ""}</text>`;
  })
  .join("");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="#020617"/>
  <text x="30" y="34" fill="#e2e8f0" font-family="monospace" font-size="19" font-weight="bold">Step 02 product record - every measure labelled</text>
  <text x="30" y="56" fill="#64748b" font-family="monospace" font-size="12">benchmarks/product/2026-12-14-reference-day.md · ${rows.length} measures · measured green, documented amber, unavailable grey</text>
  <text x="30" y="76" fill="#64748b" font-family="monospace" font-size="12">an unavailable cell stays empty - never filled from a vendor's claim or a guess</text>
  <line x1="30" y1="88" x2="${W - 30}" y2="88" stroke="#1e293b" stroke-width="2"/>
  ${rowsSvg}
</svg>`;

mkdirSync(join(process.cwd(), "traces"), { recursive: true });
writeFileSync(join(process.cwd(), "traces", "step02-records.json"), JSON.stringify(rows, null, 2) + "\n");
await sharp(Buffer.from(svg)).png().toFile(join(process.cwd(), "trace.png"));
console.log(`wrote trace.png and traces/step02-records.json (${rows.length} measures)`);
