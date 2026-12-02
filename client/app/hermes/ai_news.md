# AI News — Tuesday, December 1, 2026

A short briefing of the day's main stories.

## AWS re:Invent puts agents in the customer seat — and ships Ergo

Tuesday's re:Invent keynote rebuilt AWS around a new kind of customer: the autonomous agent — "the super users of data," in Matt Garman's words — guarded by automated reasoning: Greenlight, the first automated-reasoning service for agents ("an agent should pick its plan, but definitely not its permissions"), IAM for Agents' verifiable runtime identities, and Continuum's software-supply-chain coverage. On silicon, Trainium3SR pairs Trainium3 with an SRAM-based decode chip — 10× compute, 5× memory bandwidth, 2,200 tokens per second — and new P7 UltraServers pair EC2 with NVIDIA's Vera Rubin at 2.5× GB300's inference. The model headline: Ergo, Amazon's open-weight foundation model for software engineering and agentic workflows, generally available on Bedrock with weights on Hugging Face at $1/$3 per million input/output tokens and keynote-claimed wins of 50% faster task completion than Kimi K3.1 Pro at 10% lower cost and 3.5× faster than Claude Opus 5.5 at a tenth of the price. AWS put Bedrock at 300,000 customers, Fortune 500 usage up ~7×, with 2 million more NVIDIA GPUs planned over two years.

