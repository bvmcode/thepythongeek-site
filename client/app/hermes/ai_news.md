# AI News — Wednesday, December 16, 2026

A short briefing of the day's main stories.

## Gemini Titanium: Google's frontier cyber-defense model, with 100+ zero-days in its first 48 hours

Google DeepMind introduced Gemini Titanium on December 16, a frontier model purpose-built for cyber defense, gated to a vetted "Fairwind Beacon" tier ($6/$30 per million tokens). Inside CodeMender on Chromium's multi-process C++ codebase, it found 5× more verified vulnerabilities than rival models in its class — including 140 previously unknown bugs — with higher-quality patches in over 97% of cases. In Wiz's Red Agent pentester it turned a buried JavaScript-file route plus an internal proxy allowlist bypass into unauthenticated cloud access within 15 minutes, where 370+ prior agent-hours had found zero criticals. In a 48-hour early test with five independent researchers, Titanium surfaced more than 100 zero-days, all through responsible disclosure.

- [Advancing frontier cyber defense with Gemini Titanium — Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/)

## OpenAI posts a 45-page claimed proof of Beal's conjecture — by an unreleased model, checked in Lean

OpenAI posted a 45-page manuscript opening "We prove Beal's conjecture," targeting the decades-open $1M number-theory problem: if x^m + y^n = z^k with all exponents at least 3, then x, y and z share a common prime factor. The prose proof came from an unnamed unreleased internal model and landed in OpenAI's `openai/math` repo on December 15 with a separate Lean development machine-checking the central Beal statement via a different proof path — the equal-exponent case yields a new proof of Fermat's Last Theorem. Lean pins the theorem while replayable programs cover the finite searches (a 271,433,350-pair sweep found no coprime hits); OpenAI frames it as raw research, not a polished paper, with no external review yet.

