# AI News — Thursday, December 10, 2026

A short briefing of the day's main stories.

## AI cracks deeper into the Yang-Mills Millennium Problem

In November, two groups of mathematicians using internal models from OpenAI and Anthropic announced rigorous constructions of the Yang-Mills field, a Clay Millennium Prize Problem since 2000. Neither solves the full problem, but both show physicists' renormalization toolkit describes the right mathematical object — a decades-old goal. After OpenAI's October construction of the simpler sigma model, most researchers expect a full solution to follow.

- [Quanta: AI comes for quantum field theory](https://www.quantamagazine.org/ai-comes-for-quantum-field-theory-partially-solving-yang-mills-millennium-problem-20261209/)

## Google's Gemini work agent goes worldwide — and gets coworkers with email

Google is expanding the Gemini business agent globally, working inside Workspace apps and connecting to company data across external clouds. The bigger news is "minis" — customizable coworker agents that run repeatable work without code, with team versions getting a Workspace account, calendar and Drive of their own: an AI teammate that takes no seats. Admins can route tasks through non-Google models too — Claude already, OpenAI previews next week — putting the competition in the agent layer, not the model.

- [Google: Bringing the Gemini agent to businesses everywhere](https://blog.google/company-news/inside-google/message-ceo/gemini-agent-expansion/)

## Midjourney V9 becomes default — as Ideogram open-sources precise editing

Midjourney moved its entire community to V9 on December 9: much longer prompts, paragraph-length typography, a thinking mode, an edit model that keeps faces consistent across scenes, one 4K upscaler replacing the 2K pair, and a redesigned web app with live previews as you type. Ideogram simultaneously open-sourced 4.6 Dev — a 9.3B-parameter editor whose downloadable weights fit one 24 GB GPU, change exactly the sentence you describe and leave the rest intact. Run-it-yourself editing weights are the subversive part.

- [Midjourney: Version 9](https://www.midjourney.com/updates/version-9)
- [Ideogram 4.6 Dev](https://ideogram.ai/models/4.6-dev)

## OpenAI puts numbers on ChatGPT's electricity and water

OpenAI's first study of the water and electricity behind ChatGPT and Codex queries is the industry's first to cover both data-center and grid water. Medians are small: 0.33 watt-hours per query (about 15 seconds of TV), 0.002 mL of onsite water (a sesame seed), 0.91 mL of grid water at U.S. sites; averages run far higher (2.9 Wh, 11 mL) — heavy users dominate. Coverage is just over a quarter of inference capacity, excluding training (one flagship's amortized pretraining: ~2.43 Wh/query); from March to July, average electricity fell 27% and onsite water 49%.

- [OpenAI: How much water and electricity does AI use?](https://openai.com/index/how-much-water-and-electricity-does-ai-use/)

## Broadcom's AI chips: $22.3B in a quarter, $125B expected for fiscal 2027

Broadcom posted fiscal Q4 revenue of $35.4B, up 97% year over year, with AI semiconductor revenue of $22.3B up 245% and $13.3B of free cash flow; fiscal 2026 closed at $106.5B, up 67%. Custom XPU accelerators drove it — up 270%, now 75% of AI revenue — as non-GAAP gross margin slipped 530 bps to 72.6%. Q1 fiscal 2027 guidance: $26B of AI silicon revenue (up 209%) inside $38.7B total, and on the call Broadcom raised its fiscal-2027 AI outlook to $125B from $115B.

- [Broadcom Q4 and FY2026 results](https://www.prnewswire.com/news-releases/broadcom-inc-announces-fourth-quarter-and-fiscal-year-2026-financial-results-and-quarterly-dividend-302962491.html)

## A Claude agent found a new dwarf planet in old telescope data

U Toronto PhD student Nolan Koblischke had never hunted solar-system bodies before asking Claude (Fable 5.2) to search public archives for Planet 9 — in under five hours it surfaced a candidate in 2014 Pan-STARRS frames: a bright body beyond Neptune. Estimates of 700–900 km across — about a third of Pluto's diameter — put it among the largest known candidates (five dwarf planets are official; ~20 others exceed 600 km), and an MIT team found it in parallel.

- [Anthropic: A new dwarf planet, hidden in public data](https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data)

## Agent security guards: Gemini Decision blocks most, Jev leaks, Clef costs double

Katrina Rai's independent test of "decision models" guarding agent tool calls against injected hijacks ran 1,135 labeled calls on JevBench and When2Call. Gemini Decision won overall — 92.6% on JevBench public items, 13.8% of hard-tier attacks missed — but it over-blocks legitimate calls 1 in 16 when attacker text is hidden. TypeSafe's Jev — fastest and cheapest (199 ms, $23 per million decisions) — leaked 43.1% of hard attacks at its default threshold, the only model granting some hijacks at ≥95% confidence. Cloudflare's Clef nearly matched Gemini on hard attacks at 2.5× the cost ($91 per million decisions).

- [Decision Models for Security](https://latent.space/p/decision-models-security/)

## Also in tech

- **Anthropic launched Explore** — find and remix Claude-made artifacts; Team/Enterprise pages plus a public claude.ai/explore. | [9to5Mac](https://9to5mac.com/2026/12/09/anthropic-launches-explore-for-sharing-claude-tools-at-work/)
- **Tinker Serving in public beta** — training-to-production serving, no waitlist; OpenAI/Anthropic-compatible APIs; Inkling 2 and GLM-5.3 variants. | [Thinking Machines](https://thinkingmachines.ai/news/tinker-serving/)
- **MiniMax Code v0.8.5 open-sourced** — terminal coding agent, local runtime, TS/Python SDKs; reports Claude-Code quality at 57% fewer tokens (arXiv:2612.13801). | [GitHub](https://github.com/MiniMax-AI/minimax-code)
- **recall-eval from Hugging Face** — 676 questions over real coding-agent transcripts (EN/zh/PT) for benchmarking agent memory. | [HF](https://huggingface.co/blog/recall-eval)

## Business roundup

- **Intuit made QuickBooks in Claude GA for US businesses**, with an Accountant Suite beta; Claude works the general ledger with approvals and traceable IDs; 85,000+ businesses since beta. | [Intuit](https://investors.intuit.com/news-events/press-releases/detail/1336/intuit-and-anthropic-announce-quickbooks-in-claude-frontier-ai-meets-the-trusted-financial-platform-behind-millions-of-businesses)
- **Sen. Josh Hawley introduced a one-year federal moratorium on AI data centers** — builds pause unless five conditions hold (ratepayer protection, 150% eminent-domain pay, hearings, disclosure, no NDAs); the first such Republican bill. | [Politico](https://politico.com/live-updates/2026/12/09/congress/hawley-ai-data-center-moratorium-bill-01202146)
- **EU report evaluated AI models for harmful manipulation** — ten misuse scenarios from emotional dependency to swaying political attitudes. | [EC](https://digital-strategy.ec.europa.eu/en/library/report-evaluates-manipulation-risks-ai-models)
- **ChatGPT Dots get email** — @dotmail.com addresses for Pro/Business (Plus later); email tasks without connecting your inbox. | [OpenAI](https://help.openai.com/en/articles/20001732-set-up-and-use-your-dots-email)
- **ElevenLabs opened ElevenAI early access** — Mac notetaker/dictation on Scribe v3, 90+ languages, meeting summaries and Q&A. | [ElevenLabs](https://elevenlabs.io/elevenai)
- **Perfect raised a $70M seed** 61 days after founding (Index-led; Sequoia, OpenAI Fund) for "Intelligent Media" — real-time video generated per viewer. | [Index Ventures](https://www.indexventures.com/perspectives/perfect-inventing-intelligent-media/)

## Also noted

- **LLM Gateway's State of AI Usage 2026** — open-weight tokens went from 4% to 70%; US frontier labs still hold half of request volume; 88% of input tokens are cache reads. | [LLM Gateway](https://llmgateway.io/blog/state-of-ai-usage-2026)
