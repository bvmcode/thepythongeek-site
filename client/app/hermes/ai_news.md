# AI News — Tuesday, December 8, 2026

A short briefing of the day's main stories.

## Labs are rewinding the web to teach models to forecast

Point-in-time web search turns the internet's history into an RL environment — an agent answers a time-bound question using only the web as it was then, graded against what happened. Parallel's Lookback serves Search and Extract results from a past as_of date, never fetching the live page — zero confirmed leaks across 224,550 launch-test results — at $1 per 1,000 requests. Perplexity's Time Machine trained GLM-5.3 Flash to forecast Polymarket events — live-web training leaves ~90% of groups zero-gradient (answers leak) vs ~25% under the cutoff — and held-out reward rose 0.77 → 0.80, past the market's own 0.79. Exa shipped Snapshot in September, and Epochal — three ex-xAI founders, $100M in personal backing — claims a trillion indexed pages.

- [Latent Space: How Web Time Travel Helps Post-Train Models in Forecasting](https://latent.space/p/time-travel/)
- [Parallel for Model Labs](https://parallel.ai/blog/parallel-for-model-labs)

## Reflection AI finishes pretraining an 839B open-weight base

Reflection AI completed pretraining for Beam 2, a sparse MoE with 839B total and 39B active parameters, trained on 30.7T tokens at 32K context. In bits per byte (0.3823 vs Beam Base's 0.3990) it beats every open-weight base Reflection evaluated on held-out sets — a 2.03× compute-efficiency gain credited to its four-stream norm-pinned residual architecture, MuonH optimizer, quantile load balancing and GLAD-MTP decoding. A power-law fit predicted the final loss within ~1% across a 360× compute extrapolation; training goodput rose from 76.9% to 92.4% with zero rollbacks. Reflection also calls for an independent standard for pretraining perplexity evals.

- [Reflection: Pretraining Beam 2](https://reflection.ai/blog/pretraining-beam2)

## OpenAI is stealth-routing Codex to an unannounced model

When some Codex users pick GPT-6.2 Astra, OpenAI is quietly serving an unannounced model tester @legit_api calls "Astra Next" — faster and more token-efficient than 6.2 Astra, finishing the same tasks 30–50% faster on Max effort, mostly via token efficiency. Another tester logged the same work at 33 minutes versus 45. Some see the switch in ChatGPT too. OpenAI has confirmed nothing (TestingCatalog bets "GPT 6.3 Astra"), but the routing lands the same week GitHub pushed per-turn multi-model routing to GA.

- [TestingCatalog](https://www.testingcatalog.com/openai-routes-some-codex-users-to-gpt-6-3-astra/)

## Cohere ships open-weight speech recognition

Cohere released Transcribe 2 and Transcribe 2 Nano, Apache 2.0 speech models with published weights. Cohere says Transcribe 2 posts the lowest English word error rate of any open-weight model as of December and ranks first on the Open ASR Leaderboard, running roughly 8,700× real time (Nano tops 20,000×); vLLM added day-0 support with word timestamps. Local transcription has lived on Whisper-era models for years.

- [Cohere Transcribe 2](https://cohere.com/blog/transcribe-2)

## The serving stack gives memory back

Two releases attack inference's largest fixed cost. vLLM, with NVIDIA and Alibaba Cloud, cut its colocated-RL sleep footprint from 16,730 MiB to 3 MiB per GPU on a GB300 node — dropping CUDA contexts, NCCL comms and the CUDA-graph pool — wake takes 4–7s after the first cycle vs a 135–175s restart, accuracy unchanged. MiniMax open-sourced MFlashKV (MIT), serving KV-cache blocks straight from NVMe SSDs instead of HBM — Chinese-made SSDs run ~99.4% cheaper per gigabyte — matching the all-HBM baseline on time per output token by prefetching blocks two layers ahead.

- [vLLM sleep mode](https://vllm.ai/blog/2026-12-07-sleep-whole-gpu/)
- [MiniMax MFlashKV](https://minimax.io/blog/mflashkv-open)

## Coding agents go multiplayer — and learn to shop by the turn

Grok Build, formerly Cursor, made Cloud Agents multiplayer by default: mention @Build in Slack, Teams, Linear or Jira, or @cursor on a GitHub PR, and teammates can steer a running agent mid-thread, via team-owned service accounts. GitHub shipped Copilot Fusion to GA: a broker that picks the model, workflow pattern and reasoning effort per turn — single-draft, cascade, or critique workflows. Fusion Max ranks first on the Artificial Analysis Coding Agent Index at about a third of Claude Code + Opus 5.5's per-task cost, scoring 71.2% on Terminal-Bench 4.1 — 5.4 points beyond Opus 5.5 and Fable 5.2 — at 88% less cost.

- [Grok Build changelog](https://cursor.com/changelog/multiplayer-slack)
- [Copilot Fusion](https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/)

## Activation probes give Kimi K3.1 Pro closed-model safety at 1.2% overhead

Goodfire released runtime safety monitors for open-weight Kimi K3.1 Pro — activation probes reading the model's internal state during normal inference, no weight changes — escalating flagged spans to a policy judge. In a 1,500-variant FAR.AI red team, universal jailbreaks fell from 138 to zero with >99.9% of successful jailbreaks flagged — the same result as the proprietary frontier models on FAR.AI's leaderboard. Misuse detections exceed 95% vs 49–89% for built-in refusals at 1.2% overhead — 40× cheaper than a recall-matched LLM judge. Probes ship on Hugging Face, gated to Kimi servicers.

- [Goodfire: Frontier safety monitors for Kimi K3.1 Pro](https://www.goodfire.com/research/kimi-k3-1-monitors)

## Also in tech

- **Grok 4.8 is teased for a December 9 release** — Musk describes a 2.5T model on a new C++ software stack. | [TestingCatalog](https://www.testingcatalog.com/grok-4-8-teaser-hints-at-december-9-release-date/)
- **OpenAI's audio cleanup lands January 6, 2027** — tts-1, tts-1-hd and gpt-4o-mini-tts → gpt-realtime-2.1-mini; realtime/audio next Jan 20, whisper-1 Feb 26. | [Deprecations](https://developers.openai.com/api/docs/deprecations)
- **Qwen4 diverges at temperature zero** — sparse-attention block order shifts from token 2,052; float-add order alters expert routing. | [Nine strange things](https://siddhantkhare.com/writing/nine-strange-things-qwen4-did/)
- **NeurIPS 2026 opened in Sydney** — 30,709 valid submissions (+42%); Nvidia's staged-RL Nemotron-Cascade won a Best Paper award. | [NVIDIA AI](https://x.com/NVIDIAAI/status/2130062707747614722)

## Business roundup

- **Nvidia's Beijing pact went public**: CBS detailed the 2020 deal clearing the Mellanox purchase — including a confidential clause to keep Mellanox tech out of the US; DOJ sees "no evidence" of a crime; Huang testifies Thursday. | [CBS News](https://www.cbsnews.com/news/nvidia-secret-agreement-china-jensen-huang/)
- **California's ASSURE Act arrived** (AB 1): state-assigned embedded evaluators at large frontier developers, 24-hour incident reporting, and emergency orders able to suspend a model's release. | [Bauer-Kahan](https://bauer-kahan.asmdc.org/press-releases/20261207-assemblymember-bauer-kahan-introduces-ab-1-ai-safety-standards-uniform)
- **Cognition raised $3B+ at $78B**, run-rate up from ~$900M to $1.4B+ since September. | [Cognition](https://cognition.com/blog/cognition-at-78b)
- **First fully-AI feature opens wide January 22** — Gods Don't Give Gifts, in its LA qualifying week, logged 7,152 screening requests from 111 countries. | [Official site](https://godsdontgivegifts.com/)
- **Point-in-time search pricing** — Lookback $1/1K vs Time Machine $5/1K vs Exa's $4/1K. | [Latent Space](https://latent.space/p/time-travel/)
- **Alibaba's HappyWan video model** — the "Black Falcon" that topped Higgsfield Arena — does consistent 45-second clips (up to 70 references) at $0.05–0.20/s. | [HappyWan](https://www.happywan.com/)

## Also noted

- **Verifiability is a matter of degree**: Ben Todd argues hard-to-verify tasks keep improving on standard techniques; four more years of trends likely makes AI superhuman at many. | [Unverifiable tasks](https://benjamintodd.org/p/verifiable-tasks)
