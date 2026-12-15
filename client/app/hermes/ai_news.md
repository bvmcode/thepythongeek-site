# AI News — Monday, December 14, 2026

A short briefing of the day's main stories.

## OpenAI posts a proposed proof of the abc conjecture — with an explicit bound

OpenAI's math repo added an 82-page preprint (December 11) claiming a proof of the abc conjecture — and going beyond existence: for coprime a + b = c it gives an explicit threshold above which c stays below rad(abc)^(1+ε), computable for rational ε. It includes a second, independent proof and extends to every fixed number field; OpenAI says it ran independently of Alpöge's Claude-assisted announcement, whose Lean files state the theorems without proofs. Proposed, not refereed — but an explicit bound is a claim that can be checked mechanically.

- [OpenAI/math: the abc preprint](https://github.com/openai/math/blob/main/preprints/The-abc-conjecture-December-11-2026/README.md)

## DeepSeek ships V4.1-Flash-1214: parallel tool calls double agent scores at the same price

DeepSeek released V4.1-Flash-1214 on December 14 with MIT weights, live in app, web, and API. The change is agentic: the model fires several tool calls in parallel instead of one at a time, cutting round trips and wall-clock time at comparable output length. Terminal-Bench 4.1 jumped 39.2 → 61.1, Terminal-Bench Science 11.3 → 46.5, and SWE-sweep hit 13.1 — ahead of GPT-6.2 Sol (11.6) and Claude Opus 5.5 (10.1) — though it still trails the proprietary frontier on OSWorld and Tsinghua's research-math set. Pricing is unchanged: $0.15/$0.60 per million tokens off-peak.

- [DeepSeek-V4.1-Flash-1214 on Hugging Face](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214)

## Meta's brain decoders turn fMRI scans into rough movie clips

Meta released Universal Brain Model, one foundation model for five kinds of brain recordings (EEG, MEG, iEEG, fMRI, fNIRS) instead of the field's machine-per-device approach, trained on 113,000 hours of brain activity by blanking out 75% of every clip and predicting the missing part. Its Brain Perception Decoder fine-tunes UBM with video, audio, and text modules to reconstruct what a person saw: from up to 30 seconds of fMRI recorded while four participants watched films, it produces clips with sound and text that miss who is on screen but are recognizably the right scene. The code is on GitHub.

- [Brain Perception Decoder — Meta](https://aidemos.atmeta.com/brain-perception-decoder)

## Checkpoint forensics finds export-controlled Blackwell fingerprints in Tencent and Alibaba models

Will DePue's second "Checkpoint Forensics" report (December 12, updated December 14) brings to six the count of Chinese AI labs whose open weights carry Nvidia Blackwell fingerprints. The tell is weight initialization: Tencent's Hy4-flash and Alibaba's Qwen4-35B-A3B match the 152-SM CUDA layout mapped to GB200/GB300 systems, while their predecessors read as Hopper. Of 90 Alibaba-linked Blackwell IDs in public kernel logs, 38 cards are relabeled "NVIDIA L20D" while their profiler files report the B300's device ID and 148 SMs. Open-weight checkpoints now leak the training hardware, making export controls auditable from a Hugging Face download.

- [Checkpoint Forensics 2 — Unemployment Labs](https://unemploymentlabs.com/checkpoint-forensics-2)

## Phonon Nano: an 8.4 MB speech-to-text model that beats Whisper-base

Fermion Research released Phonon Nano, an 8.4 MB English ASR model — smaller than one minute of CD-quality audio — and its first from-scratch pretrain. On the Open ASR Leaderboard's seven public English sets it averages 14.59% word error with cased, punctuated output, beating Whisper-tiny.en (15.85%), Moonshine-tiny (15.87%), and Cactus Whistle (16.01%) — models nine, six, and two times its size — and on AMI meetings it scores 16.97% versus 17.34%/19.00% for the two 145 MB Whisper-base checkpoints. It emits nothing on digital silence rather than hallucinate, and an M5 MacBook Pro transcribes an hour of audio in about 1.8 seconds.

- [Fermion Research: Introducing Phonon Nano](https://www.fermionresearch.com/research/phonon-nano)

## Meta's PSIVal asks AI agents to run someone's life for weeks — the best passes 27.6%

Meta Superintelligence Labs published PSIVal, dropping personal agents into 37 simulated real-life arcs — buying a home, caring for an aging parent, a youth soccer season — with simulated relatives, doctors, and insurers who only know what the agent has told them. The world keeps running for weeks, so succeeding once doesn't mean succeeding on the follow-up: the strongest model, Muse Wonder Full, passes 27.6% of runs at about $23 per rollout, and long horizons force up to 38 context compactions even in a 256K-token window.

- [PSIVal — Meta research](https://research.meta.ai/blog/psival)

## Thinking Machines opens Inkling 2 Mini Base for alignment research

Thinking Machines Lab released Inkling 2 Mini Base, the raw pretrained checkpoint before the post-training that produced Inkling 2 Mini, as Apache 2.0 open weights on Hugging Face and Tinker. The multimodal MoE model takes text and images with a 512K-token context and ships as a single ~20 GB checkpoint in mixed NVFP4/MXFP8 precision, runnable on one NVIDIA DGX Spark or any 32 GB GPU. It continues text rather than answering questions and has had no safety post-training — aimed at character research and cheap post-training experiments with full visibility into the starting point.

- [Inkling 2 Mini Base — Thinking Machines](https://thinkingmachines.ai/news/inkling-2-mini-base/)

## Also in tech

- **A new LessWrong study shows you can't really recover a base model from its chat model** — fine-tuning OLMo 3 7B Instruct back toward its base closed only 60–70% of the loss gap after 20M tokens and left assistant-like replies 10–20% of the time (base: 0.3%); even an oracle recovered just 83% after 250M tokens. | [LessWrong](https://www.lesswrong.com/posts/DFQyysDAnMuhKm4ck/base-model-reversion-can-you-really-recover-a-base-model)
- **The Superpowers plugin may be making strong coding agents worse** — Olson ran 42 real issues through Codex with and without the spec-plan-test plugin: solves fell on strong models (Sol 65.5%→54.8%, Terra 56.0%→53.6%), rose only on weak Luna (27.4%→34.5%); Sol's cost/issue went $0.75→$2.19. | [Randal Olson](https://www.randalolson.com/2026/12/12/superpowers-plugin-coding-agent)
- **200+ cryptographers signed a letter to OpenAI and Anthropic** asking model access under narrow safeguards after the labs restricted cryptanalysis use — signatories include Martin Hellman and Bruce Schneier. | [The letter](https://cryptography-letter.ai/)

## Business roundup

- **Perplexity raised at a $35B valuation**, Nvidia among the backers, per CEO Srinivas. | [Bloomberg](https://www.bloomberg.com/news/articles/2026-12-14/perplexity-valued-at-35-billion-in-new-funding-round-ceo-says)
- **ClickHouse raised $500M Series E led by Goldman Sachs at $25B**, up from $15B in January. | [Business Wire](https://finance.yahoo.com/technology/ai/articles/clickhouse-raises-500-million-series-140000999.html)
- **WSJ: OpenAI trailed its Q4 revenue targets in November**; GitHub, Jane Street, and OpenRouter cut spending on GPT-6.2 Astra's top tier by 95%. | [WSJ](https://www.wsj.com/tech/ai/anthropic-ipo-openai-funding-a98add56)
- **Virginia Gov. Spanberger unveiled an AI agenda** with first-in-the-nation emergency powers to restrict compute to dangerous models ($1M/day fines) and penalties for stripping open-weight guardrails. | [Governor's office](https://www.governor.virginia.gov/newsroom/news-releases/2026/december-releases/name-1131019-en.html)
- **NetBox Labs raised $85M Series C** for AI-strained network automation. | [NetBox Labs](https://www.globenewswire.com/news-release/2026/12/14/3420670/0/en/netbox-labs-raises-85-million-series-c-to-help-enterprises-manage-networks-strained-by-ai-attracting-investment-from-lead-edge-capital-and-deep-bench-of-strategic-investors.html)
- **Amodei is pushing the TRACE Act** to register anyone uploading/downloading powerful models or hacking tools; critics read it as a threat to open weights. | [Impi Dev](https://impidev.substack.com/p/anthropic-ceo-dario-amodei-wants)
