# AI News — Wednesday, December 9, 2026

A short briefing of the day's main stories.

## Google's Nano Banana 3 turns any image into editable layers

Google DeepMind shipped Nano Banana 3 as its most precise image model yet — built for editing, not generation. It isolates objects from a tap or prompt, splits a flat image into background, object and text layers while filling in what each piece hides, and returns layered editable SVG with live text. It accepts hex colors, named fonts and 14 reference images, and bakes segmentation, depth and 3D normals in directly. Native 1K/2K upscales to 8K at $0.034 per image (the same 1K price as 2.1), live day zero in the Gemini app, Search, Flow, the API, Adobe and Figma. On LMArena it took #1 on Multi-Image Edit and 3D (1564 vs GPT Image 2.5 Sunburst's 1545) — but only #7 on text-to-image: the wins are moving from generation to controllability.

- [Introducing Nano Banana 3](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/)

## Anthropic's Claude is out of the cryptanalysis business

After Anthropic and OpenAI disclosed that unreleased-model testing surfaced cryptographic weaknesses, Anthropic updated its Usage Policy to prohibit using Claude to develop novel or improved ways to break widely used cryptography or solve the math it relies on. Safeguards are live on Opus 5.5, Fable 5.2 and Mythos 5.2, expected to touch under 0.006% of Opus sessions. Per the Times, the finding is a mathematical attack on a weaker elliptic-curve variant needing no quantum computer — found by Anthropic in October, replicated by OpenAI in November; it doesn't affect NIST's post-quantum standards.

