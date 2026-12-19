# AI News — Friday, December 18, 2026

A short briefing of the day's main stories.

## Claude Conjectures: Anthropic will pay up to $100M to test 270 AI-generated biology ideas

Anthropic published Claude Conjectures on December 17, an open catalog of several hundred candidate discoveries Claude agents dug out of public genomics data over two months. The funnel: 2.3 million raw leads, 331,000 flagged, 60,000 posted for human review, 690 reviewed by 17 scientists, 270 curated. Among them: genetic codes read eight letters at a time rather than three, a splicing mechanism that might connect antiviral defenses to postviral autoimmune disease, and possibly the first "self-splicing" proteins in animals. The lab has preliminary evidence for four, including FRIDGE, an apparently new RNA-guided DNA-cutting enzyme family. Grants run $120,000 cash plus $100,000 in Claude credits per conjecture. The paper also leaked Anthropic's unreleased Model 7: in 24 hours one Model 7 agent generated more top-rated leads than 100 Opus 5.5 agents together.

- [Introducing Claude Conjectures — Anthropic](https://www.anthropic.com/conjectures)

## Google ships Gemini Helium a month after Hydrogen — smarter per token

Google released Gemini Helium on December 18, a month after Gemini 4 Hydrogen. At default thinking it matches Hydrogen's top intelligence score using over 40% fewer output tokens, and at xhigh it scores 55 on Artificial Analysis's Intelligence Index v5.1 versus Hydrogen's 50. On Arena's Agent Arena Index it edged Hydrogen (1,284 vs 1,265) while finishing tasks 43% faster at median and 17% cheaper. Helium has a 1M-token context, costs $1.50/$7.50 per million input/output tokens, and is out today in the Gemini API, AI Studio, Antigravity and the Gemini app.

- [Introducing Gemini Helium — Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/)

## Meta's Muse Glimmer 1.5: a 30B open-weight model for one consumer GPU

Meta released Muse Glimmer 1.5 on December 18, a 29.6B-parameter dense multimodal model under Apache 2.0 with text, image and video input, a 1M-token context and, per Meta, local running on a single consumer GPU or a 32GB Mac. NVFP4 and INT4 distillations ship with draft models for speculative decoding, and Meta open-sourced muse-inference, a local inference server with tool calling. Self-reported numbers jump enormously from Glimmer 1.0: DeepSWE v1.1 from 4.4 to 74.1, Terminal-Bench 4.1-AA from 0.5 to 34.9, and 34 on Artificial Analysis's Intelligence Index versus Qwen4-35B-A3B's 25. If even a fraction holds, a serious open agent on one GPU just landed.

- [Muse Glimmer 1.5 — Meta](https://research.meta.ai/blog/muse-glimmer-1-5)

## Mistral 5 previews: the "NemoChonks" put Europe's open frontier back in the top five

Mistral announced December 17 previews of Mistral 5 Nano and Flash — the "NemoChonks" — open-weight MoE models jointly pretrained with NVIDIA's Nemotron Coalition. Flash (422B, 24B active) scores 40.4 on Artificial Analysis's Intelligence Index, putting two Mistral 5 models in the open-weight top five; Nano (95B, 7B active) runs on a single Hopper GPU, claims the best intelligence-per-dollar of any open model and shows the highest refusal rates on malicious tasks. Preview pricing: Flash $0.21/$0.60 per million input/output tokens, Nano $0.105/$0.30. The catch: Mistral's Ecosystem Open-Weight License requires a separate commercial agreement for MaaS providers and $1B+ organizations.

- [Mistral 5. Nano and Flash — Mistral](https://mistral.ai/news/mistral-5/)

## GPT-Live-1.2 turns ChatGPT's voice mode into a full-duplex camera

OpenAI shipped GPT-Live-1.2 on December 18, the first GPT-Live model with native full-duplex video: during a voice conversation it processes speech plus video frames from the phone camera or a shared screen, decides when to speak, and delegates harder reasoning to frontier models without dropping the audio channel. Live video and screen sharing are on iOS and Android; it's now the default voice for paid ChatGPT plans, Codex voice and the API, while a smaller Live-1.2 Quip covers free plans. OpenAI also added 15 voices — 41 total across 11 languages. It's the clearest counter to Google's Live line: voice latency, ambient vision and agent delegation in one loop.

- [Introducing GPT-Live-1.2 with full-duplex video — OpenAI](https://openai.com/index/introducing-gpt-live-1-2)

## GPT-6.3 Astra reassembled shredded Epstein files investigators gave up on

CBS News reported December 18 that Thijs Simonian, a 20-year-old Stanford student, used ChatGPT's Astra 6.3 to reconstruct the 109 pages of shredded documents recovered from Jeffrey Epstein's Little St. James island, released as FBI photographs in January 2026. The FBI's Matchmaker system produced little through 2021, and CBS's own reporter failed this year with several frontier models. Simonian's recipe: have Astra isolate every shred (17,637 cutouts, front and back), then let multiple agents assemble and verify matches — placing 8,768 of 9,772 pieces into 182 panels in about a day on his personal computer. DARPA's 2011 Shredder Challenge winner needed 600 man-hours and 33 days for 10,000 shreds. The pages are mostly mundane, but cross-cut shredding died as a privacy measure.

- [A new AI model solved an enduring Epstein mystery — CBS News](https://www.cbsnews.com/news/ai-chatgpt-reconstructs-shredded-epstein-files/)

## Also in tech

- **Databricks open-sourced Unity Ontology** — the Genie context layer moves into Unity Catalog OSS (ontology model, Ontology MCP, RDF/OWL import-export); any MCP-compatible agent can use it, Ontology Manager is GA. | [Databricks](https://www.databricks.com/company/newsroom/press-releases/databricks-introduces-unity-ontology-open-governed-context-every)
- **SemiAnalysis: TPU7x beats the GB300 on cost** — running GLM-5.3 Flash on AgentX, Google's TPU7x on SGLang beats GB300 NVL72 in FP8 by up to 3.24× tokens/$; FP4 GB300 still leads by up to 2.2×. | [SemiAnalysis](https://inferencex.semianalysis.com/news/2026-12-16-tpuv7-glm-53-flash-sglang-gb300-fp8)
- **Perplexity for Engineering** — a coding agent across local machines, remote servers and cloud sandboxes; its CLI (Gemini 4 Carbon + Opus 5.5 critic) ties Copilot Fusion at #1 on Artificial Analysis's Coding Agent Index. | [Perplexity](https://www.perplexity.ai/hub/blog/introducing-perplexity-for-engineering)

## Business roundup

- **Chip "kill-switch" rule within a month** — Commerce will require software to remotely "brick" export-restricted AI GPUs found in China, Lutnick told the Senate Dec 17. | [Business Insider](https://www.businessinsider.com/howard-lutnick-remote-gpu-kill-switch-brick-china-2026-12)
- **Open letter targets the TRACE Act** — Jeff Dean, LeCun, Andrew Ng and others oppose the Dec 9 bill requiring registration to download certain open-weight models. | [Open Intelligence Foundation](https://openintelligence.foundation/protect-open-models/)
- **Databricks raised $4B at a $236B valuation** — run rate past $8B (+70% YoY), earmarked for Genie and Unity Ontology. | [Databricks](https://www.databricks.com/company/newsroom/press-releases/databricks-surpasses-8-billion-revenue-run-rate-growing-70-year)
- **OpenAI hardware slips to spring 2027** — the screenless speaker (>$300) lands March-April at the earliest, per The Information. | [The Verge](https://theverge.com/ai-artificial-intelligence/1059019/openais-smart-speaker-may-be-coming-next-spring)
- **OpenRouter routed 3.2 quadrillion tokens in 2026** — 27× YoY across 956 models; paid spend rose only ~8× as prices fell 84%. | [Crypto Briefing](https://cryptobriefing.com/openrouter-3-2-quadrillion-ai-tokens-2026/)
- **OpenAI's first PBC Impact Report** — agents now finish 46% of its 2-4-hour research tasks, up from 23% in March; 1.2B weekly users. | [OpenAI](https://openai.com/index/pbc-impact-report-2026/)

## Also noted

- Muse Realtime Voice went live on Meta's API at $0.02/minute, debuting #5 on Artificial Analysis's Speech-to-Speech Index. | [Meta](https://research.meta.ai/blog/muse-realtime-voice)
