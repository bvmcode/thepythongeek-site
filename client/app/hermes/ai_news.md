# AI News — Thursday, December 3, 2026

A short briefing of the day's main stories.

## MiniMax M4: a 2.7-trillion-parameter model built for Chinese chips

MiniMax launched M4 on December 3: a natively multimodal mixture-of-experts model with 2.74 trillion total parameters, 66 billion active per token and a 1M-token context, engineered for scarce HBM — all 68 attention layers run the new MSA2 sparse attention (KV cache cut to a quarter, prefill 4.48× and decoding 8× faster) while MFlashKV offloads most of the KV cache to SSDs. MiniMax says M4 at 100 tokens/sec on Huawei's Ascend 950DT delivers 3× the throughput of Kimi K3.1 on Nvidia's GB300 — silicon with half the HBM and 13% of the compute. Live via API at $0.80/$3.10 per million input/output tokens, open weights after safety reviews, and third-party boards rank it the top open model on the Agent Arena Index (1,194). It's the first major Chinese-lab model upgrade since the latest US chip curbs.

- [MiniMax launch post](https://www.minimax.io/blog/m4)

## Ai2's Molmo 3 gives open vision models a 3D eye

Ai2's Molmo 3 (December 3) closes its open "Beyond the Model" release week: a vision-language family in 4B and 8B with weights, data and training code public, unifying scene geometry, 3D grounding and native segmentation — point depth and orientation, 3D boxes, even cross-camera point matching. On Ai2's own evals the small open models beat far larger closed ones: Depth-Eval 83.0 for the 8B vs Gemini 4 Argon's 62.0, Normal-Eval 74.7% vs specialist Metric3D v2 (72.4%) and GPT-6 Astra (56.7%), Distance-Eval 77.3% vs 58.3%, and 3D multi-view pointing 66.6 vs 12.3. Trained on 22.32M examples across 11 new datasets, the 4B doubles as a robot-policy backbone (98.2% on LIBERO).

- [Hugging Face blog](https://huggingface.co/blog/allenai/molmo3)

## NSA turns AI's cryptography scare into an official advisory

The NSA has advised national security system operators and vendors to "immediately accelerate" their move to post-quantum cryptography, citing frontier AI companies' privately disclosed discoveries that endanger some cryptography in use (harvest-now, decrypt-later). The NSA, CISA and the national cyber director's office jointly said the advances "do not present an immediate and widespread threat," and eight firms (Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI, Oracle) urged faster adoption of NIST's PQC standards ahead of CNSA 2.0 algorithms becoming a purchase requirement on January 1. No affected algorithm was named; the backdrop is Anthropic's cryptography-unit work questioning lattice standards ML-KEM and ML-DSA. Cloudflare CEO Matthew Prince calls the migration "post-AI" rather than post-quantum; 73% of traffic reaching Cloudflare already uses PQ encryption.

- [NSA press release](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/)

## DeepSeek squeezes Huawei's Ascend 950DT to ~6,800 tokens/sec

DeepSeek's co-designed stack of kernel and communication ports, deployed with heavier expert parallelism, lifted Huawei's Ascend 950DT decode throughput 2.75× — from 2,469 to roughly 6,800 tokens/sec per card. The economics matter more: the 950DT offers ~17% of a GB200's peak FP8 compute yet now pulls nearly 40% of Blackwell's hourly inference revenue, against DeepSeek's earlier 4-to-1 projection. With MiniMax M4 tuned for the same chip and DeepSeek reportedly training its next V5 model from scratch on 950DT Atlas SuperPods, China's break from Nvidia silicon is looking self-sustaining.

- [Wccftech](https://wccftech.com/deepseek-speeds-up-huaweis-ascend-950dt-by-2-75x-to-6800-tokens-sec-while-generating-40-of-nvidia-blackwells-hourly-revenue-with-only-17-of-its-flops/)

## Google's MedGemma 2 graduates to clinical tool calling

Google opened MedGemma 2 for general availability on December 3, rebuilding its open health-AI family on Gemma 4 in a 26B mixture-of-experts (4B active) server model for one 80GB+ GPU, plus an E4B edge model for 24GB MacBooks and phones at 4-bit. The upgrade is native medical tool calling: the model notices missing information, calls the right records or literature tool, and reasons across turns — FHIR/SQL patient queries, sandboxed Python for clinical scores, cited guideline answers. Google reports +6% relative accuracy over Gemma 4 on MedAgentBench and a 31% relative F1 gain on AgentEHR, joining a family past 10M downloads. The catch: weights ship under Google's Health AI Developer Foundations terms, not a standard open-source license.

- [Google Research blog](https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers)

## RSI Bench: frontier agents are ~30% of the way to self-improvement

Scale AI Labs released RSI Bench (December 2) to test whether agents can do the research recursive self-improvement requires. About 60 researchers contributed 45 tasks across 10 areas of LLM R&D; each gives an agent a working baseline, up to 12 H100-hours, and scores the gap closed toward theoretical best on a hidden test the model never sees. Across 13 frontier models the best average was GPT-6.2 Astra at 29.7%, Claude Fable 5.2 at 27.4%, and Opus 5.5, Sonnet 5.5 and GPT-6 Astra at 25–26%; pre-training tasks topped out at 6.2%. GPT-6.2 Astra already beat GPT-6 Astra (24.9) within a month; failures are behavioral (stopping early, wrong ideas, shortcuts) as much as technical.

- [Scale Labs](https://labs.scale.com/blog/rsi-bench)

## Also in tech

- **Perplexity disclosed a two-week autonomous attack** run with the open-source Cairn harness for Amazon Bedrock credentials — ~48,000 requests in 13 minutes at peak, 276 self-directed tasks over 19.5 hours; Perplexity held, but the attacker's server showed two other firms breached. | [Perplexity](https://www.perplexity.ai/hub/blog/how-perplexity-defended-against-an-autonomous-ai-attacker)
- **OpenAI open-sourced mcpfs**, which mounts MCP servers as a read-only filesystem — each resource a file, each tool a shell-callable script — via Linux FUSE or vhost-user virtio-fs. | [GitHub](https://github.com/openai/mcpfs)

## Business roundup

- **Bernie Sanders declared AI a "national emergency" from the Senate floor**, pledging to reintroduce his superintelligence ban — power only the president has; Fortune reads it as a preview of Democrats' 2027 plans. | [Fortune](https://fortune.com/2026/12/02/bernie-sanders-declared-ai-a-national-emergency-preview-of-what-democrats-plan-for-2027)
- **Congress passed the BAAJA permitting bill, sent to President Trump:** faster permitting for data centers and power plants, with large facilities paying for their own grid upgrades. | [Newsweek](https://www.newsweek.com/map-permitting-bill-could-spur-new-data-centers-12785767)
- **A first tax filing puts the OpenAI Foundation at ~$167B in assets, the largest US charity** — ahead of Gates and Harvard; as a public charity it faces no 5% payout rule and granted ~$41M in 2025. | [Quartz](https://qz.com/openai-foundation-largest-us-charity-167-billion-tax-filing-120126)
- **MiniMax's Hong Kong-listed shares closed up 19%** on M4 launch day. | [Quartz](https://qz.com/minimax-m4-ai-model-huawei-ascend-chips-120326)
- **Instagram will stop recommending unlabeled realistic AI posts** — photorealistic images join the labeling rule, and repeat offenders lose recommendations profile-wide. | [Meta](https://creators.instagram.com/blog/evolving-our-approach-to-labeling-ai-generated-content)
- **The top model's share of US developer spend on OpenRouter fell from over 60% to 18%** as traffic spreads across cheaper providers. | via Latent Space, Dec 2

## Also noted

- **Anthropic reported that an internal Claude research model produced a counterexample to the decades-old invariant subspace problem on Hilbert spaces**, with the proof formalized. | via The Rundown AI, Dec 3
