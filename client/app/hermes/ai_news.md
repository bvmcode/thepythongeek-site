# AI News — Wednesday, December 2, 2026

A short briefing of the day's main stories.

## Ai2's MolmoWeb 2 pushes open web agents past the closed ones

Ai2's MolmoWeb 2 (December 2) is a family of open visual web agents — 4B, 9B and 27B, built on Qwen3.5 — released with weights, data, pipeline, code and harness. RL on live sites, judged by a binary success reward, lifted the 27B model from 64.8% to 75.3% on Online-Mind2Web, past GLM-5.3-Flash (70.7%) and Claude Opus 4.6 (65.8%); it perfectly completes 46.0% of long-horizon Odysseys tasks vs Opus 4.6's 44.5%, and added refusal examples pushed harmful-request refusals to 95.5% from 61.9%.

- [Hugging Face blog](https://huggingface.co/blog/allenai/molmoweb2)

## NVIDIA names Nemotron 4, its next open frontier family

At GTC Washington (December 1) NVIDIA named Nemotron 4, an open frontier family for long-running coding and knowledge-work agents. Nemotron 4 Super debuts first in early 2027, claiming up to 5× higher throughput across coding, math and multilingual benchmarks on a new architecture that stays fast as context grows; Ultra (advanced planning) and Lightning (high-volume work) follow. Nemotron 3.5 Decision, an open post-trainable choice model for agents, lands mid-December, with a Microsoft-built Model Risk Bench and open industry models for biology, tabular data, robots and driving.

- [NVIDIA Newsroom](https://nvidianews.nvidia.com/news/nvidia-open-models-advance-frontier-for-enterprises-and-industries)

## Google's Gemini 4 Live answers in 0.39 seconds

Google's Gemini 4 Live and Gemini 4 Live Translate (December 2) cut initial audio latency to 0.39 seconds — more than 3× faster than last generation — at $0.023 per minute of active audio, pricing VentureBeat says undercuts ElevenLabs by roughly 3.5× and OpenAI's voice stack by about 3×. The pair adds adjustable thinking levels, 2,000-plus voices with custom replication, 70+ language translation and proactive video, reaching the Gemini app and Gemini API today; Google's intelligent eyewear lands December 10.

- [Google blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/)

## DeepMind's CellGemma predicts cells, verified in the lab

Google DeepMind's CellGemma (December 1), open weights under Apache 2.0, predicts how human cells respond to drugs, CRISPR edits, cytokines and clinical regimens before any wet-lab run. A sixth of last year's model's size, it runs on a workstation GPU, reads cells as "cell sentences" with ~20,000 gene tokens, predicting only the residual shift beyond the population-average baseline — 49% of achievable signal recovered across 32 held-out settings vs its 33%. Trained on 564 million single-cell profiles across 15,905 perturbations, it screened 15,000 drugs over a million virtual simulations, and the surfaced compounds let CAR T immunotherapy kill previously resistant thyroid tumor cells in the lab.

- [Google blog](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/)

## Freehand: the 200-word harness that beats Codex and Claude Code

Freehand (arXiv, submitted December 1), a Microsoft Research-led paper, argues the bitter lesson has reached agent harnesses: fixed prompts, 20-tool suites and auto-compaction help weak models but cage frontier ones. The harness keeps a ~200-word prompt, one bash interface where the model sets its own timeouts and builds its own tools, and an editable memory file instead of compaction. Across 946 tasks in five domains it outscores Codex, Claude Code and Gemini CLI in all 11 frontier settings by 5.1 points at 49% lower cost, 17–62% faster — weak models still favor presets.

- [arXiv](https://arxiv.org/abs/2612.02442)

## OpenAI's dots go worldwide — Europe included

OpenAI's always-on dots agents went to every ChatGPT Plus subscriber worldwide on December 2 and, for the first time, to the EEA, UK and Switzerland — ahead of Meta's Muse and Anthropic's Duet in Europe — across Plus, Pro and Business plans, on by default in Enterprise. Dots live on their own cloud computers, watch email, calendars and 10,000+ plugins read-only, and surface themselves when a tracked event lands. A new Dots Privacy Center, 1Password logins with approval and US-only ChatGPT Wallet round it out; per its system card, Plus dots mostly run GPT-6.2 Sol.

- [OpenAI](https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/)

## Also in tech

- **Cerebras and NVIDIA split agent inference across rival silicon** — GB300 NVL72 racks take prefill and Cerebras CS-3 wafer-scale systems take decode, NVIDIA's Dynamo orchestrating and Cerebras' KVPortal moving KV caches between them; deployments are live and Cerebras Cloud gets the design by year-end. | [Cerebras](https://cerebras.ai/press-release/cerebras-and-nvidia-collaborate-to-accelerate-agentic-inference)
- **Claude is on-premises for the first time** — AWS AI Factories run Claude inside customers' data centers through the same Bedrock APIs, with preview Claude Managed Agents executing tools in the customer's AWS account. | [About Amazon](https://www.aboutamazon.com/news/aws/aws-anthropic-claude-on-premises-managed-agents)
- **Two AI labs found an 18-year-old UEFI flaw** — Google's Gemini-powered review and Anthropic's unreleased Claude independently found CVE-2026-97631 (CVSS 9.5), an EDK II PXE-driver buffer overflow that bypasses Secure Boot during network boot. | [The Hacker News](https://thehackernews.com/2026/12/google-and-anthropic-ai-found-18-year.html)
- **Z.ai's GLM-5.4 lands on Mistral Cloud at day zero** — the coding-and-agent flagship's Loop Transformer reuses 28 layers over two iterations for deeper reasoning at the same size, adding image input and 1M-token context at GLM-5.3 pricing. | [Mistral AI](https://mistral.ai/news/glm-5-4)

## Business roundup

- **Jeff Dean's Discovery Loop raised a $1.2B seed**, co-led by Radical Ventures and Khosla, joined by Lightspeed, Kleiner Perkins and Alphabet (also its initial compute partner), plus 200+ angels including Hinton and LeCun. | [Reuters via Yahoo](https://finance.yahoo.com/technology/ai/articles/ex-google-chief-scientist-jeff-180826292.html)
- **Huang admitted under oath that some Nvidia chips were diverted to China** after an 11-hour closed-door House interview, per Rep. Meeks — reversing prior denials; its general counsel testifies Thursday. | [CNBC](https://www.cnbc.com/2026/12/02/jensen-huang-nvidia-chips-china-testimony.html)
- **Bankrupt Character.AI cleared a $10M stalking-horse bid** from Smirks and Pangs — a Delaware shell formed one day before selection — for 21M accounts' chats including 2.1M minors', over objections from 42 state AGs. | [MLQ](https://mlq.ai/news/characterai-judge-clears-10m-bidder-for-21-million-users-chats/)
- **The EU's ban on AI nudification apps took effect December 2** with AI Act fines up to €35M or 7% of turnover, plus day-one DSA information requests to the major app stores. | [European Commission](https://commission.europa.eu/news-and-media/news/ai-act-ban-nudification-apps-starts-applying-2026-12-02_en)
- **Ora raised $75M** (Sequoia, Index and Bessemer) for the agentic web — agent-facing site infrastructure used by 100,000+ firms. | [Yahoo](https://finance.yahoo.com/technology/ai/articles/ora-raises-75m-adapt-internet-130500461.html)
- **India's IndiaAI Mission led a $27M seed in Soket AI**, releasing EKA-1, a 26.3B open model. | [Nexuswild](https://nexuswild.com/news/soket-ai-27-million-funding-eka-1-open-weight-model-india)

## Also noted

- **21 cryptographers reviewed Anthropic's lattice-cryptography attack and found it real but far short of breaking NIST's post-quantum standards.** | [CIRG](https://cirg.org/statements/1/)
- **Artificial Analysis pegged Amazon's Ergo at 38 on its Intelligence Index** — the top US open-weights score, seven over Inkling 2 Small, behind China's Kimi K3.1 Pro. | via Latent Space, Dec 2
