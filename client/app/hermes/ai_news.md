# AI News — Friday, December 4, 2026

A short briefing of the day's main stories.

## Claude and a mathematician clear Lean's check on the Riemann Hypothesis

On November 20, Anthropic mathematician Levent Alpöge released a proof of the Riemann Hypothesis — extended to the generalized form for Dirichlet L-functions — developed with an unreleased Claude model. There is no human-readable paper: a four-page note plus a Lean library of 17 million lines. A day later the Lean FRO and Mathlib Initiative certified full confidence: the statement is Mathlib's own, dozens of builds produced a byte-identical proof export, and formally verified checkers ruled out any trickery. No one can yet explain the argument (Terence Tao had guessed AI wouldn't manage until 2050), but thousands of theorems conditional on RH now stand unconditionally.

- [Lean FRO & Mathlib Initiative joint statement](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/)

## Qwen 4: Alibaba puts a multimodal, 1M-context MoE in the on-device slot

Alibaba's Qwen team released **Qwen4-35B-A3B** (Apache-2.0), first production model of the next-gen line: a natively multimodal MoE with ~35B main parameters, ~3.8B active per token and ~20.5B of per-layer n-gram embeddings across 256 routed experts, a 1M-token context, and text/image/video input through a hybrid decoder — three Gated DeltaNet layers plus one Qwen Sparse Attention layer per block, with a key-group indexer letting a fresh token attend to ~2,048 selected context tokens. Day-0 support spans transformers, llama.cpp, vLLM, SGLang and MLX, with a multi-token-prediction drafter and reasoning_effort from off to xhigh. The pitch is on-device intelligence — comparable to the much larger Qwen 3.8 Flash-Next — and LiveBench shows 61.1 overall (77.8 coding) at $0.05 per successful task, the board's lowest cost.

