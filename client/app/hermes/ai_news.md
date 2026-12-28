# AI News — Sunday, December 27, 2026

A short briefing of the day's main stories.

## OpenAI's math repo claims a full Birch–Swinnerton-Dyer proof, verification pending

Greg Brockman announced (December 27) that OpenAI's public math repository now hosts a proposed proof of the Birch and Swinnerton-Dyer conjecture: a December-25-dated batch of eight manuscripts covering strong BSD for elliptic curves over ℚ and the full BSD formula for abelian varieties over number fields — the leading coefficient of the L-function at 1 matches the BSD prediction and the order of vanishing equals the Mordell–Weil rank. The repo attributes the work to an unnamed internal model and says verification is "at different stages" — and it has withdrawn three manuscripts before, in October, over a sign error. BSD is a Clay Millennium Problem; if verification holds it would be the largest math result any AI lab has claimed.

- [Repository history](https://github.com/openai/math/blob/main/history.md)

## Google DeepMind moves to keep Gemini out of cryptography-breaking

DeepMind announced (December 27) that safeguards are rolling out on its latest Gemini models, Carbon and Neon, to prevent using Gemini to break widely used cryptographic schemes, weaken the hardness assumptions behind them, or close complexity gaps that matter for cryptography; the ban becomes explicit in its Generative AI Prohibited Use Policy. The move follows a December 2 NSA/CISA/ONCD advisory urging faster post-quantum migration. Defenders keep access: porting to post-quantum crypto, security reviews, textbook cryptanalysis, and proof work like AlphaProof Code's Signal verification. The lab concedes the guardrails will misfire on legitimate requests.

- [DeepMind blog](https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/)

## SK hynix starts early mass production of 8-high 32GB HBM4E

SK hynix announced (December 27) that development of HBM4E, its next-generation AI DRAM, is complete and mass production has begun ahead of schedule: an 8-high 32GB stack of 32Gb 1c DRAM dies on a 12nm base die with Advanced MR-MUF packaging, over 16 Gbps per pin and about 20% better power efficiency than the prior generation, per the company's release. The early ramp targets shifting AI customer demand and lands amid the sharpening race with Samsung over next-gen HBM supply. For inference clusters, density, bandwidth per pin, and power all move at once.

- [SK hynix newsroom](https://news.skhynix.com/en/mass-production-hbm4e/)

## Nadella: agents on critical systems need identities, task-scoped access, a kill switch

Microsoft CEO Satya Nadella published (December 27, on X) a short governance argument: agents with access to critical systems can make mistakes or be compromised, so the controls cannot live inside the model. His list — individual agent identities; access limited to the task at hand; a human-readable record of each agent's actions; an emergency stop any authorized person can trigger. It matters for who said it: the CEO wiring agents into Windows and Microsoft 365 arguing agent governance is an infrastructure problem with a concrete checklist, not a policy memo.

- [Nadella on X](https://x.com/satyanadella/status/2137211713187713495)

## DeepSeek Harness 0.4.0-rc.1: full-text session search, per-task helper models

DeepSeek Harness shipped its first 0.4.0 release candidate (December 26, 16:14 UTC). Headline: session full-text search — the sidebar can search titles, message text, thinking and tool calls, and the same index is exposed to the model's search tools. After months of long agent sessions becoming unqueryable archives, that's the feature. A new auxiliary-model setting lets titles, translation, timeline and auto-review each use a cheaper model, and workspaces can point at multiple local directories. The migration bill is real: compaction is redone, plugin and agent APIs change, and workflow/Ralph tools were removed.

- [Release notes](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.1)

## llama.cpp adds opt-in BF16 activations for local inference

A llama.cpp prerelease (b13733, December 27) adds `--act-type bf16`, keeping selected intermediate activations in BF16 instead of upcasting to FP32 — FP32 stays default, with a fallback when the device check fails. Support is limited to certain Llama, Qwen3.5/3.5-MoE and Qwen4-expert architectures, and all layers plus the key-value cache must sit on CUDA devices; gated-delta-net layers and embeddings stay F32 by design. Fewer bytes moved per token matters most on memory-bound consumer GPUs, and llama-bench can A/B the throughput.

- [Release b13733](https://github.com/ggml-org/llama.cpp/releases/tag/b13733)

## Blood Browser: a 26 MB headless browser that speaks Playwright, Selenium and MCP

Context.dev open-sourced Blood Browser (repo up December 25, v0.1.6 by December 27): a single 26 MB binary written from scratch in the Blood language, no Chromium inside. It runs page JavaScript and returns HTML, Markdown, links, screenshots or PDFs; existing tooling connects via a CDP server (Playwright, Puppeteer), a WebDriver server (Selenium), and an MCP mode for Claude Code, Codex and Cursor. Published benchmarks: a 933-page crawl in 3.8 s using 29 MB of memory versus 14.5 s and 1,011 MB for chrome-headless-shell 151 — with the caveat that Chrome wins sites heavier than that, it identifies itself so bot-blocked sites block it, and it has never been security-audited.

- [GitHub README](https://github.com/context-dot-dev/blood-browser)

## Also in tech

- **MiniMax demoed voice-commanded browsing** in MiniMax Code (Dec 26, clarified Dec 27): speech is transcribed and split at pauses to draw, fill forms and build surveys — no live streams and no simultaneous listen-and-speak yet. | [He Tao on X](https://x.com/Ronny_MiniMax/status/2137022834291691703)
- **ACE Music 0.4.2** puts speech, stems, video and text on one multitrack timeline where multiple agents can edit alongside the user; exports to MP4/WAV. | [Release notes](https://github.com/ACE-Music/ACE-Music-V1-Flash/releases/tag/v0.4.2)

## Business roundup

- **Trump says he won't sign the unanimously passed chip export bill, calling it "serious damage" to US–China ties;** it can become law without his signature. | [LA Times via AP](https://www.latimes.com/world-nation/story/2026-12-27/trump-says-he-wont-sign-chips-export-control-bill-but-it-can-become-law-without-him)
- **Hackers used AI tools against accounts of 50+ Chinese third-party payment institutions** on Christmas Eve, Caixin reports, one firm losing several million yuan. | [Reuters](https://www.reuters.com/legal/government/ai-powered-hack-hits-over-50-chinese-payment-firms-caixin-reports-2026-12-27/)
- **Mistral disclosed a November security incident:** an unidentified third party accessed some Vibe sandboxes created Nov 3–4, potentially exposing source code and session histories. | [Bloomberg](https://www.bloomberg.com/news/articles/2026-12-27/france-s-mistral-ai-suffered-cyberattack-in-november-afp-says)
- **Credit-default insurance on Oracle, Meta and Nvidia debt hit record prices in December**; Morgan Stanley estimates trading in it grew over 6x in 2026. | [FT](https://www.ft.com/content/919bc3ef-13a5-41d0-8871-afe4666240de)
- **Kawasaki Heavy's CEO called humanoids "almost meaningless" in mass production**, arguing general-purpose robots can't beat specialized hardware. | [FT](https://www.ft.com/content/b60effa4-4885-4f2b-856d-54e16a80b160)
- **BYD began a phased rollout of free lifetime city driving assistance** to 3M+ God's Eye C vehicles (Han, Song Pro, Dolphin first; Seagull and Denza D9 in Jan/Feb 2027). | [The Beijing News](https://www.bjnews.com.cn/detail/1798382078129532.html)

## Also noted

- **South Korea's ModuAI got 102 extra training examples** after telling a driver to walk to a car wash 50 m away; a stray search instruction was also removed after it ranked 9.11 above 9.9 (Dec 27). | [Yonhap](https://www.yna.co.kr/view/AKR20261227046500017)

