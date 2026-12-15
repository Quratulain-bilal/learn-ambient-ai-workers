// The two provider adapters, both behind one interface. Only this file and
// the port import them; nothing outside src/models/ sees a provider client.
// Neither adapter holds a provider key: Workers AI is an account binding,
// and the second provider is reached through AI Gateway, which holds its
// credential (bring-your-own-keys stored in the gateway, not in this code).

export interface ModelCall {
	modelId: string;
	system?: string;
	prompt: string;
	maxTokens?: number;
}

export interface ModelReply {
	text: string;
	tokensIn: number;
	tokensOut: number;
}

export interface ModelAdapter {
	provider: "workers-ai" | "groq";
	run(call: ModelCall): Promise<ModelReply>;
}

/** What the Workers AI binding must look like (the `AI` binding). */
export interface WorkersAiBinding {
	run(model: string, input: Record<string, unknown>): Promise<unknown>;
}

function numberOr(value: unknown): number {
	return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

/** Provider A: Workers AI through the account's `AI` binding. */
export function workersAiAdapter(ai: WorkersAiBinding): ModelAdapter {
	return {
		provider: "workers-ai",
		async run(call) {
			const messages: { role: string; content: string }[] = [];
			if (call.system) messages.push({ role: "system", content: call.system });
			messages.push({ role: "user", content: call.prompt });
			const raw = (await ai.run(call.modelId, {
				messages,
				max_tokens: call.maxTokens ?? 1024,
			})) as {
				result?: unknown;
				usage?: { prompt_tokens?: number; completion_tokens?: number };
			};
			const result = raw?.result;
			const text =
				typeof result === "string"
					? result
					: typeof (result as { response?: unknown })?.response === "string"
						? ((result as { response: string }).response ?? "")
						: JSON.stringify(result ?? "");
			return {
				text,
				tokensIn: numberOr(raw?.usage?.prompt_tokens),
				tokensOut: numberOr(raw?.usage?.completion_tokens),
			};
		},
	};
}

/** Provider B: an OpenAI-compatible endpoint through AI Gateway. */
export interface GatewayOptions {
	/** The gateway's OpenAI-compatible base URL; it holds the provider key. */
	baseUrl: string;
	/** Injected in tests; defaults to global fetch. */
	fetchImpl?: typeof fetch;
}

export function aiGatewayAdapter(options: GatewayOptions): ModelAdapter {
	const doFetch = options.fetchImpl ?? fetch;
	return {
		provider: "groq",
		async run(call) {
			const messages: { role: string; content: string }[] = [];
			if (call.system) messages.push({ role: "system", content: call.system });
			messages.push({ role: "user", content: call.prompt });
			const response = await doFetch(`${options.baseUrl}/chat/completions`, {
				method: "POST",
				headers: { "content-type": "application/json" },
				// No provider key here: the gateway injects its stored credential.
				body: JSON.stringify({
					model: call.modelId,
					messages,
					max_tokens: call.maxTokens ?? 1024,
				}),
			});
			if (!response.ok) {
				throw new Error(`gateway ${response.status}: ${await response.text()}`);
			}
			const body = (await response.json()) as {
				choices?: { message?: { content?: string } }[];
				usage?: { prompt_tokens?: number; completion_tokens?: number };
			};
			const text = body.choices?.[0]?.message?.content;
			if (typeof text !== "string") throw new Error("gateway returned no content");
			return {
				text,
				tokensIn: numberOr(body.usage?.prompt_tokens),
				tokensOut: numberOr(body.usage?.completion_tokens),
			};
		},
	};
}
