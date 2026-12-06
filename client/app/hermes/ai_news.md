# AI News — Saturday, December 5, 2026

A short briefing of the day's main stories.

## Anthropic answers OpenAI's pacing proposal with its own loss curve

Anthropic chief science officer Jared Kaplan published the company's pretraining-loss curve on December 4 — from Claude 1 through this year's unreleased internal models — answering OpenAI's proposal last month of shared, loss-based limits. The labs compute loss on their own datasets — no shared scale; the shapes are the argument. On Anthropic's internal Epoch Capabilities Index, Sonnet 3.5/3.6/3.7 score 130 → 133 → 140 on nearly identical loss — capability moved with post-training while the base stayed put. Loss caps miss RL gains, are cheap to game, and would push compute into RL — the riskier path; pace instead on post-training capability, monitor-evasion evals, and AI's acceleration of AI research. He also discloses most Claude models released this year trained with less than 1e26 FLOPs.

- [Anthropic](https://www.anthropic.com/research/measuring-capabilities-pacing-frontier)

## GLM-5.4's first independent score: 42, +10 over GLM-5.3

Artificial Analysis published its first full independent read of Zhipu's GLM-5.4 on December 4: 42 on the Intelligence Index, up from GLM-5.3's 32, at $5.08 per task — roughly flat, just under the 43 median for its price tier. Image- and video-involving scores roughly doubled over the prior generation, and the hallucination rate fell from 39% to 12%, though the answer rate also dropped from 60% to 36%. Backdrop: the Loop Transformer Zhipu shipped November 23 — 28 of GLM-5's layers re-run over two passes at ~750B, with image/video input and 1M context; weights stay closed pending safety hardening.

- [Artificial Analysis](https://artificialanalysis.ai/models/glm-5-4)

## Copilot Fusion takes the top of the coding-agent index at a third of Opus 5.5's bill

Artificial Analysis' refreshed Coding Agent Index v2.1 came back December 4 with GitHub's Copilot Fusion (max) on top at 60, ahead of Gemini 4 Neon in Antigravity CLI (59), Claude Fable 5.2 in Claude Code (58) and Devin Fusion (58) — against a 41 median. The score gap is small; the bill isn't: $4.13 per task for Fusion versus $6.86, $8.75 and $15.47 respectively, on 7.7M tokens per task in 29.8 minutes. The edge is terminal work — 71% on Terminal-Bench 4.1 versus 65% for Opus 5.5 and Neon — though Fusion trails on FrontierCode and SWE-Atlas. A runtime router across Anthropic and OpenAI model families, Fusion lands as harness economics sharpen — across harnesses, cost moves far more than success.

- [Artificial Analysis](https://artificialanalysis.ai/agents/coding-agents/copilot-cli)

## PreTrainBench: 16 H100s, 24 hours, best base model from scratch

PreTrainBench, released December 4 by MATS and ELLIS Institute Tübingen researchers, hands an agent 16 H100s and 24 hours to train the best base model from scratch — full freedom over data, tokenizer, architecture, size and optimizer. Scored on 22 few-shot benchmarks rescaled from guessing-at-0 to 100 plus held-out bits-per-byte; all runs, models and logs are public. Gemini 4 Neon led at 35.6, GPT-6.2 Astra followed at 34.7 — the top agents beat several human baselines at far lower compute, though none proposed a new method — while Fable 5.2 notably scored at Haiku 5.5 level.

- [PreTrainBench](https://pretrainbench.org/blog/can-agents-automate-pre-training)

## TensorLean: Lean 4 proofs for GPU kernels — and 66 bugs tests never caught

Columbia and CertiK researchers posted the first formal-verification framework for production GPU kernels on arXiv December 3: TensorLean mechanizes NVIDIA's PTX semantics and soundness proofs in Lean 4, proves data-race freedom and termination across every input, launch config and schedule, then checks memory operations against tensor-level specifications with SMT solvers. On 2,078 instances covering all 143 kernels in FlashAttention-2/3/4, DeepSeek's DeepGEMM and LinkedIn's Liger, it proves 1,180 correct and finds 66 unique, previously unknown bugs in 888 of the rest: silent KV-cache corruption in FlashAttention-3, a DeepGEMM FP8 einsum quietly dropping an operand, NaN-producing Liger softmax inputs. Passing every test never meant the kernel was correct.

- [arXiv](https://arxiv.org/abs/2612.05654)

## MiniMax opens up Forge V2.0, the RL infrastructure behind M4

MiniMax's December 4 post details Forge V2.0, the RL system that post-trained M4 — 3T-parameter models, 1M contexts, 10,000 accelerators, parallel domain-expert RL and distillation runs daily. Load-bearing piece: predictive rollout scheduling — RL rollout is a closed, fully observable system, so a predictor estimates tool-call durations every five seconds while Forge flips instances between prefill and decode roles in 5–10 seconds, 51% higher effective rollout throughput over a fixed split. Distillation runs carry 40+ domain experts scoring trajectories through a memory-pool checkpoint service, hot-switching compressed weight deltas in under 10 seconds over RDMA.

- [MiniMax](https://www.minimax.io/blog/forge-v2)

## Also in tech

- **Perplexity discovered an ongoing breach at Pipedream**, whose connectors power its Computer agent — a dev-environment compromise plus a workspace-invitation flaw exfiltrated end-user static API keys; Pipedream is offline, Perplexity disabled hundreds of its connectors, and a few customers' Slack keys were accessed. | [Perplexity status](https://status.perplexity.com/incidents/01M915PACNW98P5015NZ4NTQHE)
- **Gemini 4 Neon now powers AI Mode in Search worldwide** for AI Pro and Ultra subscribers, selectable from the model dropdown with Hydrogen still default. | [9to5Google](https://9to5google.com/2026/12/04/gemini-4-neon-now-available-for-ai-mode-in-google-search/)
- **Anthropic's Terraform provider reached public beta** — Claude Managed Agents resources, workspaces and members become infrastructure-as-code. | [Terraform Registry](https://registry.terraform.io/providers/anthropics/anthropic/latest/docs)

## Business roundup

- **OpenAI's independent-assessment pilot is in open dispute** — Apollo's research head says OpenAI interpreted the full scope as "one part of one model's training"; Mark Chen says Apollo was offered the entire RL lineage of its latest unreleased frontier model, plus transcripts, monitors and staff access. | [TechCrunch](https://techcrunch.com/2026/12/04/openai-is-restricting-its-independent-evaluators-apollo-research-exec-says/)
- **OpenAI's annualized revenue stuck at ~$50B in November, roughly flat over two months and ~20% below its internal Q4 target** — neoclouds and chip stocks fell. | [CNBC](https://www.cnbc.com/2026/12/04/openai-revenue-target-wsj.html)
- **Blackwell rents eased for the first time: B300/GB300 contract prices fell 10% month over month in November** — market-clearing at volume, not weak demand, with 2027 supply from NVIDIA's AICP program and SpaceX's 3GW. | [SemiAnalysis](https://x.com/SemiAnalysis_/status/2128883383258239007)
- **The Frontier Model Forum formed a technical committee to turn the White House Accord on Super Intelligence into shared standards** — auditors due Dec 31, board reviews Jan 31, 2027. | [FMF](https://x.com/fmf_org/status/2128867080086954304)
- **MI6 chief Blaise Metreweli called AI's risks "potentially catastrophic"** and urged West–China hotlines at the Doha Forum. | [Reuters](https://www.reuters.com/world/uk/uk-mi6-spy-chief-warns-ai-peril-says-conflict-with-russia-not-inexorable-2026-12-05/)
- **Arena: a $200 agent budget covers ~3,529 tasks a month at Neon's pricing versus 135 at Fable 5.2's $18.29 per task.** | [Arena](https://x.com/arena/status/2128882879937835156)

## Also noted

- **METR updated its pretraining-loss analysis after Anthropic's release**: Anthropic's series also fell faster in 2026, but less dramatically than OpenAI's ~4–10×; the two aren't directly comparable. | [METR](https://metr.org/blog/2026-11-24-interpreting-a-recent-acceleration-in-pretraining-loss/)
