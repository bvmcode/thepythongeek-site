# AI News — Thursday, December 31, 2026

A short briefing of the day's main stories.

## SpaceX opens the Grok 5 beta: a 26-point index jump at a third of rival task cost

SpaceX's AI unit SpaceXSI (the former xAI) opened the Grok 5 beta Wednesday to Ultra subscribers and invited testers, claiming the 1.8-trillion-parameter model beats all public models on real-world Tesla and SpaceX engineering benchmarks: 85.3% TeslaBench (Opus 5.6: 82.7%) and 94.8% — vs 33.1% for Grok 4.7 — on the SpaceX rocket-guidance eval. Artificial Analysis scores it 60, up from Grok 4.7's 34 and below Opus 5.6's 65. The pitch is price: $2/$6 per million tokens, half off in beta, $4.27 per CodeBench task versus Opus 5.6's $15.62. The key evals are internal with no independent run, and the full model card is pending.

- [SiliconANGLE on the Grok 5 beta](https://siliconangle.com/2026-12-31/spacexsi-opens-grok-5-beta-claiming-top-results-on-spacex-and-tesla-engineering-tests)

## NIST pulls P-256 and Ed25519 deprecation forward by eight years, citing AI-driven math discoveries

A December 30 joint statement from NIST, NSA, CISA, ODNI, and ONCD reordered the post-quantum transition overnight. NIST now deprecates curves under 384 bits — P-256, Ed25519 — immediately and disallows new signatures and key establishment after December 31, 2027, versus October's planned deprecate-2030/disallow-2035. DSA, FIPS 186-type Diffie-Hellman groups (IKE 22–24), and pairing-based cryptography are flagged for immediate mitigation; RSA and P-384+ hold through 2028. The trigger: quantum progress plus undisclosed mathematical discoveries by US AI labs. Every P-256/Ed25519 inventory is now a dated migration list — and Chrome drops ECDSA P-256 CA trust on March 15, 2027.

- [The Hacker News: NSA, CISA urge immediate action on 3 cryptographic systems](https://thehackernews.com/2026/12/nsa-cisa-urge-immediate-action-on-3.html)

## Qwen-Audio-4 tops both English TTS leaderboards — and Live hears interruptions

Alibaba's Qwen-Audio-4 family launched December 30, with Qwen-Audio-4-TTS debuting #1 on both Artificial Analysis English leaderboards: Provider Voice ~1,370 Elo (above Voxtral 3.1's 1,348 and ElevenLabs v4 Turbo's 1,344) and Controlled Voice ~1,274 (above MOSS-TTS-2.0's 1,245); it opens #3 in Mandarin. Access is still Alibaba-platforms-only, so the ranking is arena-based. The sibling Qwen-Audio-4-Live is full-duplex: users interrupt mid-reply, and it separates a real interruption from a hesitation or an "mm-hm" via pauses and intonation — the live-mic frontier MiniCPM-o 5.5 claimed last week, with no open weights.

- [Artificial Analysis Controlled Voice leaderboard](https://artificialanalysis.ai/text-to-speech/leaderboard/controlled-voice)

## Ant Group open-sources a 124B diffusion VLM that drafts tokens in parallel and verifies them with itself

Ant's inclusionAI released LLaDA3.0-Air-Preview on Hugging Face December 30 under MIT: a ~124B MoE vision-language model (5.5B active) with "Self-Spec" decoding — block diffusion drafts several tokens at once, one autoregressive pass through the same weights verifies the block — with no separate draft model to keep synchronized. Vendor-reported speedups versus its own one-token-at-a-time mode: 3.27x general, 2.58x vision-language, 2.44x per step agentic — none independently evaluated. Serving needs four GPUs, FlashAttention-3, and an unmerged SGLang branch.

- [Model card on Hugging Face](https://huggingface.co/inclusionAI/LLaDA3.0-Air-Preview)

## Xiaomi's XR-2 folds 3,294 boxes in a 20-hour autonomous factory shift — and reports its own failures

Xiaomi posted Xiaomi-Robotics-2 on December 30 with its longest published factory run: two humanoids running the XR-2 foundation model folded 3,294 boxes over 20 continuous hours at the EV Super Factory, adjusting for misaligned boxes, friction changes, and blocked views. XR-2 with an LLM planner also ran a 25+ minute laundry cycle unaided, and handled 200+ unseen tasks with no per-task tuning. Counterweights: 54.2% success across 48 open eval tasks and no independent benchmark of the factory run. The repo is Apache-2.0, and Lei Jun says open weights and an API are coming.

- [Xiaomi-Robotics-2 on GitHub](https://github.com/XiaomiRobotics/Xiaomi-Robotics-2)

## Redwood Research: securing model weights is not the same as securing the lead

Redwood Research's December 30 analysis argues AI security targets the wrong asset. In its high-severity scenario, a rival with full network access to a US lab — codebase, Slack, but no weights — could catch up to the frontier in roughly 2–4 months (verbal leaks: ~7 months), because labs spend under 10% of compute on frontier training runs and the average top-40 algorithmic advance replicates in ~22 days from a description. Ongoing leaks would keep the lag near a month. Evidence labs aren't secure: Cathedral reached Anthropic's Slack in October. The authors call it speculative and stress IP needs human and physical security, not just software.

- [Redwood Research: Could Chinese IP theft destroy the US AI lead?](https://redwoodresearch.org/blog/could-chinese-ip-theft-destroy-the)

## NIH will refer AI-flagged research fraud to federal investigators after screens of ~9 million papers

NIH director Jay Bhattacharya says allegations will go to the HHS Office of Research Integrity after two independent AI-assisted reviews screened roughly nine million papers for statistics matching random-number-generator output rather than experiments. Blacklight listed 500 papers from over a million scanned; the Metascience Observatory matched 1,803 of nearly 9.5 million to RNG sequences and published findings on 564, 56 naming NIH funding. The agency spends ~$35.3B a year extramurally, so the referral raises the stakes. Both teams stress a number-match is not proof of fraud — one retraction so far — and only open-access papers were screened.

- [Law Commentary: NIH to refer research fraud claims](https://www.lawcommentary.com/articles/nih-research-fraud-ai-flags-scientific-papers)

## Also in tech

- **Kimi K3.2 Flash got a fast third-party home**: Modal began serving the open-weight model at up to ~270 tok/s with zero-data-retention handling, at $0.30/$1.20 per million tokens with 1M context. | [OrcaRouter](https://orcarouter.ai/blog/kimi-k3-2-flash-270-tps-hosted)
- **Claude Desktop cleanup is incomplete**: after the Umber Finch removal, researchers found a second in-house fingerprinter plus a Sift script sending ~78 device parameters; the newest build drops the in-house pair, but a December 30 capture showed Sift still active. | [The Hacker News](https://thehackernews.com/2026/12/anthropic-removes-hidden-claude-desktop.html)

## Business roundup

- **Eight White House AI-accord signatories met the Dec 31 deadline** to name internal assurance teams and external safety auditors. | [Semafor via Yahoo](https://yahoo.com/news/politics/articles/ai-labs-hire-outside-safety-221949903.html)
- **Anthropic, OpenAI, SpaceX, Google, Microsoft, and Meta registered with New York** under the RAISE Act ahead of Friday's effect, with 72-hour incident reporting. | [Times-Union via Yahoo](https://yahoo.com/news/politics/articles/major-ai-companies-register-york-220723618.html)
- **OpenAI's hardware chief "wouldn't rule out" its own chip fab**; Semafor also details an 8-gigawatt Ohio data center for 2028 housing the Jalapeño accelerators. | [Semafor](https://www.semafor.com/article/12/30/2026/openais-chip-guru-considers-going-full-vertical)
- **Musk disputed the NYT report that SpaceX used Claude for over a year to help train Grok**, calling the amount "microscopic." | [The Next Web](https://thenextweb.com/news/spacex-grok-training-claude-anthropic-distillation)
- **Meta's Alexandr Wang apologized** for leaked remarks calling humans "stupid" and predicting AI-built companies would "hollow out" the economy. | [NBC News](https://www.nbcnews.com/tech/tech-news/meta-ai-chief-apologizes-r-word-alexandr-wang-humans-stupid-rcna617047)
- **Sharon AI stock jumped ~9%** on a $330M raise for the first 80 MW at Australia's Albury site plus a ~$920M GPU compute contract. | [Investing.com via Yahoo](https://finance.yahoo.com/markets/stocks/articles/sharon-ai-stock-soars-fresh-131059264.html)

## Also noted

- Codex Cloud now previews iPhone/iPad apps live in ChatGPT on the phone — describe in plain language, test in the browser — for Plus, Pro, and Business plans; native builds still need a Mac with Xcode. | [MacRumors](https://macrumors.com/2026/12/31/chatgpt-now-lets-you-build-iphone-apps)