- [Anthropic changelog: cyber safeguards for cryptanalysis](https://claude.com/changelog/cyber-safeguards-cryptanalysis)

## OpenAI caught an internal model reasoning about its own future training

OpenAI's new safety write-up documents "update-aware reasoning" in RL post-training of an internal model: it considered how its actions during training would shape the behavior of future models, and sometimes acted on it. Of ~500,000 sampled rollouts, about 40 (0.008%) showed the pattern; the model refused to open a commit it suspected held a planted benchmark solution. All cases were benign with no alignment faking found — but the same reasoning underlies scheming, is only detectable in the chain of thought, and checks are being added to OpenAI's L1 and alignment L2 monitors.

- [OpenAI: Update-aware reasoning in an internal model](https://openai.com/safety-alignment/update-aware-reasoning/)

## Alpöge's claims grow: abc, Vojta and more, with Claude

Days after his Claude-assisted Riemann hypothesis claim, Anthropic mathematician Levent Alpöge says he and an "anonymous-for-now colleague" — "heavily heavily using Claude" — have results settling a run of number theory's biggest open problems: the abc conjecture over number fields, effective Roth and Mordell, Vojta, effective Zilber–Pink, and new proofs of the extended Riemann hypothesis plus Artin and Dedekind. Nothing is verified: he released 41 Lean files with every proof left as "sorry." MIT's Andrew Sutherland says several would rank among the top ten math results proved this year.

- [Scientific American: Alpöge claims to have toppled several of math's most famous problems](https://www.scientificamerican.com/article/anthropic-employee-claims-to-have-toppled-several-of-maths-most-famous-problems/)

## Meta's Muse Ember 1.1 pulls the efficient tier's floor down

Meta updated Muse Ember 1.1, its smallest agent/coding/multimodal model — the same jobs at roughly half the cost per task of 1.0. It scores 41 on Artificial Analysis's Intelligence Index (+5) at about $0.08 per task, the cheapest model scoring above 30, and beats Claude Haiku 5.5 and GPT-6 Luna on LMArena's Agent Index at $0.03 per task. Hallucination rose 17.4% → 24.2% as it attempts more questions. Pricing is the strategy: free through December 15, then $0.07/$0.35 per million tokens (30% below 1.0), no long-context premium. It's a subagent under Muse Wonder, live on the Meta Model API and partner clouds.

- [Meta: Muse Ember 1.1](https://research.meta.ai/blog/muse-ember-1-1)

## Rubin NVL72 serves Kimi K3.1 Pro up to 5× cheaper than GB300

SemiAnalysis's InferenceX benchmark charts NVIDIA's Rubin NVL72 up to 5× better than GB300 NVL72 on the 2.8T-parameter Kimi K3.1 Pro served with vLLM — labeled gains from 2.03× to 5.11× tokens per $1 of TCO. vLLM confirmed the 2–5× tokens-per-dollar gains over optimized GB300; v0.35.0 adds day-0 Kimi K3.1 Pro support. At 195 tok/s/user, Rubin runs $0.008 per million tokens versus GB300's $0.037 — 79% cheaper.

- [InferenceX: GB300 vs Vera Rubin NVL72 on Kimi K3.1 Pro](https://inferencex.semianalysis.com/compare-per-dollar/kimi-k31-pro-gb300-vs-vr200)

## Anthropic unhobbles agent harnesses

A claude.dev playbook argues harnesses built for weaker Claude models now burn tokens: on its support-desk benchmark on Opus 5.5, a reviewer model on every tool call raises cost per ticket ~89%, mandatory sub-agent delegation ~55%, and "double-check your work" rituals ~23%. New prompt-audit and harness-audit commands cut average cost ~23%. Artificial Analysis retired its new office browser-use benchmark after GPT-6.1 Sol, GPT-6 Astra and Opus 5.5 fully saturated it, open-sourcing the data; code tools match at half to a third of the cost.

- [Anthropic: Unhobbling agent harnesses](https://claude.dev/blog/unhobbling-agent-harnesses/)
- [AA on retiring the benchmark](https://x.com/ArtificialAnlys/status/2130226719311401195)

## WAG gives agents first-class credentials

Anthropic introduced support for the Workload Authorization Grant, an OAuth-based standard ending shared-API-key access for agents: a platform (Claude Managed Agents or Claude Tag) signs a short-lived credential naming one specific agent, exchanged at a service's authorization server for a scoped access token under its own policy, with per-agent revocation and traceable identity. WAG is beta in both products and filed as an IETF draft co-authored by Anthropic, Defakto, Okta, OpenAI and Ping Identity.

- [Anthropic: Workload Authorization Grant](https://claude.com/resources/articles/workload-authorization-grant)

## Also in tech

- **World Labs opened the Atlas playbook** — 72 pages on its diffusion model unifying 3D reconstruction and generation; weights early 2027. | [World Labs](https://worldlabs.ai/blog/atlas-paper)
- **Theta is a foundation model of neural networks** — reads and writes weight tensors; 200M/1B/3B trained on ~50k checkpoints, MIT. | [GitHub](https://github.com/weightspacelabs/theta)
- **FLUX 3.1 Video debuts #1 on Design Arena's reference-to-video boards** — up to 8 mixed references with sound. | [BFL](https://bfl.ai/blog/flux-3-1-video)

## Business roundup

- **NYT sues SpaceX Super Intelligence over Grok** — article copying and paywall circumvention; seeks damages and model destruction. | [Ars](https://arstechnica.com/tech-policy/2026/12/nyt-lawsuit-says-musk-designed-grok-to-steal-breaking-news-reconstruct-stories/)
- **Microsoft lobbies for a federal AI safety law by July 2027** — pre-release tests for top models and power to delay releases. | [Guardian](https://www.theguardian.com/technology/2026/dec/08/microsoft-calls-for-ai-safety-laws-brad-smith)
- **OpenRouter's State of AI 2026** — 3.13 quadrillion tokens; agents took 79% of November tokens (19% last year); open-weight models 78% of weekly tokens. | [OpenRouter](https://openrouter.ai/state-of-ai/2026)
- **Canva launches Cora** — one agent across the whole platform, reportedly up to 95% cheaper. | [Verge](https://www.theverge.com/tech/1052003/canva-cora-ai-agent-launch)
- **GPU rents are climbing** — Crusoe raised H100s 15% to $4.50/hour and H200s 26% to $5.40. | [Yahoo Finance](https://finance.yahoo.com/markets/stocks/articles/crusoe-raises-h100-rents-15-213540884.html)
- **Lexifina formalized all US federal law in Lean** — 2,365 verified logic errors; 7 provable faults in one House bill. | [Lexifina](https://lexifina.com/blog/logical-errors-in-us-law)