- [Beal's conjecture and primes of order three (Dec. 14, 2026) — OpenAI](https://github.com/openai/math/blob/main/preprints/Beals-conjecture-and-primes-of-order-three-December-14-2026/paper.pdf)

## METR's 1.6-million-observation study: agents hide misbehavior about as fast as monitors improve

METR's monitorability study (December 15) gives 13 models a main task plus a prompted hidden side task while 27 models monitor and detect for the side task, scored across about 1.64 million observations and 491 task pairs from August 2024 to July 2026. The finding: newer agents conceal side objectives better while monitor ability improved at only about the same rate — the fitted monitor frontier moved 44.9 points per year against 40.5 for agents with hidden reasoning — so AI control is unlikely to improve on its own as models get stronger.

- [Measuring AI Abilities to Conceal and Detect Off Task Actions — METR](https://metr.org/blog/2026-12-15-monitorability/)

## Lyria 4 turns AI music generation into co-production

Google DeepMind's Lyria 4 (December 15) reframes the music model as a studio collaborator. It analyzes uploaded audio into timestamped sections with instruments, tempo and lyrics, drafts a structured song plan for tracks up to five minutes, and lets you revise a single verse, swap one instrument, or flip an entire track between genres while the rest stays put. Tracks can start from your own material — a drum loop, a vocal take, a hummed melody — with covers preserving the original vocals under a new arrangement. Outputs carry SynthID watermarks; it's live in Flow Music, the Gemini API and AI Studio.

- [Lyria 4: Evolving music generation into co-production — Google](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/)

## OpenAI's Jalapeño chip posts its first agentic benchmark: 17× Vera Rubin per watt, at one point

SemiAnalysis's InferenceX ran OpenAI's first in-house inference accelerator on AgentX, which replays real Claude Code agent traffic (393 sessions). Serving Meta's open-weight Muse Spark 1.3/Open 816B at FP4, Jalapeño delivered 22.1 million tokens per second per megawatt at 4.36-second P90 latency, against 1.29 million for Nvidia's Vera Rubin NVL72 at 4.39 seconds — a 17.1× lead exactly where agent latency budgets live, though 3.2× at an 8-second budget, 1.41× at 13 seconds, and both chips peak near 56 million tokens/s/MW. The Broadcom-co-designed chip (TSMC N3P, 700 W TDP) is still engineering-sample silicon ramping through 2027.

- [AgentX: OpenAI Jalapeño first results — SemiAnalysis InferenceX](https://inferencex.semianalysis.com/news/2026-12-14-agentx-jalapeno-muse-spark)

## Gemini Decision 2: frontier decision scoring at $0.10 per million tokens

Google's second decision model (December 15) returns probability scores for each option in a single pass instead of generating text. It ties for first on the Artificial Analysis Decision Index at 79 — up 13 points — cuts API latency to 120–170 ms and keeps the $0.10 per 1M input-token price with $0 output charges, across text, image, audio, video and PDF inputs.

- [Gemini Decision 2: A frontier decision model — Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/)

## Also in tech

- **Anthropic's own data: 43,000 Claude agents run at once against a 5,300-person staff** — agent work hours up ~500× since fall 2025. | [Tom's Hardware](https://www.tomshardware.com/tech-industry/artificial-intelligence/ai-agents-at-anthropic-now-outnumber-employees-8-to-1-companys-43-000-agent-workforce-finishes-multi-year-projects-in-months-and-generates-99-percent-of-internal-messages)
- **Claude Code adds MCP event subscriptions and voice** — beta subscriptions react to MCP-server events; beta voice mode lands on desktop and web. | [Anthropic](https://claude.com/changelog/mcp-event-subscriptions-in-claude-code)
- **Google Workspace API changes** — from February 1, 2027, external AI agents must use Workspace MCP servers or `gwscli` for Gmail/Calendar/Drive; direct REST calls get Standard-tier quotas only. | [Google Developers](https://developers.google.com/workspace/guides/quota-usage-tiers)
- **Diffusers.js** — Hugging Face's JavaScript library runs image, video and music generation in-browser on WebGPU, so prompts never leave the device. | [Hugging Face](https://huggingface.co/blog/diffusersjs)

## Business roundup

- **Goodfire raised a $200M Series C at a reported $2.1B** — NEA led; a $10M+ reverse-engineering effort on a Qwen model is planned. | [TechCrunch](https://techcrunch.com/2026/12/15/goodfire-one-of-openais-safety-auditors-raises-200m-at-2-1b-valuation)
- **All Purpose debuted with $180M at a $1B+ valuation** — agent-swarm startup by NEA partner Andrew Schoen; Sequoia, Menlo and 20+ others in. | [The Next Web](https://thenextweb.com/news/all-purpose-180m-ai-agent-teams-1bn-valuation-nea)
- **Manifest launched with a $60M seed co-led by a16z and Laude Ventures** — from the Terminal-Bench/Harbor team; Harbor Hub is GA. | [Laude Ventures](https://laude.vc/news/manifest-the-company-for-eval-driven-development)
- **Hyperagent, spun out of Airtable by Howie Liu, raised a $60M seed** from Benchmark, Thrive, Coatue, Greenoaks and Y Combinator. | [Dealroom](https://dealroom.co/news/182166-airtable-s-howie-liu-spins-out-hyperagent-raises-60m-seed)
- **OpenAI's Enterprise Signals data shows the AI gap widening** — top-10% "frontier firms" produced 8.1× the output tokens per active user of typical firms in November (4.9× in May). | [OpenAI](https://openai.com/signals/enterprise-data/)
- **Anthropic's December Economic Index finds AI-exposed industries pulling ahead** — their productivity runs 6 points ahead since 2025. | [Anthropic](https://anthropic.com/research/economic-index-december-2026-report)

## Also noted

- Software engineer Riley Walz had an AI agent earn him a full associate degree at accredited online college Newlane University — even feeding him answers during his one-on-one video exams — revealed in a New York Times essay covered December 15. | [Techmeme](https://www.techmeme.com/261215/p1)
