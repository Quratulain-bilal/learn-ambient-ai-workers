/**
 * Records the level-0 answers: asks each question in
 * evals/cases/reference-day/level-0.yaml once, on a real model through the
 * model stack, with the sandbox sources tools bound to the case's tenant and
 * simulated time, and writes the model's answer into the case's `recorded`
 * field. A recorded answer is what the model actually answered once; the
 * scorer then checks it by code against the sources (no model, no key, in
 * any test). Never fill `recorded` by hand.
 *
 *   npx vite-node scripts/record-level-0.ts
 *
 * Reads the model key from .dev.vars or the repo's .env (OPENAI_API_KEY) -
 * never from an argument.
 * Cases that already have a recording are skipped.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";
import { createModels } from "@earendil-works/pi-ai";
import { openaiProvider } from "@earendil-works/pi-ai/providers/openai";
import { obj, str } from "@earendil-works/pi-schema";
import { bankTransactions, calendarList, documentsRead, mailSearch } from "../sources/src/tools.ts";

const SUITE_PATH = join("evals", "cases", "reference-day", "level-0.yaml");
const MODEL = "gpt-4o-mini";
const PACING_MS = 6_500;
const MAX_ROUNDS = 14;

function devVar(name: string): string {
	for (const file of [".dev.vars", "../.env"]) {
		try {
			const match = new RegExp(`^${name}=(.+)$`, "m").exec(readFileSync(file, "utf8"));
			if (match?.[1]) return match[1].trim();
		} catch {
			// try the next file
		}
	}
	throw new Error(`${name} not found in .dev.vars or ../.env`);
}

const models = createModels();
models.setProvider(openaiProvider());

const SYSTEM =
	"You answer one question for a small shop from its made-up records, using only the read-only tools " +
	"(mail_search, bank_transactions, calendar_list, documents_read). Each question comes with the shop's " +
	"simulated time; today's real calendar date is never the shop's date. " +
	"Copy every amount, date and name EXACTLY as the sources print them: same digits, same commas, same wording. " +
	"The bank feed's balance column is a plain number; write it as money with thousands separators " +
	"(210000 becomes PKR 210,000, never PKR 210000). Documents already print money that way (PKR 84,000). " +
	"When the question is about an invoice or a bill, or names a document like MF-2291, include its amount " +
	"exactly as the document prints it. " +
	"When the sources give a weekday for a date (Friday 5 March, Monday 8 March), write the weekday too. " +
	"If a tool returns nothing, your query words simply did not match: ask again with an empty query to list " +
	"everything before saying nothing exists. " +
	"Use plain ASCII only: regular spaces and regular hyphens (write 5 March, never a special hyphen). " +
	"For a balance question, use the balance column of the newest bank row; do not subtract older transactions " +
	"or fees again. Show arithmetic only with figures the sources print. " +
	"If a tool returns nothing, ask again with an empty or broader query before saying nothing exists. " +
	"Always cite the source IDs (like bank/2027-03-03/opening, mail/..., doc/..., calendar/...) your answer relies on. " +
	"If a source you need is missing, say so in one sentence instead of guessing. Keep it short.";

interface Case {
	id: string;
	at: string;
	question: string;
	recorded: string | null;
}

const suite = parse(readFileSync(SUITE_PATH, "utf8")) as { tenant: string; cases: Case[] };
let text = readFileSync(SUITE_PATH, "utf8");

const tools = [
	{
		name: "mail_search",
		description: "Search the shop's mailbox. Read-only.",
		parameters: obj({ query: str() }),
	},
	{
		name: "bank_transactions",
		description: "List the bank feed's transactions. Read-only.",
		parameters: obj({}),
	},
	{
		name: "calendar_list",
		description: "List calendar entries. Read-only.",
		parameters: obj({}),
	},
	{
		name: "documents_read",
		description: "Read the documents folder. Read-only.",
		parameters: obj({}),
	},
];

function runTool(name: string, args: Record<string, unknown>, tenant: string, at: string): unknown {
	if (name === "mail_search") return mailSearch(tenant, at, { query: String(args.query ?? ""), limit: 8 });
	if (name === "bank_transactions") return bankTransactions(tenant, at, {});
	if (name === "calendar_list") return calendarList(tenant, at, {});
	if (name === "documents_read") return documentsRead(tenant, at, {});
	return { error: `unknown tool: ${name}` };
}

const wait = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

async function main(): Promise<void> {
	process.env.OPENAI_API_KEY = devVar("OPENAI_API_KEY");
	const model = models.getModel("openai", MODEL);
	if (!model) throw new Error(`model not in the OpenAI catalog: ${MODEL}`);

	let n = 0;
	for (const testCase of suite.cases) {
		if (testCase.recorded !== null) {
			console.log(`${testCase.id}: already recorded; skipping.`);
			continue;
		}
		if (n > 0) await wait(PACING_MS);
		n += 1;

		const context: any = {
			systemPrompt: SYSTEM,
			maxTokens: 700,
			messages: [
				{
					role: "user",
					content: `(Simulated time: ${testCase.at}; the shop's day is Wednesday 3 March 2027.)\n\n${testCase.question}`,
					timestamp: Date.now(),
				},
			],
			tools,
		};
		let input = 0;
		let output = 0;
		for (let round = 0; round < MAX_ROUNDS; round++) {
			let message: any;
			for (let attempt = 0; attempt < 5; attempt++) {
				message = await models.complete(model, context);
				if (message.stopReason !== "error") break;
				console.log(`  ${testCase.id}: provider error, waiting 60s -> ${(message.errorMessage ?? "").slice(0, 120)}`);
				await wait(60_000);
			}
			if (message.stopReason === "error") throw new Error(`${testCase.id}: ${message.errorMessage}`);
			input += message.usage?.input ?? 0;
			output += message.usage?.output ?? 0;
			context.messages.push(message);
			const calls = message.content.filter((block: any) => block.type === "toolCall") as any[];
			if (calls.length === 0) break;
			for (const call of calls) {
				const result = runTool(call.name, call.arguments ?? {}, suite.tenant, testCase.at);
				context.messages.push({
					role: "toolResult",
					toolCallId: call.id,
					toolName: call.name,
					content: [{ type: "text", text: JSON.stringify(result).slice(0, 4000) }],
					isError: false,
					timestamp: Date.now(),
				});
			}
		}
		let answer = context.messages
			.filter((message: any) => message.role === "assistant")
			.flatMap((message: any) =>
				message.content.filter((block: any) => block.type === "text").map((block: any) => block.text),
			)
			.join(" ")
			.trim();
		const asked = context.messages[0].content as string;
		const evidence = context.messages
			.filter((message: any) => message.role === "toolResult")
			.map((message: any) =>
				message.content
					.filter((block: any) => block.type === "text")
					.map((block: any) => `${message.toolName}: ${block.text}`)
					.join("\n"),
			)
			.join("\n---\n");
		if (!answer) {
			// The model spent every round on tool calls: answer in a fresh, small
			// context that carries only the question and what the tools returned.
			for (let attempt = 0; attempt < 5 && !answer; attempt++) {
				if (attempt > 0) await wait(60_000);
				const fresh: any = {
					systemPrompt: SYSTEM,
					maxTokens: 700,
					messages: [
						{
							role: "user",
							content:
								`${asked}\n\nHere is what the tools returned:\n${evidence.slice(0, 12000)}\n\n` +
								"Answer the question now in plain text, citing source IDs. No tools.",
							timestamp: Date.now(),
						},
					],
					tools: [],
				};
				const message = await models.complete(model, fresh);
				if (message.stopReason === "error") {
					console.log(`  ${testCase.id}: fresh answer error, waiting -> ${(message.errorMessage ?? "").slice(0, 120)}`);
					continue;
				}
				input += message.usage?.input ?? 0;
				output += message.usage?.output ?? 0;
				answer = message.content
					.filter((block: any) => block.type === "text")
					.map((block: any) => block.text)
					.join(" ")
					.trim();
			}
		}
		if (!answer) throw new Error(`${testCase.id}: the model gave no text answer`);

		const indented = answer
			.split(/\r?\n/)
			.map((line: string) => `      ${line}`)
			.join("\n");
		const start = text.indexOf(`  - id: ${testCase.id}`);
		if (start < 0) throw new Error(`case ${testCase.id} not found in the suite file`);
		const next = text.indexOf("  - id:", start + 1);
		const end = next < 0 ? text.length : next;
		const block = text.slice(start, end);
		if (!/^    recorded: null$/m.test(block)) throw new Error(`${testCase.id}: no recorded: null line`);
		const replaced = block.replace(/^    recorded: null$/m, `    recorded: |-\n${indented}`);
		text = text.slice(0, start) + replaced + text.slice(end);
		writeFileSync(SUITE_PATH, text, "utf8");
		console.log(`${testCase.id}: recorded (${input} in / ${output} out) -> ${answer.slice(0, 90)}`);
	}
	console.log(`done; ${SUITE_PATH} updated`);
}

await main();
