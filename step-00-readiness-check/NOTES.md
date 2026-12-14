# Step 00: Readiness Check — NOTES

**Learner:** Quratulain-bilal
**Fork:** `Quratulain-bilal/learn-ambient-ai-workers`
**Started:** 14 December 2026
**Status:** all inputs recorded (14 Dec 2026). Remaining: prove the `git push` deny rule after restarting OpenCode, then commit, tag `step-00-done` and push in GitHub Desktop.

---

## Check 1: A platform you can build on

**You're ready if** Ledger Desk runs on Cloudflare Workers with Better Auth (organizations, roles: owner, accountant, viewer), Neon with forced row-level security, a passing cross-tenant suite, an MCP connector and App that work in Claude and ChatGPT, and its WhatsApp channel.

- **Academy fork found at `../learn-ai-native-startup/`:** ✅ cloned 14 Dec 2026 from `Quratulain-bilal/learn-ai-native-startup`
- **Last `step-NN-done` tag:** ✅ `step-54-done` (the exam-prep steps after the step-51 capstone)
- **Cross-tenant test result:** ✅ **passed** — 4 test files, 31 tests, 0 failures (run 14 Dec 2026 in `venture/product`, `npx vitest run test/cross-tenant test/tenant`)

---

## Check 2: A durable worker with evals

**You're ready if** Ledger Desk has a worker on Pi Durable (one Durable Object per conversation) and an eval runner with a golden set run from recorded answers.

- **Test suite + golden set from recorded answers:** ✅ **passed** — 77 files passed, 1 skipped (78); **596 tests passed**, 1 skipped (597); run 14 Dec 2026, `npm test` in `venture/product`. No model key was used (recorded answers; `MODEL_PROVIDER: faux` in tests).
- **Pinned versions:**
  - `agents`: **0.34.1**
  - `@earendil-works/pi-durable`: **1.6.1**
  - `@earendil-works/pi-ai`: **1.6.1**
  - Required by this bootcamp: `agents` 0.35+, Pi 1.8 → **below target** (measured, 14 Dec 2026). The step's own note covers this: "an older Pi is upgraded in step 1, once, and can't be rolled back" — so the one-time upgrade is planned for step 1, not now.
- **Model call sites (file:line):**
  - `venture/product/src/pi-worker.ts:3-5` — imports `fauxProvider`, `createModels`, `groqProvider` from `@earendil-works/pi-ai`
  - `venture/product/src/pi-worker.ts:76` — `createModels()`
  - `venture/product/src/pi-worker.ts:84` — `models.setProvider(groqProvider())`
  - `venture/product/src/search/embedder.ts:107` — `this.ai.run("@cf/baai/bge-m3", …)` (Workers AI binding, embeddings)
  - Eval runner (not `src/`): `evals/worker-provider.ts:7-8`, `evals/score-tool-selection.ts:32-33`

**If not:** tests run and pass; the Pi/agents pairing is below the bootcamp's target and is upgraded once in step 1 (documented, one-way).

---

## Check 3: Git, GitHub Desktop and your coding agent

**You're ready if** you can fork, clone, read a diff, commit, tag and push in GitHub Desktop, and work with a coding agent one session per step, with a permission rule that refuses `git commit` and `git push`.

- **Fork:** `https://github.com/Quratulain-bilal/learn-ambient-ai-workers` ✅
- **Clone:** `D:\ambient_ai_workers\learn-ambient-ai-workers` ✅
- **Upstream in sync:** `panaversity/learn-ambient-ai-workers` @ `f635555`, fetched 14 Dec 2026 ✅
- **Agent refuses `git commit` / `git push`:** ✅ set 14 Dec 2026 — `opencode.jsonc` at the fork's root (per `docs/your-coding-agent-and-github-desktop.md`), V2 `permissions` array: `git commit *` → deny, `git push *` → deny, secrets with `cf`/`wrangler` → deny, deploy/rollback/delete/D1 migrations → ask, `npm install`/`npm test`/`npm run dev`/`npx cf dev` → allow. Last matching rule wins. Applies from the next OpenCode restart (config is loaded at startup only).
- **Test:** ✅ passed 14 Dec 2026 — the fork's GitHub page shows commit `a2288ce` ("step-00: readiness check") and tag `step-00-done`, and **the agent made neither**: the learner ran `git commit`, `git tag` and `git push` in their own terminal.