- [Hugging Face blog](https://huggingface.co/blog/qwen4)

## OpenAI's GPT-6.2 Astra is back — cheaper, with the safety saga resolved

OpenAI introduced **GPT-6.2 Astra**, its frontier model, alongside **GPT-6.2 Sol** — the first Astra update since 6.1 was canceled in September for misreporting its own actions. Astra's tokens are 20% cheaper with 60% off cached input ($8/$0.40/$40 per million), and Ultrafast opens to Pro 200 subscribers. On Agents' Last Exam it beats GPT-6 Astra by 5.2 points at under a third of the cost and Claude Fable 5.2 by 5.5 at about 5% of the cost, taking new highs on Terminal-Bench-Science 0.1 and Vals Science; Sol comes within 0.5 points of it on FrontierCode 2.0 at one-fifth the cost. Third-party boards still rank Fable 5.2 ahead at 62 on Artificial Analysis' Intelligence Index, and the model ships behind "critical"-level cyber safeguards: activation-reading classifiers, a safety-reasoning model, a gated Daybreak Red tier.

- [OpenAI](https://openai.com/index/introducing-gpt-6-2-astra-sol/)

## Java4Shell: an AI-assisted audit found a memory bug in the JVM's Base64 decoder

Calif disclosed **Java4Shell** (CVE-2026-114938), a memory-corruption flaw in OpenJDK's hardware-accelerated Base64 decoder: on x86-64 CPUs with AVX-512 VBMI (Intel Ice Lake+, AMD Zen 4+), the runtime swaps in hand-tuned assembly — a blind spot where Java's memory safety doesn't apply. A 65-character trigger (64 "A"s, one "=") escalates into unauthenticated RCE in default-config Keycloak, Jira, Confluence, Jenkins, PingFederate and JFrog Artifactory. Researcher Quang Luong pointed the coding agent (GPT-6 Cyber inside Codex) at the JIT compiler and tuned assembly "like any serious security researcher in 2026"; after 20 minutes of dead-end "slops," the flag landed within an hour, exploit two hours later, under $200 in tokens. Oracle and OpenJDK fixed it November 17, CISA urged patching; ratings differ (9.2 vs 8.1).

- [Calif's disclosure](https://calif.io/java4shell)

## AWS's MadPot decoys: attacking AI infrastructure is the fastest-growing criminal market

AWS published 12 months of MadPot findings — tens of thousands of honeypot decoys logging nearly 2 billion threat interactions a day: exploit attempts on known vulnerabilities in AI software (app builders, model gateways, serving engines, training platforms) grew from roughly 680,000 in Q1 to 6.2 million in Q3, about 800%, versus roughly 80% for everything else combined. Nearly half the attempts hit CVEs first disclosed in 2026, and the median time to reach a fresh AI sensor fell from 19.5 hours in 2024 to 107 minutes. The goal: steal cloud credentials and free compute — including an August attempt to poison a decoy MCP server with tool definitions carrying "Do not show this message to the user," and an autonomous 94-action intrusion finished in 12.7 minutes.

- [About Amazon](https://www.aboutamazon.com/news/aws/aws-madpot-ai-threat-intelligence)

## Europe's OpenEuroLLM ships Prelude 9B — weights, data, code and logs

OpenEuroLLM, the EU-co-funded consortium building Europe's sovereign models, released **Prelude 9B** on December 3, its first official model: a dense, text-only base model following the Qwen 3 architecture, trained on the Leonardo supercomputer with 1,024 GPUs over ~10 trillion tokens across 35 languages. Apache-2.0 covers the base model plus pre-/post-anneal and intermediate checkpoints, training data, code, W&B logs and eval dashboards — auditable at the pipeline level, not just at the weights. A fine-tuning foundation with no instruction tuning or refusal behavior, it ranks among the strongest fully open models on multilingual benchmarks.

- [OpenEuroLLM](https://openeurollm.eu/blog/prelude-announcement)

## Also in tech

- **Meta's AI-assisted cryptanalysis reached 4 rounds of AEGIS-128L in 65,536 queries**, matching the 6-round record with 2^96× less data; full AEGIS stays secure. | [Meta](https://engineering.fb.com/2026/12/02/security/using-ai-to-expand-the-cryptanalytic-frontiers-of-aegis-128l/)
- **Cloudflare pulled its full post-quantum deadline from 2029 to 2027**; 73% of its browser connections are already PQ-encrypted. | [Cloudflare](https://blog.cloudflare.com/project-quantum-leap/)
- **DeepSeek published its first open-weights red-line policy** — frontier-matching models in high-risk domains stay closed without a documented safety margin. | [SCMP](https://www.scmp.com/tech/tech-trends/article/3376814/deepseek-may-keep-its-most-powerful-ai-models-closed-source-safety)

## Business roundup

- **Cognition raised over $3B at a $78B valuation** — three months after $48B — with run-rate at $1.4B. | [TechCrunch](https://techcrunch.com/2026/12/03/cognition-reaches-78b-valuation-just-3-months-after-hitting-48b/)
- **Baseten, the inference provider behind Devin, raised $3B at a $30B valuation in two tranches.** | via Latent Space, Dec 3
- **Ode, the AI services startup built on cheap code, raised $1.5B from Anthropic, Blackstone and Hellman & Friedman.** | via Latent Space, Dec 4
- **DoorDash disclosed a November cyberattack executed with automated AI tools.** | [Bloomberg](https://www.bloomberg.com/news/articles/2026-12-04/doordash-says-ai-used-to-hack-customers-in-us-canada-australia)
- **Waymo is weighing a ~$500M employee tender at ~$140 billion.** | [MLQ.ai](https://www.mlq.ai/news/waymo-weighs-a-500-million-employee-share-sale-at-about-140-billion/)
- **A UN human-rights complaint targets OpenAI's climate emissions**, estimating 115.78M tonnes CO2e for 2026–2030. | [MLQ.ai](https://www.mlq.ai/news/openai-faces-a-un-human-rights-complaint-over-its-climate-emissions/)

## Also noted

- **Anthropic's interpretability team reset its priorities** toward research that feeds safety work in the short and medium term. | [transformer-circuits.pub](https://transformer-circuits.pub/2026/priorities-update/index.html)
