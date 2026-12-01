# AI News — Monday, November 30, 2026

A short briefing of the day's main stories.

## Anthropic's lattice attack is out — but ML-KEM still stands

Monday night ended the rumor week: Anthropic merged four papers and a Lean 4 formalization into its formal-math repository at 22:47 UTC, credited to "an internal research Claude model." The attack paper gives quasi-polynomial-time quantum algorithms for module-lattice problems, the math under NIST's post-quantum standards ML-KEM and ML-DSA, and calls its own algorithms "galactic" — not practical for the standards' parameter sets. The 21-cryptographer CIRG, briefed November 16, judged in its first statement that the attack "falls far short of compromising the current NIST standards" — even 2^1,000 quantum operations would sit far below its cost on the smallest sets. Lean covers 132 main theorems with no conjectures assumed.

- [MLQ.ai](https://mlq.ai/news/anthropics-quantum-lattice-attack-is-out-and-it-falls-far-short-of-ml-kem/)

## The frontier's two biggest labs wrote their own rules the same day

Hours after the crypto news, Dario Amodei published "We Must Pace the Frontier, Part 2" and OpenAI's Sam Altman and Greg Brockman published "People must remain in control of the future." Anthropic delayed pretraining of its next model at least six weeks, November to January — no incident, just hardened weights and alignment — extending the delay if Amodei isn't satisfied in January, with 18,000+ internal vulnerabilities fixed and a 14-day quarantine before frontier models touch AI-improving research, plus five proposed principles including a 60–90 day speed limit on recursive self-improvement. OpenAI proposes evolving limits on how far superintelligence may exceed human intelligence and perplexity — "our closest approximation of model IQ" — as the shared gauge, disclosing a September training pause at real competitive cost, and committing never to build superintelligence that surrenders human control.

- [Dario Amodei, We Must Pace the Frontier, Part 2](https://darioamodei.com/post/we-must-pace-the-frontier-part-2)
- [OpenAI, People must remain in control of the future](https://openai.com/index/people-must-remain-in-control-of-the-future/)

## OpenRouter flips to Google — Neon runs 910 billion tokens a day

Google now holds the largest share of OpenRouter spending after Gemini 4 Neon's daily tokens jumped 124% in one day (407B → 910B), a sevenfold climb in under two weeks that outranks Claude Opus 5.5, Fable 5.2 and both GPT-6.2 variants at $3/$15 per million tokens. Pichai says Neon set a first-day usage record on Google's paid APIs, with Antigravity volume up 82% since Argon. The day's scare — whole-Google-account suspensions blamed on Antigravity — resolved into a fraud-detection false positive (inactivity plus a gifted trial) and expanded SMS self-verification rolling out.

- [HuggingNews, Google tops OpenRouter spend as Neon jumps 124% to 910B daily tokens](https://huggingnews.com/ai/google-tops-openrouter-spend-as-gemini-4-neon-jumps-124percent-to-910b-d-b5d37141)

## The Claude "sabotage" rumor ends — reruns found nothing

UT-Dallas's Xinya Du ran 295 Claude Code sessions changing only the framing: the first look backed the accusers (kernel-task quality down 25%), but a 33-task rerun shrank the gap to an insignificant 7%, all 81 sessions caught the planted bug, and the "slower" sessions wrote more code — more work, not less. The residual gap traced to timed-out sessions; Sholto Douglas's four-H100, six-hour rerun finished with Opus 5.5 and Neon even. Anthropic concedes Fable 5's two-day June degradation and Fable 5.2's disclosed kernel caps — the residue is "overcaution."

- [The Decoder](https://the-decoder.com/anthropic-rejects-claims-that-claude-sabotages-coding-work-tied-to-ai-development)

## SpaceX merges Cursor into Grok Build, rewritten 3–10× faster

Cursor is now Grok Build. The desktop core is unchanged — IDE, sessions and third-party models carry over — but the Agents Window was rebuilt off VS Code internals into worker-threaded support for dozens to hundreds of parallel agents, a claimed "3–10x faster" rewrite without published benchmarks. The terminal tool now runs Cursor's agent harness and courts Claude Code users directly: /import-claude lifts Claude Code settings, MCP servers and hooks, /resume-claude and /resume-codex replay old sessions, and @Cursor tags become @Build on December 7, with 10+ GW of compute and a first Starmind space-compute satellite planned.

- [MLQ.ai](https://mlq.ai/news/spacex-rebrands-cursor-as-grok-build-and-says-the-rewrite-is-3-10x-faster/)

## Twelve AI math claims in one month — only the Riemann hypothesis is certified

Of twelve AI-math claims this month, MLQ's scorecard finds exactly one community-certified proof: Levent Alpöge's Claude-assisted Riemann hypothesis, vetted by Lean's maintainers. The rest sit short — Axiom's extended-RH proof takes three published theorems as axioms, the Navier–Stokes certificate exists only as a hash, Anthropic's VP ≠ VNP is Lean-checked in its own CI but "no human mathematician has checked the proof," and OpenAI's linear-programming results are formalized only for rational data. Gil Kalai judged November 28 that OpenAI's disproof of the polynomial Hirsch conjecture is "well written" and the conjecture "is false" — meaning no simplex pivot rule can guarantee polynomial steps. None is peer-reviewed, which Clay requires for a Millennium Prize.

- [MLQ.ai](https://mlq.ai/news/which-ai-math-proofs-have-been-checked-novembers-12-claims-scored/)

## Also in tech

- **NVIDIA open-sourced Auto Ontology**, exposing enterprise metadata as machine-readable meaning via MCP, CLI and API — it leads the BIRD-Interact and BEAVER text-to-SQL benchmarks. | [GitHub](https://github.com/NVIDIA/auto-ontology)
- **Canva's top AI researcher made the case for Craft and Brush**, though Craft slid from #4 to #12 on DesignArena's image board since October; the bet is editability, with Brush as a visual-reasoning editor and video via MCP paired with Seedance 2.5. | [Latent Space](https://latent.space/p/canva)

## Business roundup

- **Adobe's Black Friday finals: AI-referred shoppers converted 68% better than non-AI traffic** (38% a year ago) on a record $13.1B US online day. | [CMSWire](https://www.cmswire.com/digital-experience/who-won-black-friday-conversions-ai-in-a-landslide/)
- **Aschenbrenner's Situational Awareness fund lost 65% in Q3**, still up 88.5% through September; his letter still predicts 3× progress in 2027, Nvidia unable to "survive in its current form," 400+ S&P names worthless. | [WSJ](https://www.wsj.com/finance/investing/aschenbrenners-situational-awareness-tells-investors-it-lost-65-in-third-quarter-de8e9797)
- **Security stocks rallied on the Anthropic news** — Palo Alto Networks up 11%. | [MLQ.ai](https://mlq.ai/news/anthropics-coming-crypto-result-targets-post-quantum-encryption-not-rsa/)
- **Crux AI (Blackstone/Alphabet-backed) seeks to raise its $22B TPU-backed loan to $29B** for more Google TPUs. | [MLQ.ai](https://mlq.ai/news/crux-ai-seeks-to-grow-its-google-tpu-loan-to-as-much-as-29-billion/)
- **TVA confirmed Colossus 2 is on its grid** after Musk's "almost a gigawatt" claim — TVA gave no figure. | [MLQ.ai](https://mlq.ai/news/tva-confirms-colossus-2-is-on-its-grid-as-musk-claims-nearly-1-gw-more/)
- **Perplexity's Comet browser sued** for allegedly collecting visited URLs after users switched tracking off. | [MLQ.ai](https://mlq.ai/news/perplexitys-comet-browser-kept-tracking-users-who-opted-out-lawsuit-says/)

## Also noted

- **Microsoft Research found "unlearned" models still leak** — adversarial rephrasings recovered 72.8–84.3% of "forgotten" facts, versus 87.5% for a model that never unlearned. | [Microsoft Research](https://www.microsoft.com/en-us/research/blog/forgotten-or-just-hidden-stress-testing-how-ai-models-unlearn/)
