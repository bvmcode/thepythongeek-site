# AI News — Saturday, December 12, 2026

A short briefing of the day's main stories.

## Nvidia will lease — not sell — its AI systems to regional cloud providers

Instead of selling chips to makers of computer equipment, Nvidia now plans to supply complete, integrated computer systems to overseas regional cloud providers and retain ownership of them "for their entire useful life," CEO Jensen Huang told a classified House Intelligence Committee hearing. The framework adds periodic physical inspections, end-user disclosure requirements, Commerce licenses before access, and "visibility into where every system is and who is using it" — and only hyperscalers exempt. Huang framed it as the counterfactual for the Megaspeed diversion allegations: "A cloud provider cannot resell systems it does not own." Lawmakers pressed him anyway — chairman Rick Crawford said he was disappointed Huang could not answer some questions — and Nvidia closed down 5.5% Thursday at $125.57.

- [Quartz: Nvidia plans to own AI systems it ships to overseas cloud providers](https://qz.com/nvidia-own-ai-systems-overseas-cloud-providers-121126)

## Anthropic's six-week training pause now has a length

The Washington Post reports the scale of the pretraining slowdown Anthropic flagged earlier this week: the company is pausing initial training of its next model by at least six weeks — pushing the run to January — to make security upgrades, after internal Model 7 became the first model assessed individually as crossing the Responsible Scaling Policy's automated-AI-R&D threshold. Alongside the pause, Anthropic moved its own catastrophic-risk assessments upward: misalignment went from August's "very low" to "low," and automated AI R&D from "low" to "uncertain."

- [The Washington Post: Anthropic pauses some AI work and warns its technology has gotten riskier](https://www.washingtonpost.com/technology/2026/12/11/anthropic-pauses-training-next-ai-model-by-six-weeks-over-safety-fears/)

## Persistent mode shows what 24 hours of Astra actually buys

The 24-hour persistent mode that shipped with Friday's GPT-6.3 Astra launch is already showing where long-horizon compute pays. On OpenAI's KernelGen 1P benchmark — writing correct, high-performance kernels for custom AI hardware — Astra scored 76.5% in persistent mode, up from 60.8% at max effort, and on a set of open mathematical research problems it rose from 67.3% to 78.5% given up to 24 hours per problem. The fine print is real: testers report persistent reasoning roughly doubles token use, Artificial Analysis scores it 63 — between xhigh and max effort — at 3x the cost of max, and a system-card plot shows added persistence helps the model work around blockers while making it worse at knowing when to stop.

- [OpenAI: Introducing GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/)

## Bug Hunt Bench crowns GPT-6.3 Astra on real production bugs

Bug Hunt Bench — Pawel Huryn's independent leaderboard: 105 real bugs hidden across two production codebases, each model run inside the CLI its own vendor ships, every diff graded blind against a withheld answer key — has a new leader: GPT-6.3 Astra at 64.7 of 105 planted bugs fixed at max effort, a mean of 3 runs in about 54 minutes at $27.16 a run, with 63.3 at xhigh. The board spans 435 scored runs across 60 frontier models, and only judge-verified planted-bug fixes count.

- [Bug Hunt Bench leaderboard](https://bughunt.productcompass.pm/)

## Cloudflare's Clef 2 pushes decision models toward frontier quality

Cloudflare shipped Clef 2 on Workers AI, the second generation of its open-weight decision models, rebuilt on a new mixture-of-experts Qwen4 backbone. It answers questions about text, JSON, and images in a single pass — now up to 32 images per request, up from 4 — at the same price as the original ($0.24 per million input tokens, no output charge), about 100 ms typical, up to 2.7x faster on long inputs. On Cloudflare's decision benchmarks it beats Jev 1.14 across the board and Perplexity Decider v1.3, Liquid d1.3-ultra, and Baseten Bison 1 on most, with the largest leads in classification and reasoning — MMLU-Pro 91.0 and MuSR 94.9 — and it takes the Decision-Score comparison with Microsoft's Decision-1.1 (HLE 60.1 vs 46.1). The open weights are on Hugging Face under Apache 2.0.

- [Cloudflare changelog: Introducing Clef 2](https://developers.cloudflare.com/changelog/post/2026-12-11-clef-2-workers-ai)

## Trump signs NSPM-19: use AI for federal cyber defense "wherever possible"

President Trump on Friday signed NSPM-19, a four-part national security memorandum directing federal civilian agencies to inventory internet-facing and high-impact systems, assess their risks, remove them from the public internet where possible, and replace legacy technology — instructing agencies to use AI systems to accelerate that work wherever they can. It promotes critical-infrastructure operators' use of AI to analyze vulnerabilities and validate patches, considers conditioning state cybersecurity grants on minimum risk-based practices, and codifies the administration's push for voluntary corporate threat-data sharing. DNI Jay Clayton called it an acceleration of AI-enabled cyber defense; much of the memo restates existing CISA direction, with no deadlines or dollar figures.

- [Cybersecurity Dive: Trump memo stresses unmet cyber defenses amid AI-fueled attack surge](https://www.cybersecuritydive.com/news/trump-cybersecurity-memorandum-ai-networks-grants-incident-response/877160/)

## Also in tech

- **Gemini Live can now take typing mid-conversation** — a Saturday rollout adds an "Ask Gemini" text box inside active Live sessions while voice stays armed, on Android and iOS. | [9to5Google](https://9to5google.com/2026/12/12/gemini-live-redesign-type-talk/)
- **Persistent reasoning entered the Responses API in beta** — a 24-hour deadline knob plus a hosted `clock` tool in background mode; not yet with the Conversations API or multi-agent. | [OpenAI docs](https://developers.openai.com/api/docs/guides/persistent-reasoning)

## Business roundup

- **OpenAI's Jony Ive device slips past 2026** — no first look this year; a Dec 7 court filing says shipping no earlier than February. | [Fortune](https://fortune.com/2026/12/11/openai-will-not-reveal-hardware-device-in-2026-as-planned-ceo-sam-altman-says-leaks-could-start-to-happen/)
- **OpenAI registered its first mainland-China entity** — Aolian (Shanghai) Supply Chain Management, in the FTZ for hardware procurement; ChatGPT stays unavailable there. | [SCMP](https://www.scmp.com/tech/tech-trends/article/3377772/openai-sets-first-mainland-china-subsidiary-focused-hardware-and-supply-chains)
- **Commerce added worldwide licence requirements** on helium refrigeration, Cryo-ECAD software, resonator cavities, and backside power delivery — filed Dec 11. | [Federal Register](https://public-inspection.federalregister.gov/2026-25447.pdf)
- **Karman Industries raised $320M at a $1.6B valuation** for water-free supercritical-CO2 data-center cooling; 3GW+ of claimed demand; first units summer 2027. | [GlobeNewswire](https://www.globenewswire.com/news-release/2026/12/11/3419919/0/en/karman-industries-raises-320-million-to-build-modern-thermal-and-power-infrastructure-with-over-3gw-of-data-center-demand.html)
- **Anthropic cofounder Tom Brown pledged shares for nearly 20 million kids** — one share each for children born 2022-2026. | [Fortune](https://fortune.com/2026/12/11/dad-little-money-savings-anthropic-cofounder-tom-brown-stock-20-million-kids/)
- **Cisco quietly bought Crimson Ray**, a six-month-old stealth AI-agent-security startup, folding it into Splunk — Cisco's fourth AI security acquisition of 2026. | [SDxCentral](https://www.sdxcentral.com/news/cisco-acquires-mystery-ai-security-startup-crimson-ray/)

## Also noted

- **Bug Hunt Bench publishes every run's receipt** in its GitHub repo. | [GitHub](https://github.com/phuryn/bug-hunt-bench)
