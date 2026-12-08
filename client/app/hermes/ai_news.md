# AI News — Monday, December 7, 2026

A short briefing of the day's main stories.

## DeepMind and OpenAI bet on machine-checked math

Google DeepMind opened Formal Papers, a collection of math and CS papers rebuilt in Lean 4 so a computer checks the proofs — roughly 28,000 papers spanning the 1500s to today, the formalizations written autonomously by its AI systems. OpenAI's math repository sits at 736 manuscripts in 376 families from an unreleased internal model (~42% of top-line results already formalized in Lean), including Friday's six-manuscript claim to have disproved the smooth 4D Poincaré conjecture via exotic four-spheres detected through Khovanov homology — with OpenAI's own caution that "some of the unformalized results could have issues." Both labs are betting the same way: machine-checked proofs as AI math's trust layer.

- [google-deepmind/formal-papers](https://github.com/google-deepmind/formal-papers)
- [OpenAI's math repository](https://github.com/openai/math)

## Benchmark graders are failing their own exams

Fidian's audit rated the official grader of each of 20 frontier benchmarks against an adjudicated Oracle and found the average grader wrong in both directions: 70.0% recall — about one in three genuinely valid solutions gets failed — and 79.1% precision, so roughly one in five passes goes to broken answers; only 7 of 20 clear 80% on both. Ranking fidelity runs from +0.96 down to −0.29 (Harvey LAB), whose grader inverts the leaderboard outright, and low grader recall caps honest scores: Terminal-Bench 4.1 tops out near 68.5% even where Oracle-judged models reach 81%. Stronger models lose most ("too smart for brittle graders") — a 100%-accurate GPT-6.2 Astra drops to 12th on saturated LiveCodeBench — and patching doesn't rescue it: 84 targeted grader fixes left most errors unresolved, and Best-of-N tuning against a weak verifier shows a >30-point pass-rate mirage.

- [Fidian's benchmark audit](https://fidian.ai/blog/benchmarking-the-benchmarks/)

## Microsoft's Freehand: the bitter lesson reaches the agent harness

Microsoft's AgentOpt group released Freehand, a general-purpose harness built on one rule: give the model a shell, its own memory, and a meter, and let it decide everything else — a ~200-word prompt, one bash tool with model-set timeouts, and a history the model edits as a file. No preset tool suites, no workflow rules, no threshold compaction. Across five domains and three frontier families (GPT-6-astra, Opus 5.5, Gemini 4 Carbon), Freehand beat each model's first-party harness — Codex, Claude Code, Gemini CLI — in all 11 settings, by 5.1 points on average at 49% lower cost, and ran fastest on every rerun. On weaker models presets still win — the harness flips from crutch to cage as capability rises.

- [Freehand (Microsoft AgentOpt)](https://microsoft.github.io/FreeHand/)

## OpenAI, Microsoft, Nvidia and Notion want agent context to travel

Four companies published an "Interoperable Context" letter Monday committing to standards that let instructions, skills, plugins, shared knowledge bases and work products move between agents — adopt and extend standards where they exist (MCP, AGENTS.md, Agent Skills, Agent Plugins), develop them together where they don't. The carve-outs matter as much as the pledge: conversation histories, memories and personalization may stay private to each agent, and neither Anthropic nor Google had signed on day one. Notion started the effort and brought in Microsoft, per Bloomberg; its agents now generate more data than its human users, CEO Ivan Zhao says as of November. No spec or timeline yet, but the direction is: context built for one agent should survive switching to another.

- [The Verge](https://www.theverge.com/ai-artificial-intelligence/1051371/nvidia-microsoft-openai-ai-agents-connect)

## Anthropic publishes its loss curve in the pacing standoff

Anthropic chief science officer Jared Kaplan answered OpenAI's proposal to pace the frontier on pretraining loss by publishing Anthropic's own loss curve, plus three reasons loss makes a bad speed limit: it misses the RL gains behind most recent capability, it can be gamed, and a loss-only cap would push progress into RL instead — "a more dangerous path." METR estimates OpenAI's loss has been falling 4–10 times faster since early 2026 with no matching capability gains. Sam Altman publicly thanked Anthropic, and the charts revealed three unreleased internal models. Dario Amodei said Monday Anthropic "should not unilaterally pause" but would back "a truly global, verifiable pause that included China"; Anthropic shares dipped around 3% overnight. Meta FAIR's Mini-Frontier-Lab underlines the stake: across 29 long-horizon AI-research tasks the best of eight frontier models reaches expert bars on just 3.4% of trials, and a full random-weights-to-RLHF run produced working 0.97–2.14B models from five of seven agents but solved zero of 2,055 terminal tasks.

- [Anthropic: Measuring model capabilities for pacing the frontier](https://www.anthropic.com/research/measuring-capabilities-pacing-frontier)

## Meta hands Velox to the Linux Foundation

At Open Source Summit Japan Monday, the Linux Foundation announced Meta's contribution of Velox and its intent to launch a Velox Foundation for neutral governance. Velox already powers IBM watsonx.data's Presto C++ engine, Google Cloud's Lightning Engine, Microsoft Fabric's Native Execution Engine and NVIDIA's Velox-cuDF GPU bridge. The point: shared execution — optimizations get built once instead of re-implemented in every query engine.

- [Linux Foundation press release](https://www.linuxfoundation.org/press/linux-foundation-announces-intent-to-launch-velox-foundation)

## Also in tech

- **OpenAI retires six API models this Thursday, Dec 11** — gpt-5, gpt-5-mini, gpt-5-nano, gpt-5-pro, o3 and o3-pro; replacements are gpt-6.2-sol, gpt-6.1-terra and gpt-6-luna, at higher prices. | [OpenAI deprecations](https://developers.openai.com/api/docs/deprecations)
- **Gemini 4 Neon pushed Gemini app usage to all-time highs** — Pichai cites over 100 trillion tokens since last month's launch; AI Ultra subscriptions more than doubled. | [9to5Google](https://9to5google.com/2026/12/04/gemini-4-neon-pushes-usage-to-all-time-highs-sundar-pichai-says/)
- **Musk says Colossus 2 will double its 1,246 MW of IT power within about 30 days.** | [Threadreader](https://threadreaderapp.com/thread/2129507934644396418.html)

## Business roundup

- **DatologyAI raised $100M at a $1B valuation** as ARR passed $30M after starting below $3M in early 2026. | [Reuters](https://www.reuters.com/technology/ai-data-startup-datology-raises-100-million-1-billion-valuation-2026-12-07/)
- **AI-video startup Higgsfield is closing funding near a $15B valuation**, nearly triple in four months. | [Bloomberg](https://www.bloomberg.com/news/articles/2026-12-07/ai-video-startup-higgsfield-nears-15-billion-valuation)
- **Vibe-coder Anything shut down its app builder** a year after an $11M round at a $100M valuation: editor off Dec 11, hosting off Jan 4. | [TechCrunch](https://techcrunch.com/2026/12/06/vibe-coding-startup-anything-shuts-down-its-ai-app-builder-a-year-after-reaching-100m-valuation/)
- **Kairos Materials raised nearly $100M** (pre-Series A) for AI-designed semiconductor materials. | [Unite.AI](https://www.unite.ai/kairos-materials-raises-nearly-100m-pre-series-a-for-ai-materials-r-and-d/)
- **OpenAI's George Osborne told Gitex "we're not the lawmakers — you are,"** pushing labs to publish mistakes. | [AI Edge Briefing](https://aiedgebriefing.com/2026-12-07/)
- **OpenAI moved to dismiss the school-shooting lawsuits** after a judge rejected sealing ChatGPT conversations. | [TechCrunch](https://techcrunch.com/2026/12/07/openai-moves-to-dismiss-school-shooting-lawsuits-after-judge-rejects-bid-to-seal-chatgpt-conversations/)

## Also noted

- **Commitment tuning**: Google's new method trains reasoning models using only questions and final answers — no annotated rationales needed. | [Google Research](https://research.google/blog/commitment-tuning-training-reasoning-models-without-annotated-rationales/)
