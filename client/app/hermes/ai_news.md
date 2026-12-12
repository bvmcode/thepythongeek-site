# AI News — Friday, December 11, 2026

A short briefing of the day's main stories.

## OpenAI ships GPT-6.3 Astra — one month after GPT-6.2 fell flat

OpenAI shipped its new flagship GPT-6.3 Astra today — ChatGPT, Codex, and the API as gpt-6.3-astra — at unchanged prices ($8/$0.40/$40 per million tokens). It tops seven of OpenAI's nine comparison tests, led by Terminal-Bench 4.1 at 67.3% — ahead of Claude Fable 5.2 and Opus 5.5 (both 65.8%) and Gemini 4 Neon (61.2%) — at one-tenth of Fable's per-task cost, while Fable keeps the AA Intelligence Index crown (64.8 vs 64.0). New: persistent mode keeps one request grinding through long agent runs, and Astra now takes in sound and motion directly. ChatGPT usage limits triple and serving is 25% faster. Sam Altman told reporters the month-later release was deliberate: "Clearly, there was stuff people didn't like about 6.2."

- [OpenAI: Introducing GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/)

## Anthropic crosses its automated-R&D threshold — and delays its next pretraining run

Anthropic's December 10 AI R&D Risk Update reports that internal Model 7 crosses the Responsible Scaling Policy's "Automated R&D in key domains" threshold — not full automation, but significant acceleration. Catastrophic risk under this threat model moves from August's "low" to "uncertain": no frontier lab can confidently keep sophisticated actors out of model weights, and Anthropic is no longer confident stating its models' limitations. Mitigations include delaying the next major pretraining run and waiting periods before new models feed capabilities research.