- [SiliconANGLE](https://siliconangle.com/2026/12/01/agents-at-the-center-aws-unveils-technology-structure-for-supporting-its-growing-autonomous-customers/)
- [AWS on Ergo](https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-ergo-open-weight-foundation-model-amazon-bedrock/)

## GitHub's Copilot code review now runs a bench of AI reviewers

GitHub rebuilt Copilot code review around probability: a reviewer with a 60% chance on a given bug reaches 84% on two parallel runs and 94% on three — so every pull request is now read by several independent reviewers on complementary models, merged back into one review. Lite runs 4× GPT-5.6 Luna, Balanced runs 3× GPT-6.1 Sol with GPT-6 Astra as a verifier, and the new Max tier runs eight reviewers — 4× GPT-6.1 Sol, 2× Claude Opus 5.5, 2× GPT-6 Astra. On ReviewBench, mixing GPT-6.1 Sol and Claude Opus 5.5 at $3 per PR lifted critical-bug recall from 61.3% to 66.2%; online, Max hit ~67% recall for a median $7.90 (Lite: $0.19) — at a fixed price, smaller reviewers with different blind spots beat one big model.

- [GitHub Blog](https://github.blog/2026/11/30/more-agents-fewer-blind-spots-inside-github-copilot-code-review/)

## Mistral's Clipstral embeds image, video and text in one space

Mistral's Multimodal Embed (November 30), aka Clipstral, is a 1.24-billion-parameter open-weight embedding model — a 409M vision transformer, 50M spatio-temporal video encoder and 783M multilingual text tower, Apache 2.0 — with the strongest image and video retrieval of any open-weight encoder up to 4B parameters: 80.2% mean image R@1 and 64.0% video R@1. It handles native-resolution images, video and arbitrary-length text where rivals cap captions at 32–77 tokens, and on 36-language XM3600 it scores 59.7 R@1 with non-English queries on par with English while English-focused baselines drop under 15.

- [Mistral AI](https://mistral.ai/news/mistral-multimodal-embed)

## Ai2's Olmicro: Pythia reborn, fully open

Ai2's Olmicro (November 30) is five fully open base models from 275M to 2.7B parameters released with everything — data, code, evaluations, 1,707 intermediate checkpoints. All five share a hybrid of 80% recurrent Gated DeltaNet layers and 20% attention with 64K context: Olmicro 2.7B averages 56.5 on OlmoBaseEval, matching SmolLM3 3B on less than half its training tokens, and its 65K-token context needs just 1.55 GiB versus 7.50 GiB for an all-attention equivalent. It opens four "Beyond the Model" releases; day two added DR Tulu 2, an open deep-research agent.

- [Hugging Face blog](https://huggingface.co/blog/allenai/olmicro)

## Project C2: automated reasoning finds the bugs frontier models miss

AWS's Project Code Confidence (November 30) pairs LLMs with automated reasoning to catch one-in-a-million bugs: an agent infers intent from code and docs, then proof verifies the implementation across millions of event orderings — a mismatch is either wrong intent or a real bug, and each find gets a reproduction test and a proven fix. Over 22 popular open-source projects it surfaced 800+ bugs, including a database whose retried fsync check silently dropped pre-crash data. Fixes went to maintainers; AWS runs it internally on Aurora, DynamoDB and EBS.

- [About Amazon](https://www.aboutamazon.com/news/aws/aws-project-c2-finds-bugs-ai-models-miss)

## Bel-0: the encrypted LLM that never sees your prompt

Belfort's Bel-0 (November 30) is the first large language model that runs entirely on encrypted data — the prompt is encrypted on-device, only the user holds the key, and the provider never sees prompt or answer. Eight NVIDIA B200s return the first token in five seconds, then about two tokens per second over Llama 3.1 8B — 20×+ faster than the best academic prototypes and, per the AES-lab spinout that counts Google as a customer, the first encrypted LLM past one token per second.

- [Belfort](https://belfortlabs.com/blog/bel-0)

## Also in tech

- **George Hotz concedes the crossover** — GPT's Astra 6.2 now beats him at small blocks of code, Gemini 4 Neon at GPU kernels: "the first model that can." | [the singularity is nearer](https://geohot.github.io/blog/jekyll/update/2026/11/30/ai-is-smarter-than-me.html)
- **Google adds an AI-training opt-out for Search history** — keep search history on while excluding future Search, Maps and Shopping activity from generative-AI training; global rollout over coming months. | [Google blog](https://blog.google/products-and-platforms/products/search/search-services-history-controls)

## Business roundup

- **Nvidia's board is weighing expanding or replacing members** ahead of Jensen Huang's Washington appearances — closed-door House interviews Tuesday, public Senate Banking testimony Thursday. | [Semafor](https://www.semafor.com/article/11/30/2026/nvidia-mulls-board-changes-to-strengthen-governance)
- **Apple signed commercial deals with 20-plus news outlets** (AP, BBC, CNN, WaPo and more) to feed real-time reporting into Siri AI answers with links back to each story; Siri AI stays out of the EU. | [Apple Newsroom](https://www.apple.com/newsroom/2026/11/apple-partnerships-expand-access-to-news-content-in-siri-ai-responses/)
- **Sacks fires back at Anthropic's draft law** — its sample Hill language defines "frontier models" at 10²⁵ FLOPs against today's ~10²⁷ runs: "That's not a 2× gap. It's a 100× gap." | [Daily Caller](https://dailycaller.com/2026/11/30/dario-amodei-follow-up-essay-pace-artificial-intelligence/)
- **Kepler Communications raised $430M** (Series D) for its satellite constellation; France's Quandela took €130M for photonic quantum computing. | [TechStartups](https://techstartups.com/2026/12/01/startup-funding-news-today-december-1-2026-kepler-quandela-new-lantern-vuon-more/)
- **Agent tooling keeps raising** — ex-Stripe Vuon took a $10M seed led by Nat Friedman and Daniel Gross for enterprise AI agents on business data; Visium added $9M. | [TechStartups](https://techstartups.com/2026/12/01/startup-funding-news-today-december-1-2026-kepler-quandela-new-lantern-vuon-more/)
- **OpenAI and AWS expanded their partnership** — GPT-6 Cyber is live on Bedrock now, GPT-6.2 to follow. | [Investing.com](https://investing.com/news/transcripts/aws-at-reinvent-2026-betting-on-the-agentic-cloud-93CH-5059875)

## Also noted

- **The AI Futures Project argues safety-case-based pacing is the wrong brake right now** — blocking deployments ignores stolen-weights risk and evals can't prove capable models safe, inviting "safetywashing"; stopgaps like a six-month lag on AI R&D use would hit harder. | [AI Futures Project](https://blog.aifutures.org/p/safety-case-based-pacing-is-not-the)
