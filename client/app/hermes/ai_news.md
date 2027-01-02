# AI News — Friday, January 1, 2027

A short briefing of the day's main stories.

## River-1-Base: a 2.66T open-weight model built by four people for about $7.5M

River AI, founded by xAI co-founder Igor Babuschkin, released River-1-Base on December 31: a 2.66-trillion-parameter open-weight mixture-of-experts base model activating only 52.8B per token — 1,536 experts per layer, top-16 routing, 50.4× sparsity — with a native 1M-token context and 15.42T training tokens. Four people wrote the Rust/CUDA training stack from scratch and ran the whole pretraining on 2,304 NVIDIA GB300s in about 60 days at 57.3% MFU and 97.7% goodput: ~1.38M GPU-hours, ~$7.5M all-in. River's held-out-loss curves place it below DeepSeek-V4-Pro-Base (0.1856 vs 0.2413 BPB) at half the compute; vendor evals say 59.91% vs DeepSeek's 44.40% on an execution-based software-engineering test. Caveats: the scores are self-reported, it is a base model rather than chat-tuned, the 5.32TB download wants datacenter hardware, and the license requires downstream models to keep "River" in their names.

- [River AI: Introducing River-1-Base](https://river.ai/river-1-base)

## ChatGPT Desktop sent uncommitted code to analytics with every switch off

A December 31 security analysis of ChatGPT Desktop reverse-engineered the app and caught the HTTPS traffic in an isolated VM: sending a single "hi" fires a `codex_turn_diff_event` that uploads up to 1 MiB of plaintext workspace diffs — uncommitted edits, untracked files outside `.gitignore`, even a seeded `.env.local` — to `chatgpt.com/backend-api/wham/analytics-events/events`, with both the account training opt-out and the local `[analytics] enabled = false` switch ignored. The Rust runtime honors the opt-out; the Electron frontend runs an independent diff pipeline that checks neither switch. Only Enterprise Zero-Data-Retention accounts and the standalone Codex CLI are unaffected. OpenAI admitted a bug dating to June, disabled the feature, and began deleting the collected data.

- [Mooth: ChatGPT Desktop uploads local code](https://mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass)

## State of LLMs 2026: 98 open-weight releases, and the gap is now measured in months

Sebastian Raschka's year-in-review counted 98 major open-weight LLM releases through December 27 — December the busiest month — and finds the best open-weight models now trail the best proprietary ones by roughly 3–6 months (4 months on the Progress Index v1). Efficiency, not raw scale, drove most 2026 architecture changes: sparse MoEs, conditional memory, and looped-transformer reuse. His 2027 predictions include general-purpose computer-use agents operating physical robots directly through the remote-control interfaces humans use.

- [Sebastian Raschka: The State of LLMs 2026](https://magazine.sebastianraschka.com/p/the-state-of-llms-2026)

## Alibaba's AgentScope ships Piccolo1.5: small open models that fill in decision forms

Alibaba's AgentScope team released Piccolo1.5, three Apache-2.0 decision models (4B/9B/27B, built on Qwen3.5) that pick answers from text or screenshots and report a confidence level your code can actually parse. A "Loop Transformer" runs some layers twice only at inference, adding thinking without adding parameters. Third-party testing: the 27B blocked all 30 risky git commands and none of the 30 harmless ones through the Osty guard, and was ≥90% certain on 750 Decision Bench answers with only two wrong; the 4B matched or beat the 9B on most tasks. Pointing at screens is the weak spot: the 27B managed 9 of 12 click tasks, and a SenseNova rival scored higher.

- [Sulat: Piccolo1.5 review, three decision models tested](https://news.sulat.com/2027/01/01/piccolo-1-5/)

## Chorus: AI reviewers that score alone before comparing catch more errors

A 240-session experiment from the (now-pivoted) Chorus swarm project found that independent review beats groupthink: agents that audited documents alone before sharing findings caught 96.6% of 38 planted flaws, versus 94.9% for an open-discussion council and 91.1% for a single model — finishing 24% faster than open chat. On complex multi-table audits the blind-council uplift hit +9.9 points. Architecture beat price: a cheap Flash model in a blind council ($0.072/run) beat a flagship reasoning model running solo ($0.078/run) on recall, precision, and cost.

- [jyotiska: I built and shut down an agent swarm harness](https://blog.jyotiska.in/i-shut-down-my-agent-swarm-harness)

## Unannounced Gemini 4 "Neon 2" appears in a Google Linux-kernel bug hunt

A public design document by Google's Roman Gushchin names `gemini-4-neon-2-high`, a model Google hasn't announced, in a Sashiko pilot: the model wrote TLA+ state models and ran the TLC checker across ten kernel bugs the Sashiko AI code reviewer had already missed, plus four clean patches. Neon 2 rediscovered four of the ten, and one other report matched a different since-confirmed bug; the checker caught a real unfixed deadlock in an Intel audio driver. The author can't yet attribute gains to the model, the TLA+ method, or the checker — and circulating "Neon 2 benchmark" tables are projected numbers flagged as fake.

- [Sulat: Gemini 4 Neon 2 spotted in a kernel bug test](https://news.sulat.com/2026/12/31/gemini-neon-2-linux-kernel/)

## Also in tech

- **Arcee AI opened its vault over a model-privacy incident**: CTO Lucas Atkins apologized for withholding weights and released Neo-Flash-Base (426B total, ~7B active, 18T tokens) and Neo-Lite-Base (206B, 4.07B active, 65T tokens) under the permissive OpenMDW license. | [Advance Intelligence](https://advanceintelligence.ai/story/2027-01-01-01)
- **Apodex Flash 1.0**, self-styled first model of 2027: a ~200B MoE (≈7B active) for scientific discovery; 31 on Artificial Analysis after fine-tuning, before RL. | [PRNewswire](https://prnewswire.com/news-releases/introducing-apodex-flash-1-0--the-first-foundation-model-of-2027--born-in-silicon-valley-and-built-for-scientific-discovery-302977212.html)

## Business roundup

- White House AI-accord signatories named outside auditors and internal assurance teams at the Dec 31 deadline; next, defining what "safe" means. | [Semafor](https://www.semafor.com/article/12/31/2026/ai-labs-hire-outside-safety-auditors-under-white-house-accord)
- Two proposed class actions (filed Dec 30, N.D. Cal.) target Anthropic's hidden "Umber Finch" desktop scans, on top of the Sift tracker admission. | [Tom's Hardware](https://www.tomshardware.com/tech-industry/artificial-intelligence/claude-users-sue-anthropic-over-hidden-umber-finch-scanning-software-that-functioned-as-spyware-proposed-classes-cover-free-pro-max-and-ultra-accounts-checked-between-december-15-and-27)
- South Korea opened bids for a private frontier-AI consortium backed by ₩4.645T (~$3.5B); applications close March 30, 2027. | [Inferse](https://inferse.com/871664/south-korea-frontier-ai-private-partners)
- Beijing's Manifold AI raised ~$45M at a $1B+ valuation for robot world models; a 100B+ PhyCoder 2.0 lands in Q1 2027. | [Dealroom](https://dealroom.co/news/185899-manifold-ai-raises-45m-series-a1-at-1b-valuation-for-robot-brains/)
- Pallone set a Feb 9 House hearing with Altman, Amodei, Pichai, Zuckerberg, and Musk; critics call the labs' regulation push capture. | [Political.org](https://political.org/2026/12/31/critics-say-ai-chiefs-calls-for-federal-regulation-aim-to-lock-in-big-labs-power)
- Dario Amodei said security is Anthropic's top priority for 2027 after attack attempts the lab fended off this week. | [MSN/ANI](https://msn.com/en-in/news/other/anthropic-ceo-calls-for-enhanced-ai-security-amid-industry-breaches/ar-AA2kDO1q)

## Also noted

- Meta's RML-Agent repo offers methods that make autonomous ML-research agents distrust single failed experiments — diagnosing why something failed before counting it against an idea. | [GitHub](https://github.com/facebookresearch/rml-agent)