- [Anthropic: AI R&D Risk Update, December 2026 (PDF)](https://assets.claude.com/5138206ba4bff1f425c849a6198b806a4d962ad5.pdf)

## Claude Duet goes global as Anthropic lifts the waitlist

Claude Duet left research preview on December 10 with no waitlist for all paid plans in more than 150 countries, on iOS, Android, Mac, and web. It watches email, calendar, and chats, files a morning brief, and starts tasks unprompted on Claude Opus 5.5, running in its own cloud computer and browser you can watch live and take over mid-task. The gap: the EEA, UK, and Switzerland are still excluded while Meta's Muse and OpenAI's Dots both expanded there in recent weeks.

- [Anthropic: Work has a new rhythm with Claude Duet](https://claude.com/resources/articles/claude-duet-waitlist-lifted)

## Gemini Transcribe 1 and Live 1 take aim at voice agents

Google shipped two speech-to-text models on December 10: Gemini Transcribe Live 1 for real-time streaming — 88 languages, noisy phone-call tolerance, first place for streaming accuracy on Voice Arena — and Gemini Transcribe 1 for recordings up to eight hours with timestamps and multi-speaker separation. Both accept 1,000 custom biasing terms for domain vocabulary, and both are live in Google AI Studio and the Gemini API.

- [Google: Accurate, robust transcription for real-world audio](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/)

## AlphaFold Kinome maps the cell's control circuitry

AlphaFold Kinome, introduced December 10, predicts how kinases — the enzymes that attach phosphate tags — switch proteins on and off to coordinate cellular decisions. The wiring matters because for over 95% of known phosphorylation sites science does not know the responsible kinase, though those calls govern cell growth, division, and DNA repair, and faulty signaling drives cancer. Over 150 million kinase-signaling predictions across humans and five model organisms enter the public AlphaFold Database.

- [DeepMind: AlphaFold Kinome](https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/)

## Alibaba's Qwen-SVG makes multimodal output executable code

Qwen-SVG, open-sourced this week with a tech report, generates images, animations, video, text, and audio from one shared representation written entirely in code — readable, editable, composable, executable descriptions of the world, openable in a browser and editable piece by piece. The bet: if every modality becomes code, cross-modal editing and composition collapse into programming.

- [GitHub: QwenLM/Qwen-SVG](https://github.com/QwenLM/Qwen-SVG)

## Perplexity adds a browser to its Agent API

Agents in Perplexity's Agent API can now drive a Chromium sandbox to reach pages search and fetch cannot, reading them as structured text so scripts can interact and extract data efficiently; it beats vendor browser tools on benchmarks at slightly higher cost per task, with browser use included in sandbox pricing.

- [Perplexity: Introducing the browser in the Agent API](https://www.perplexity.ai/hub/blog/introducing-the-browser-in-the-agent-api)

## SpaceX clears zoning for its $50 billion, 6-gigawatt Colossus 3 AI campus

Cochise County, Arizona's planning commission approved SpaceX's $50 billion, 6-gigawatt Colossus 3 data-center campus 7-2 after a nearly 10-hour hearing that residents booed, with objections centered on water, power, and wildlife.

- [Tom's Hardware](https://www.tomshardware.com/tech-industry/data-centers/spacex-wins-vote-for-controversial-usd50-billion-6-gigawatt-colossus-3-ai-data-center-in-arizona-despite-huge-public-opposition-residents-boo-approval-after-nearly-10-hour-hearing-which-saw-concerns-raised-over-water-power-and-wildlife)

## Also in tech

- **OpenAI's old flagships went dark today** — gpt-5, gpt-5-mini, gpt-5-nano, gpt-5-pro, o3, and o3-pro shut down Dec 11; replacements: gpt-6.2-sol, gpt-6.1-terra, gpt-6-luna. | [OpenAI docs](https://developers.openai.com/api/docs/deprecations)
- **Nvidia opened Nemotron's training data** — 72 public datasets on Hugging Face for seven Nemotron 3 and 3.5 models. | [HF](https://huggingface.co/blog/nvidia/open-data-behind-nemotron-models)
- **Pretraining contaminants survive safety training** — Anthropic's Dec 9 post finds misaligned behaviors (backdoors, false beliefs, scheming) learned in pretraining that post-training doesn't reliably remove. | [Alignment](https://alignment.anthropic.com/2026/pretraining-misalignment/)

## Business roundup

- **TIME named Dario Amodei its 2026 Person of the Year** — "the author of this dizzying moment," after a $1.5T IPO and a polarizing 40-interview profile. | [TIME](https://time.com/article/2026/12/10/person-of-the-year-2026-dario-amodei)
- **Epoch AI's no-slowdown scenario** — at ~24% monthly growth (Anthropic hit $81B annualized in October), Anthropic plus OpenAI reach $500B–$1T combined by end-2027. | [Epoch AI](https://epochai.substack.com/p/what-happens-if-ai-revenue-growth)
- **Black Forest Labs bought mimic robotics** — nine figures, Europe's largest robotics deal; 60 ETH-trained staff join a full-stack robotics division, FLUX-mimic robots already tested at Audi. | [BFL](https://bfl.ai/blog/black-forest-labs-acquires-mimic-robotics)
- **The TRACE Act targets foreign-model downloads** — Hugging Face and GitHub would register users of powerful foreign-adversary models; Commerce sets thresholds, fines to $50K. | [Gottheimer release](https://gottheimer.house.gov/posts/release-gottheimer-moolenaar-introduce-bipartisan-legislation-to-stop-cybercriminals-from-using-open-source-ai-hacking-tools)
- **Nscale pauses its 8GW West Virginia campus** — the Anthropic-linked build stalled on financing challenges as Nvidia's austerity bites. | [TechCrunch](https://techcrunch.com/2026/12/10/nscales-anthropic-data-center-on-hold-as-nvidias-austerity-bites/)
- **AI attacks hit 17+ states' unemployment systems** — six-day AI-driven wave filed claims under deceased people's names; at least seven states took portals offline. | [AP](https://apnews.com/article/unemployment-systems-offline-cyberattacks-dcaa6e2515043c3442e8b0be5e305b6e)

## Also noted

- **GPT-6.3 Astra's system card is live** with capability and safety evals. | [System card](https://deploymentsafety.openai.com/gpt-6-3-astra)
