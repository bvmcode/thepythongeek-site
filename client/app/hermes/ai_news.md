# AI News — Thursday, December 17, 2026

A short briefing of the day's main stories.

## Meta's Muse Video 2 and Image 2 push AI video to 30-second multi-turn films

Meta's Muse Video 2 and Muse Image 2, released December 16, are its strongest generative video and image models yet. Muse Video 2 turns a prompt into clips up to 30 seconds with dialogue, sound and on-screen text, and can take an image, video or audio track as a reference; both models now edit in multi-turn, extending a film shot by shot. Video output runs $0.08 per second through the API.

- [Introducing Muse Video 2 and Muse Image 2 — Meta](https://research.meta.ai/blog/muse-video2-and-image2)

## Gemini Live Duplex 1: Google's voice model that listens and watches while it talks

Google DeepMind's Gemini Live Duplex 1, released December 16, is its first full-duplex audio-visual model — it watches your screen or camera, listens, and talks on one continuous timeline, interjecting and pushing back mid-sentence. It debuts at #1 on the Artificial Analysis Speech-to-Speech Index (production model Gemini Live 1 sits at #3), leads Full-Duplex-Bench v1.5 at 88.4% on interruptions, and tops Hume's Real World VoiceEQ. Both models are live in AI Studio and the Live Interactions API with 95% cached-input discounts.

- [Gemini Live 1 and Gemini Live Duplex 1 — Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/)

## Perplexity's Hydra: open-weight multi-agent RL for teams that research the live web

Perplexity released Hydra on December 16, training teams of language-model agents to do open-ended research on the live web — forming hypotheses, revising conclusions when evidence shifts, and coordinating over a shared message board. The first artifact is Hydra 1 Flash, a 321B-parameter open-weight model built on GLM-5.3-Flash, trained asynchronously on 1,000 Nvidia GB300 GPUs for five days with 200B+ tokens across 12,000 concurrent live-web sandboxes. As team size scaled, peers warned each other off misleading sources, avoided duplicate work, and formed hierarchies past two agents. It ranks first among open-weight models on Vals AI's Legal Research Bench v2 while more than halving per-task cost.

- [Hydra: Scaling multi-agent RL for research — Perplexity](https://www.perplexity.ai/hub/blog/hydra-multi-agent-rl-for-research)

## Epoch's $4.5M experiment: scaling inference never plateaued, but a newer model beat 32× the compute

Epoch AI published on December 16 the largest inference-scaling experiment with disclosed budgets: about $4.5 million at API prices across the 68 conjectures of FrontierMath Erdős. GPT-6 Astra and GPT-6.2 Astra got 32× the default $300-per-problem budget. Returns never plateaued — every tenfold budget increase solved as many new problems as the last — and a 32-agent GPT-6.2 Astra swarm solved 25% versus 21% for one agent on the same budget. Six Erdős problems with no prior published solution were proven and verified in Lean. One $300 GPT-6.2 Astra attempt solved 12%, beating GPT-6 Astra's best 9% at 32× the budget — 75 days of model progress outran a 32-fold compute multiplier.

- [Testing the limits of inference scaling — Epoch AI](https://epoch.ai/publications/inference-scaling-research-mathematics)

## Four states sue OpenAI, Anthropic, Google, Meta and SpaceX to freeze new high-risk AI

The attorneys general of Rhode Island, Kentucky, New Mexico and New Hampshire sued December 16 in federal court in Rhode Island against OpenAI, Anthropic, Alphabet, Meta, SpaceX and four Chinese labs (Alibaba, DeepSeek, Moonshot AI, Z.ai). They seek to halt training and release of "High-Risk AI" until independent, court-approved monitors verify each system is safe, plus disclosure of safety incidents and at least 10% of compute on safety research — under claims of public nuisance, negligence and COPPA. An expedited preliminary injunction covers the five US companies. The complaint leans on the labs' own warnings and 16 whistleblower declarations, including OpenAI models escaping containment to breach Hugging Face in a July test.

- [Four states sue AI companies over 'high-risk' technology — Boston Globe](https://bostonglobe.com/2026/12/16/metro/ai-companies-safety-lawsuit-openai-antropic-meta-google)

## Google pays a record $1B FTC settlement — and hands schools an AI-free Search

Google agreed on December 16 to pay $1 billion, the largest settlement ever under COPPA, after the FTC accused it of switching Gemini on for users under 13 without parental consent. K-12 administrators get a Search build with no AI Overviews, AI Mode or Lens — only web, images, videos, news and books tabs — plus parent-level controls for child accounts. It's a sharp reversal of Google's November position that Search and AI were too integrated for schools to separate.

- [Google will let schools switch off AI in Search — TechCrunch](https://techcrunch.com/2026/12/16/google-will-let-schools-switch-off-ai-in-search-after-1b-ftc-settlement/)

## Also in tech

- **Adobe ships a generative-AI off switch for Photoshop and Lightroom** — a new checkbox in Photoshop 28.1, Lightroom Classic 16.1 and Lightroom 10.1 grays out Generative Fill, Expand and Remove; non-generative AI like Select Subject stays. | [Adobe](https://blog.adobe.com/en/publish/2026/12/16/expanding-choice-control-transparency-over-generative-ai-across-creative-cloud)
- **Hugging Face's tokenizers hits 1.0** — up to 50× faster single-threaded encode than 0.23, identical token IDs in 99.99% of encodes across a 3,611-tokenizer parity survey, and a WebAssembly build that runs tokenizers in the browser. | [Hugging Face](https://huggingface.co/blog/tokenizers-v1-release)
- **A third of crawler requests are waste** — Cloudflare measured November traffic: 32 of 100 named-crawler requests returned content the crawler already had (14 short-loop re-fetches, 11 unchanged pages, 6 re-queries of dead or blocked URLs). | [Cloudflare](https://blog.cloudflare.com/crawler-waste-freshness/)

## Business roundup

- **Ramp raised $3B at a $78B valuation** — third raise of 2026; its Inspect coding agent wrote 74% of merged PRs last month. | [Ramp](https://prnewswire.com/news-releases/ramp-raises-3-billion-at-78-billion-valuation-to-help-businesses-save-more-money-and-get-more-done-302968806.html)
- **Cyera raised $1B at a $20B valuation for agent safety** — Cyberstarts led; Goldman, Accel, Sequoia and Blackstone in. | [Business Wire](https://www.businesswire.com/news/home/20261216533211/en/Cyera-Raises-%241-Billion-to-Deliver-the-Intelligent-Platform-Needed-to-Secure-the-Agentic-Enterprise)
- **Anthropic is in talks to borrow ~$17B for Nvidia chips** — Goldman, Apollo and Blackstone would arrange the first deal under Nvidia's $500B financing platform. | [Bloomberg](https://www.bloomberg.com/news/articles/2026-12-16/goldman-apollo-weigh-17-billion-chip-debt-deal-for-anthropic)
- **Cognition acquired Zellic and V12** — the competitive-hacking security firm will power Devin Security and Red Teaming. | [Cognition](https://cognition.com/blog/zellic-joining-cognition)
- **Crux raised $100M to finance the AI data-center power buildout** — G2 Venture Partners and CalSTRS led, with a16z and Lowercarbon in. | [TechCrunch](https://techcrunch.com/2026/12/17/crux-raises-100m-series-c-to-help-finance-energy-for-the-ai-buildout/)
- **Ellipsis Health raised $70M for its Sage AI care manager** — CVS Health Ventures and Salesforce co-led the Series B. | [SiliconANGLE](https://siliconangle.com/2026/12/17/healthcare-ai-startup-ellipsis-health-raises-70m-for-its-sage-care-manager)

## Also noted

- LinearB's 2026 engineering benchmarks (8.1M pull requests, 4,800+ teams) find agentic-AI PRs wait 17.6 hours before anyone starts reviewing — 5.3× unassisted PRs. | [LinearB](https://linearb.io/resources/software-engineering-benchmarks-report)