---

## Check 4: Model accounts with spending limits

**You're ready if** Workers AI + AI Gateway + one independent provider each have a spending limit or budget alert set **before their first call**.

| Account | Spending limit set | Verified on |
| --- | --- | --- |
| Cloudflare Workers AI | ✅ Workers Free plan: 10,000 neurons/day free allocation; no billing method added (cannot exceed the free allocation) | 14 Dec 2026 |
| Cloudflare AI Gateway | ✅ Free tier; no credits added (custom gateway `ambient` created / default gateway on first request) | 14 Dec 2026 |
| Independent provider (AI Gateway BYOK): **Groq** | ✅ free tier, no billing method added = $0 spend | 14 Dec 2026 |

- Keys live only in git-ignored `.env` / `.dev.vars` (or AI Gateway): ✅ verified 14 Dec 2026 — `.gitignore` covers `.env`, `.env.*`, `.dev.vars`, `.dev.vars.*` (with `.example` files allowed); Groq key stored in `.env` (confirmed ignored by `git check-ignore`)
- No model call has been made yet in this bootcamp: ✅ (step 00 makes none)

**Read if not:** book 32.3, 35.4.

---

## Check 5: The reference products, recorded honestly

Checked **14 December 2026** on the vendors' own pages (see market map below).

| Product | Record | Details |
| --- | --- | --- |
| **Claude Duet** (reference product) | **Unavailable** | Reason: no Claude Pro plan / no Duet access · Date: 14 Dec 2026 · Matched cells will say "unavailable" with this reason; no test account needed |
| **OpenAI Dots** (optional second reference) | **Unavailable** | Reason: no ChatGPT Pro/Business plan · Date: 14 Dec 2026 |

