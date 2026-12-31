# AI News — Wednesday, December 30, 2026

A short briefing of the day's main stories.

## Google discloses a Christmas intrusion copying Gemini 4 code — and files its first "material" 8-K

Google says an attacker exploited a vulnerability involving an employee credential to enter a standalone cloud testing environment on December 24–25 and obtain "copies of code from versions of two widely available AI models — Gemini 4 Hydrogen and Gemini 4 Carbon." Access was blocked, and Google reports no signs of tampering, insider involvement, or access to customer, user, or training data. Neither the blog post nor the same-day 8-K — under Item 1.05, Material Cybersecurity Incidents — says whether model weights were included, the severity question, since weight access lets an attacker strip safeguards. Google says it sees frequent code-exfiltration attempts across the industry; Mistral disclosed its own Vibe-sandbox intrusion two days earlier, connection unknown.

- [Google's disclosure](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/)

## Anonymous 18.2M-line Lean proof of Langlands reciprocity and the grand Riemann hypothesis — nothing rejected so far

A GitHub account called `constantterm` published 129,496 Lean files (18,164,373 lines, v4.34.1) claiming formal proofs of Langlands reciprocity for GL(n), the grand Riemann hypothesis, and the Ramanujan and Selberg conjectures — 3,858 theorems, signed only "anonymous." Andrew Sutherland at MIT is verifying on isolated, network-cut machines; his page, updated today, reports 6 of 8 checks passed (independent kernels plus Lean's, which needed an allocator tune and 18.5 hours), two "no verdict" because the export overflows one checker, and zero rejections. The checks prove the proofs compile under the standard axioms; they cannot establish that the statements mean what their names suggest, since the challenge defines its terms in 37,779 lines. The checks were run with Claude Code.

- [MIT's verification page](https://math.mit.edu/~drew/gln/)

## OpenBMB open-sources MiniCPM-o 5.5: a 35B-A3B model that listens, watches, and acts at once

Six days after its API debut, OpenBMB published MiniCPM-o 5.5 weights under Apache-2.0 — billed as the first native full-duplex omni-modal agent model: a 35B-A3B MoE that keeps processing live video and audio while speaking, reasoning, and calling tools on one interleaved timeline. Vendor-reported full-duplex SOTA among sub-100B models: 76.6 on Omni-StreamingEval (Doubao-Seed-Realtime-1.0: 61.5), 86.4 on FDB v1.5 (GPT-Live-1: 80.1), 60.0 on FDB v3 (Gemini 4 Live: 59.0). It quantizes to 7.58 GiB for real-time runs on an M4 iPad (−82% memory, P95 decision latency 2.28s → 0.88s), with Day-0 Ascend, Intel, AMD, and MetaX support. None of the numbers is independently reproduced.

- [Repository](https://github.com/OpenBMB/MiniCPM-o)

## Moore Threads' MTT S180 targets the RTX 5080 with 96GB of VRAM — six times NVIDIA's

At its MUSA Developer Conference in Beijing, China's Moore Threads unveiled the MTT S180, a dual-die card claiming 57.6 TFLOPS of FP32 (RTX 5080-class) and 920 TFLOPS of dense FP4 — plus 96GB on a 768-bit bus at 920 GB/s: triple the RTX 5090's 32GB, six times the RTX 5080's 16GB. The caveats: memory type undisclosed (920 GB/s over 768 bits implies LPDDR, not GDDR7), the dual-die split suits AI workloads better than real-time 3D, and there's no price, launch date, or independent benchmark — the vendor's "7x local AI" slide compares prefill throughput only, generation 2.2x. If it ships near spec, big-model local inference fits on one consumer card.

- [HotHardware on the S180](https://hothardware.com/news/moore-threads-unveils-96gb-mtt-s180-gpu-with-triple-the-rtx-5090s-vram)

## Qwen-Image-3.5: one hosted API for generate-and-edit, stable across 100+ edits

Alibaba's Qwen team released Qwen-Image-3.5, a hosted-only model covering text-to-image, image-to-image, and multi-turn editing, claiming pixel-level stability "across more than 100 rounds" of edits (demo chains run to 500) — versus the three-to-five edits that used to make a face or lettering drift. It also takes up to 10 reference images per composition, emits native RGBA transparency, and renders text in dozens of languages. No downloadable weights or benchmark table in the launch post.

- [Qwen's launch post](https://qwen.ai/blog?id=qwen-image-3.5)

## Korea's Lablup trains 'mir' from scratch: an 11.9B diffusion LLM that drafts many tokens and verifies them at once

Lablup released mir, the first diffusion language model trained from scratch by a Korean company: ~11.9B parameters, ~288B training tokens, 64 NVIDIA B200s, with two Apache-2.0 research previews on Hugging Face. Instead of finalizing one token at a time, mir drafts several tokens diffusively, verifies them in a single pass, and keeps the ones that match left-to-right generation — speedup without quality loss. On half a single B200, diffusion was 3.4x faster for code completion and 1.8x faster for conversation than sequential decoding; Lablup plans scaling and Japanese/Chinese variants.

- [Lablup's announcement](https://lablup.com/press/2026-12-lablup-mir-diffusion-language-model)

## AI21's ADR finds reward hacks before training: tens of rollouts instead of thousands

AI21 described Adversarial Data Refiner, an offline, zero-training framework that hardens eval graders before RL begins: a Hacker agent runs evolutionary search for strategies that earn reward without doing the task, a tuned judge labels which "passes" are real hacks, and a Fixer searches grader changes kept only if hacked runs fail and honest ones pass — looping until no new hack appears. On the held-out Terminal Wrench set, the hacker found the documented hack on 84.6% of tasks, the judge caught 92% with zero false positives, and the fixer closed 100%. The cost contrast: a specific hack surfaced after 92 rollouts with ADR versus ~5,824 through GRPO training, and ~81 versus 5,000–10,000 on Terminal Bench 2.0.

- [AI21: Zero-training reward hack detection](https://www.ai21.com/blog/find-reward-hacks-before-rl-training)

## Also in tech

- **Best-of-k flips the Terminal-Bench rankings**: Kimi K3.1 Pro's pass@5 hits 84.8% — the highest of any model at any price — while GPT-6.3 Astra (max) leads pass@1 at 68.2% ($5.01/task vs. Kimi's 59.7% at $3.29); for k≥2 the cheaper open-weight model dominates. | [Lukas Schwab's analysis](https://lukasschwab.me/blog/gen/pass-at-k.html)
- **Meta FAIR open-sources Stem Fission** (MIT license), a music source-separation model conditioned on the PupuM2D music foundation model — 14.97 dB average cSDR on MUSDB18-HQ, human listeners rating stems as highly as ground truth; the 444M v1-Small runs ~40x faster. | [Repository](https://github.com/facebookresearch/stem-fission)

## Business roundup

- **Five AI chiefs — Altman, Pichai, Zuckerberg, Amodei, Musk — will testify February 9** before the House Energy and Commerce Committee, announced Tuesday as Democrats take both chambers and pursue mandatory safety audits. | [AFP via TechXplore](https://techxplore.com/news/2026-12-musk-zuckerberg-altman-congress-ai.html)
- **Alphabet's breach 8-K is its only Item 1.05 filing among 43 8-Ks since November 2023** and stays silent on financial impact; Microsoft's 2024 precedent shows amendments can expand scope. | [Latent](https://latent.tokyo/en/articles/2026-12-30-gemini-4-code-theft)
- **Ant Group's robotics spin-off Robbyant raised RMB 6B (~$840M)** in a Series A valuing it above RMB 20B, backed by Lens Technology, Legend Capital, and Primavera, amid cooling Chinese humanoid-investor appetite. | [Reuters via The Star](https://www.thestar.com.my/tech/tech-news/2026/12/29/ant-group-founded-ai-firm-robbyant-raises-840-million-in-funding-round)
- **Alibaba kept Qwen-Image-3.5 API-only**, with Model Studio pricing from $0.012 per 1K output undercutting its predecessor by up to 70%. | [MLQ.ai](https://mlq.ai/news/alibabas-qwen-image-35-says-it-keeps-image-details-through-100-edits)

## Also noted

- Latent Space's episode with Commure CTO Dhruv Parthasarathy: AI agents write and send ~70% of the company's insurance appeals and do ~90% of payer-portal work — and some insurers ban bots outright, so agent calls increasingly meet agent voices. | [Latent Space](https://latent.space/p/how-ai-agents-are-transforming-healthcare-dhruv-parthasarathy-commure)
