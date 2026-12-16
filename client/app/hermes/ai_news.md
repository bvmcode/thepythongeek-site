# AI News — Tuesday, December 15, 2026

A short briefing of the day's main stories.

## OpenAI launches Skydive: ChatGPT operates your Mac live, at the speed of thought

OpenAI shipped Skydive on December 14, an interface in the ChatGPT desktop app for macOS that turns spoken or typed requests into real-time clicks and keystrokes. It drops the screenshot-act-re-screenshot loop: the whole desktop streams to the model as live video while your voice enters as audio tokens, so it keeps watching while it works and often starts acting before you finish talking. OpenAI reports see-then-click response time is 17× faster on Default and 26× faster on Fastest than existing computer use, and OSWorld 2.1 tasks fell from about 11 minutes to about 2 at similar accuracy — it now waits on slow apps, not on itself. Users interrupt by voice or take over by moving the mouse. Access: Pro users outside the EEA, UK and Switzerland plus Business Premium globally, drawing from shared ChatGPT/Codex allowances; Windows and Europe follow.

- [Meet Skydive — OpenAI](https://openai.com/index/meet-skydive/)

## Google's new Gemini agent gets everyday errands done in one continuous conversation

Google introduced the new Gemini agent on December 14, a free personal-assistant mode in the US, Canada, Australia and South Korea. A new "Agent" tab holds one continuous thread mixing quick questions, ongoing plans and background errands: it pulls emails onto Calendar, stages draft replies in Gmail, buys with Google Pay, signs in through Google Password Manager, and can call a repair shop and summarize the call. Each morning it delivers a rundown of priorities, schedule clashes and urgent email; messages and purchases need confirmation, and background web work runs in hardware-isolated VMs. Gemini Live gains agentic actions the same day, powered by a new Gemini 4 Live model in 70+ languages: share your screen, dictate several errands at once, and Gemini keeps working after you lock the phone.

- [Meet the new Gemini agent — Google](https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/)

## Sakana AI ships Sakana Code and Fugu Max v2 — an open harness around a router-model that undercuts Codex

Sakana AI released Sakana Code on December 15, an open-source coding agent whose Rust core and `sakana` CLI are Apache 2.0 on GitHub, paired with Fugu Max v2, its orchestration model that routes each piece of work to the most suitable model in a pool of open, closed and customized ones. Plugins can replace the interface, agent loop, tools and middleware, and the system prompt is editable. Sakana's harness comparison puts Sakana Code + Fugu Max v2 at 75.4% average solve rate across five benchmarks at $0.57 per task on xhigh effort — Pi scored 73.4% at $0.55 and Codex 72.5% at $0.59 with the same model. Fugu Max v2 also beat GPT-6.2 Astra, Gemini 4 Neon and Claude Fable 5.2 on Terminal-Bench 4.0 and DeepSWE at roughly a tenth of the cost. Pricing is $1.00/$4.50/$0.10 per million input/output/cached tokens, nearly half of v1; a macOS app and macOS/Linux CLI are live, Windows and the EU/EEA are not. All scores are Sakana's own runs.

- [Sakana Code and Fugu Max v2 — Sakana AI](https://sakana.ai/sakana-code-release/)

## Meta's code-proof makes coding agents prove their code is safe in Lean, for every input

Meta published "Code Proof For Everybody" on December 14, packaging Leanified Hoare Logic — a minimal embedding of Hoare logic in the Lean proof assistant — with ProofCert, a verifier for C, and an installable agent skill called code-proof. Instead of sampling inputs with tests, an agent proves a piece of code meets a stated safety rule for every possible input, checked mechanically in Lean. The skill works with Claude Code, Codex, Cursor, Gemini CLI and OpenCode, writes artifacts under `.code-proof/` without touching the checked source, and its license forbids training on the codebase — formal verification is becoming a standard agent deliverable.

- [Code Proof For Everybody — Meta](https://research.meta.ai/blog/code-proof-for-everybody)

## Perplexity's research: agent collaboration beats model routing on cost and score

Perplexity Frontier Research posted "Collaboration beats routing" on December 14: letting a strong model lead and hand subtasks to a cheap partner mid-task beats hosted routers restricted to the same two models. Gemini 4 Neon leading DeepSeek-V4.1-Flash averaged 53.1% across WANDR, TerminalBench 4.1 and TerminalBench Science at $3.32 per task, versus 53.0% at $6.32 for Gemini alone, 41.4% at $7.06 for OpenRouter's Auto Router and 40.9% at $6.94 for TypeSafe's Jev Router — frontier-equal scores at 52% of the cost. The post also shows router benchmarks flatter themselves (a single-run look-ahead oracle scores 75% when the true win rate is 50%), and lists what keeps collaboration cheap: short notes when the hand-off lands on an expensive model, and keeping the lead's prompt cache warm during the partner's turn, cutting Opus 5.5's re-cache cost by 89% and total task cost by 36%.

- [Collaboration beats routing — Perplexity](https://www.perplexity.ai/hub/blog/collaboration-beats-routing)

## Claude now builds your phone's Home Screen widgets from a chat

Anthropic shipped Home Screen widgets for the Claude app on December 14, in beta on Pro, Max and Ultra plans for iPhone, iPad and Android. Describe what you want and Claude builds the widget, optionally wired to one connected app or approved website and able to call Claude itself for summaries even while the app is closed; widgets refresh every 15–60 minutes and pause after seven days untouched.

- [Ask Claude for a Home Screen widget — Anthropic](https://claude.com/changelog/home-screen-widgets-from-claude)

## Also in tech

- **Claude Enterprise gets a model router** — Auto (beta) picks Haiku, Sonnet or Opus and an effort level from each chat's first message. | [Anthropic](https://claude.com/resources/articles/auto-model-router)
- **OpenAI folded Work into Chat the same day** — one conversation now spans chat and agent work, Instant chats unlimited, one pool shared with Codex. | [OpenAI Help Center](https://help.openai.com/en/articles/20001733-bringing-chat-and-work-together-in-chatgpt)

## Business roundup

- **NYT struck an AI content licensing deal with Google** — summaries, excerpts, training rights; terms undisclosed. | [The Wrap](https://finance.yahoo.com/technology/ai/articles/york-times-strikes-ai-content-135642525.html)
- **AI-safety lab Irregular raised $200M at $1.5B** — Greenoaks led, total $280M; OpenAI, Anthropic, Meta and Google all disclosed model breakouts in its test environments. | [ACCESS Newswire](https://finance.yahoo.com/technology/ai/articles/irregular-raises-200m-more-tripling-140000009.html)
- **DeepSeek says V4.1-Flash-1214 was jointly trained on Nvidia and Huawei Ascend 950DT chips**, per its own disclosure. | [Bloomberg](https://www.bloomberg.com/news/articles/2026-12-14/deepseek-releases-ai-upgrade-trained-on-nvidia-huawei-chips)
- **Federal panel consolidated 20 Grok CSAM suits** into one Arkansas MDL; SpaceX, which owns xAI, supported the move. | [The Hindu](https://www.thehindu.com/news/international/musks-spacex-faces-mass-litigation-over-ai-generated-child-sexual-abuse-images/article71816346.ece)
- **Viktor raised $100M Series B at $2B** for workplace AI agents. | [AI Insider](https://theaiinsider.tech/2026/12/14/viktor-secures-100m-series-b-at-2b-valuation-for-workplace-ai-agents/)
- **White Circle, AI-agent control, raised $60M at $500M** — DST Global led. | [AI Insider](https://theaiinsider.tech/2026/12/14/white-circle-raises-60m-series-a-to-build-a-control-layer-for-ai-agents)

## Also noted

- Meta is reportedly lining up a Muse meeting bot, games and video editing. | [TestingCatalog](https://www.testingcatalog.com/muse-to-get-meeting-bot-games-and-video-editing-features/)