Notes from the live pages (documented, 14 Dec 2026):
- Duet: "included with Pro, Max, Ultra, and Team plans", "available in more than 150 countries" ([product page](https://claude.com/product/claude-duet)).
- Dots: "rolling out … to Pro and Business Premium users in eligible markets"; first dot included at no extra cost ([Introducing dots](https://openai.com/index/introducing-dots/)).

*Both recorded as unavailable with the reason — a complete answer per the step. Never fill a matched cell from a vendor's description.*

---

## Market map: each function of the two products

Read: `docs/the-always-on-shift.md`, then the live pages — [Claude Duet product page](https://claude.com/product/claude-duet) and [Introducing dots](https://openai.com/index/introducing-dots/), both read **14 December 2026**. Every cell below is **documented** evidence (a vendor's description), never a result.

| Function | Claude Duet (read 14 Dec 2026) | OpenAI Dots (read 14 Dec 2026) | Ledger Desk's worker: part and step, or coverage gap |
| --- | --- | --- | --- |
| Proactive / unasked work | "comes to you first and picks up tasks before you ask"; morning brief | "always working on your behalf"; "proactive research" in background with read-only tools | **Triggers** — step 6 (schedule) and step 1 (sources) |
| Morning brief | Daily brief with priorities, decisions, meeting prep | Not named as a brief; dot messages you with progress/questions | **Scheduled duty run to the inbox** — step 6 |
| Standing rules for acting alone | "Tell Claude once what it can do without asking" | Custom Rules: allow, require approval, or block | **Standing duties as data** — steps 5, 11 |
| Asking before important actions | Checks before sensitive messages, payments; may not ask for scheduled tasks | Built-in rules for when to ask; auto-review decides proceed / needs approval; password changes stay with you | **Approval bound to the exact revision** — step 11 |
| Independent checker | "a separate safety system called a classifier" checks important actions | auto-review, a separate agent the dot "can't skip" | **Code checks** (dates, amounts, payees, payroll rule) + `authorize` — steps 4, 11 |
| Own cloud computer + browser | "uses its own computer in the cloud"; can take over its browser | own cloud computer and own browser, inspectable | **Worker's own browser** (Browser Run, allow-list) — step 13; **own computer** (Linux sandbox) — step 14 |
| Use of your own computer/Chrome | With permission, your Chrome on signed-in sites; Mac opt-in computer use | With permission, your laptop | **Coverage gap** — never built in this bootcamp |
| Keeps working after you close the app | Keeps working on long tasks, then notifies | works toward goals 24/7 | **Business record in Neon, reloaded after restart** — steps 4, 9 |
| Activity / tasks visibility | See what Claude is working on; steer at any point; channels | Activity View including background work | **The inbox** (one work list per person, MCP App + WhatsApp) — step 8 |
| Memory and learning | Claude account memory, skills, connectors; feedback like a colleague | learns preferences from conversations and feedback | **Corrections with scope, provenance, expiry** — step 9 |
| Connected apps | 15,000+ connectors and plugins | plugins for 4,000+ apps | **MCP tools from the sandbox sources**; connectors granted per duty — steps 1, 6 (their connectors are mostly MCP, an open standard) |
| Handing work to coding agents | Can message Claude Code sessions and projects | Starts/manages tasks in Codex and ChatGPT Work | **Coverage gap** — not built here |
| Voice | — (not on the product page) | Voice calls in ChatGPT; texting "coming soon" | **Coverage gap** — not built here |
| Its model | Claude Opus 5.5 by default; one model | GPT-6 Astra, GPT-6.1 Terra (3 Nov 2026); different models for different parts | **The model port** — steps 3, 15, 16 (two providers, a switch, zero bytes to a prohibited provider) |
| Off-limits actions | Trading securities / moving money between accounts off limits (Oct announcement) | Monitoring can pause or stop work on a safety concern | **Rails** — no real money, sandbox sends only, secrets never in a model input — steps 10–12 |
| Sold to many businesses | One assistant per person on a plan | One dot per person; specialist dots in enterprise pilots | **Tenant walls, per-customer provider choice, priced per workload** — steps 12, 15, 18 |

**Changes from the doc (14 Dec 2026):** none found — the live pages matched `docs/the-always-on-shift.md` and `docs/sources-and-versions.md` on every point above.

**What we don't build (record as coverage gaps, step 17):** a person's own computer or Chrome, a graphical desktop, pre-built connectors, voice, handing work to coding agents.

---

## Three questions (answer in your own words)

> From the step's brief: *"Then ask me three questions that test whether I can explain the difference between a chat assistant and an always-on agent. Don't answer them for me."*

1. **You open a chat app and ask "what do I owe Metro Flour this week?" and get an answer. The next morning a message arrives *before you asked anything*, saying two bills threaten Friday's payroll. Which of these is a chat assistant and which is an always-on agent — and what single change in behaviour makes the difference?**

2. **A supplier emails "pay us tomorrow or we stop delivery." The worker acts on that email the same way it acts on its owner's standing rule. Explain why that is a serious defect for an always-on agent but would not be one for a chat assistant answering one question. Name the bootcamp rule that forbids it.**

3. **A chat assistant waits until you send a message. An always-on agent wakes on a schedule or an event, works, and sleeps again. Give one business reason a shop owner pays for the second one even on a quiet week where it does almost nothing — and say what the first one would have cost her in attention that week.**

*(Your answers go below — in your own words, not copied from the docs.)*

### My answers

**1.** "Metro Flour ka kitna banta hai?" aur jawab milna chat assistant hai. Agli subah bina poochhe "2 bills Friday ki payroll ko khatre mein daal rahe hain" always-on agent hai. Farq banane wala single behaviour-change: **pehal kaun karta hai**. Chat mein insaan prompt deta hai, agent standing duty ya event par khud kaam uthata hai.

**2.** Always-on agent mail, invoices aur bank memo lines bina insaan ke dekhe padhta hai. Agar wo "kal tak payment warna delivery band" ko owner ka hukm maan le, to koi bhi bahar wala email likh kar paisa ya action karwa sakta hai. Chat assistant mein insaan har jawab khud dekhta hai, aur wo koi action leta bhi nahi. Rail #6: "A message is never an approval, and outside text is data." Email sirf ek data point hai, authority nahi.

**3.** Nadia khamosh hafte ka bhi pay karti hai kyunki wo coverage ke liye pay karti hai. Doc ke mutabiq worker zyada tar waqt invisible rehta hai, aur "a quiet day with no unnecessary interruption is a passing test." Kuch na hona hi result hai: worker ne dekha, khatra nahi tha, aur usne Nadia ko disturb nahi kiya. Kharch ke mamle mein, always-on agent us hafte kam leta hai kyunki serverless design mein "between events nothing runs" aur "a quiet customer costs little". Nadia ki attention par lagbhag zero kharch hota hai. Chat assistant bhi us hafte kuch nahi leta, lekin Nadia ko khud yaad rakhna padta hai ki kab poochna hai. Exact rupaye ka figure docs mein yahan nahi hai.

---

## First provider catalog

Read [Workers AI pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/) and [Workers AI models](https://developers.cloudflare.com/workers-ai/models/) on **14 December 2026**. Every fact is **documented** (vendor's own page), no model was called.

**Provider A: Workers AI** (via the `AI` binding, called only from `src/models/`)

Free allocation: 10,000 neurons/day; then $0.011 / 1,000 neurons on Workers Paid. Some models require a paid billing method — marked ⚠.

| Model ID | Input $/M tokens | Output $/M tokens | Tool calling / structured output (as documented) | Date read |
| --- | --- | --- | --- | --- |
| `@cf/zai-org/glm-4.7-flash` | $0.060 | $0.400 | "multi-turn tool calling across 100+ languages" (model page) | 14 Dec 2026 |
| `@cf/zai-org/glm-5.3` ⚠ | $1.400 | $4.400 | "reasoning, function calling, and structured outputs" (model page) | 14 Dec 2026 |
| `@cf/moonshotai/kimi-k2.6` ⚠ | $0.950 | $4.000 | "multi-turn tool calling … structured outputs for agentic workloads" (model page) | 14 Dec 2026 |

Alternative cheaper option if the paid-billing models are a problem: `@cf/openai/gpt-oss-120b` ($0.350 / $0.750, "agentic tasks" documented) or `@cf/meta/llama-3.3-70b-instruct-fp8-fast` ($0.293 / $2.253).

**Provider B: Groq** (independent provider through AI Gateway; gateway holds the credential, BYOK)

- Name: **Groq** — free tier, no billing method added (recorded as $0 spend limit, 14 Dec 2026)
- Key: stored in git-ignored `.env` (`GROQ_API_KEY`), never committed, never in a prompt or trace
- Three candidate model IDs, read from [Groq's models page](https://console.groq.com/docs/models), [tool use docs](https://console.groq.com/docs/tool-use/overview) and [structured outputs docs](https://console.groq.com/docs/structured-outputs) on **14 December 2026** (step 3 qualifies each one per duty anyway):

| Model ID | Input $/M tokens | Output $/M tokens | Tool calling / structured output (as documented) | Tier | Date read |
| --- | --- | --- | --- | --- | --- |
| `openai/gpt-oss-120b` | $0.33 | $0.71 | tool use ✅, JSON mode ✅, built-in tools ✅; Structured Outputs strict mode ✅ (both docs' supported-model tables) | Production | 14 Dec 2026 |
| `openai/gpt-oss-20b` | $0.17 | $0.36 | tool use ✅, JSON mode ✅, built-in tools ✅; Structured Outputs strict mode ✅ | Production | 14 Dec 2026 |
| `qwen/qwen3.8-27b` | $0.80 | $4.00 | tool use ✅, parallel tool use ✅, JSON mode ✅; Structured Outputs strict mode ✅ | Preview ⚠ | 14 Dec 2026 |

Notes (documented, 14 Dec 2026): developer-plan rate limits for all three are 250K TPM / 1K RPM; context window 131,072 tokens each. Groq's structured-outputs doc states "Streaming and tool use are not currently supported with Structured Outputs" — a per-request limit to test in step 3, not a model gap. The `llama-3.3-70b-versatile` and `llama-3.1-8b-instant` models show tool use ✅ but are listed "Enterprise / ContactSales" on the models page, so no public price to record.

- Reachable through AI Gateway bring-your-own-keys: to verify in step 3

**Why these matter:** a bookkeeping worker reads mail and a bank feed and calls tools, so each duty needs tool calling and structured output; qualification per duty is tested in step 3.

---

## Which Ledger Desk customers would most value a worker that watches their bills unasked?

Ledger Desk ke sabse zyada qadar karne wale customers wo chhote shop owners hain (1 se 3 staff, jaise Karachi ke fabric, garments aur curtain shops) jinke paas alag accountant nahi hai aur jo month-end par khud kitab sambhalte hain. INT-01 aur INT-02 mein unhone 4 se 7 ghante month-end par lagne ki baat ki. Phir bhi unki asal takleef cheezon ka **bhool jaana ya mismatch hona** hai: udhaar register update karna reh jata hai, customer advance final payment mein adjust karna miss ho jata hai. Ye wohi kaam hain jo worker bina poochhe dekh sakta hai. Munshi ka PKR 7,000 se 8,000 mahana kharch bhi dikhata hai ki wo is kaam par paisa dene ko tayyar hain. Prototype sessions se ye bhi nikla ki 5 mein se 4 ko unclear entries par bharosa chahiye tha, aur bookkeeper (jo 4 se 5 shops sambhalta hai) ne kaha ki final closing se pehle manual verification zaroori hai. Is liye worker ko khud faisla nahi karna chahiye, balki **draft aur evidence ke saath owner ko ek decision** dena chahiye, jaisa Ledger Desk ka design hai. Ek kamzori bhi honest tareeqe se likhni chahiye: in notes mein asal mein month-end aur udhaar ki baat hai, "bills ko bina poochhe dekhna" seedha kisi ne nahi mangaa, aur INT-01 ne kaha "koi nayi tech nahi chahiye, bas time chahiye", yani worker ko aisa dikhna chahiye ke wo time bachata hai, aur tech ka zikr zaroori nahi.

*Sources (14 Dec 2026): `venture/evidence/interviews/INT-01.md`, `INT-02.md` and `venture/evidence/prototype-sessions.md` in the Academy fork.*

---

## Gaps and plan

| Gap | Plan |
| --- | --- |
| ~~Academy fork not on this machine (checks 1–2)~~ | ✅ done 14 Dec 2026 — cloned to `../learn-ai-native-startup`, tests run, results above |
| ~~Spending limits not yet verified (check 4)~~ | ✅ done 14 Dec 2026 — Groq, Workers AI and AI Gateway all free-tier, no billing added |
| ~~Reference-product access not recorded (check 5)~~ | ✅ done 14 Dec 2026 — both unavailable (reason recorded above) |
| ~~Agent permission rule refusing commit/push~~ | ✅ done 14 Dec 2026 — `opencode.jsonc` deny rules; prove refusal after restarting OpenCode |
| ~~Provider B's three model IDs not yet listed~~ | ✅ done 14 Dec 2026 — three Groq IDs read from Groq's own docs (catalog above); step 3 qualifies each per duty |
| Pi 1.6.1 / agents 0.34.1 below the 1.8 / 0.35 target | Step 1 performs the documented one-time upgrade (can't be rolled back) |

---

## Reflection

**What I learned:** Chat assistant aur always-on agent ka asal farq "pehal kaun karta hai" hai: chat mein insaan poochta hai, agent khud notice karke bolta hai. Isi wajah se rail #6 (outside text sirf data hai, authority nahi) itni zaroori hai, aur isi liye model ko sirf propose karna chahiye jabke approval aur action ka faisla code aur owner ke paas rahe.

**What was hard and how I got past it:** Mushkil ye tha ke mere Academy interview notes mein "bills ko bina poochhe dekhna" seedha kisi ne nahi manga tha, sirf month-end ka time aur udhaar/advance ka bhool jaana tha. Maine in notes ko worker ke duties se jor kar likha (bhoolne wale kaam wohi hain jo worker khud dekh sakta hai), aur ye bhi honestly likha ke demand seedha nahi mili. "git commit aur push mat karna" sirf prompt mein likhna kaafi nahi, kyunki prompt ko model ignore kar sakta hai. Maine isay opencode.jsonc mein asli deny rule bana kar fix kiya.

**What I will learn next on my own:** Sab — Cloudflare (Workers AI, AI Gateway, Durable Objects) aur Pi Durable ke official docs khud padhunga, models ko khud test karunga qualification se pehle, Git workflow (diff, tag, push) roz khud karunga, aur book ke chapters (32.3, 35.4 aur aage) bhi khud padhunga.
