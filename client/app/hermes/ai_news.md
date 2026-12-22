# AI News — Monday, December 21, 2026

A short briefing of the day's main stories.

## OpenAI launches GPT-6.2 Cyber, its strongest model for exploit work

OpenAI released GPT-6.2 Cyber today — its strongest cybersecurity model yet for finding exploits, patching the bugs behind them, and red-teaming its own patches. Without source-code access it hunts vulnerabilities in compiled software and firmware, and in one test built its own emulator mid-investigation to run firmware and verify a patch. The benchmarks back the pitch: on ExploitBench Plus (turning a known Chrome vulnerability into arbitrary code execution) it scored 82.7%, versus Google's Gemini Titanium at 63.5% and Anthropic's Claude Mythos 5.2 at 36.5%, using under a fifth of Titanium's output tokens. Production mitigations barely dull it — exploit success falls ~2.9 points (78.3% to 75.4%) with ASLR and stack canaries on, versus a 13.7-point drop for its November predecessor — and internally it chained six flaws in a proprietary appliance for unauthenticated remote root and found a firewall authentication bypass in two hours where GPT-6 Cyber had stalled overnight. Access is gated through Daybreak Red (plus Amazon Bedrock) after tightened account controls, and a planned "Daybreak for Cryptography" pilot nods to the same crypto concern Anthropic raised this week.

- [SiliconANGLE](https://siliconangle.com/2026/12/21/openai-launches-gpt-6-2-cyber-to-find-exploits-and-patch-the-bugs-behind-them)
- [OpenAI](https://openai.com/index/introducing-gpt-6-2-cyber/)

## Anthropic ships Claude Opus 5.6 and Sonnet 5.6 — with the safeguards baked in

Anthropic released Claude Opus 5.6 and Sonnet 5.6 today at unchanged per-token prices (Opus $4/$20 per million in/out, Sonnet $2/$10), three months after the 5.5 generation and days after announcing the pretraining block that drew a "kneecapping" backlash. Opus 5.6 claims 57.6% on FrontierCode 2.0 (versus 44.1% for GPT-6.3 Astra), 73.0% on Terminal-Bench 4.1, 63% on AutomationBench 1.5 versus its predecessor's 27%, and large vision/spatial gains, plus beta "Claude 3D Builds" for editable, CAD-exportable 3D models with load simulations. The safeguard net is the story: the system card says Opus 5.6 crosses the CB-2 threshold (without safeguards it could substitute for a team's scarce expertise to devise novel chemical or biological weapons), and the release embeds the classifier that reroutes LLM-pretraining work — data, tokenizers, architectures, optimizers, scaling; an estimated <0.1% of sessions — back to Opus 5.5. New cryptanalysis classifiers now block most cryptography, number-theory and quantum-algorithm research on both models. Enterprise gets the models off by default until Jan. 5 unless an owner opts in, and Claude's constitution gained a section on autonomous multi-agent work.

- [Anthropic](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)
- [CNBC](https://www.cnbc.com/2026/12/21/anthropic-claude-opus-sonnet-5-6-models.html)

## GPT-Ada, via Voyager: OpenAI's frontier model that designs chips and steers robots

OpenAI also introduced GPT-Ada today, a frontier model for complex real-world engineering — chip design, robot steering, scientific discovery — shipping to a limited set of companies and researchers through the new Voyager program, with "many" of those technologies eventually reaching public services. In OpenAI's evaluation, GPT-Ada designed a set of RISC-V CPU cores whose simulations ran five times faster on average than a reference core — more than double the uplift its flagship commercial model, GPT-6.3 Astra, achieved on the same task. A single-prompt build produced a JavaScript engine of 375,000 lines that passed nearly all of OpenAI's quality checks, and other internal projects cut an open-source LLM's hardware usage by 72% and raised Codex throughput. Physicists have also used it to find a new way of studying the universe's expansion, and it outperforms prior models on a benchmark for controlling lab robots.

- [SiliconANGLE](https://siliconangle.com/2026/12/21/openais-latest-gpt-ada-model-makes-chip-design-physics-advances/)

## YC wrote 4M lines with Claude Code — now it's building for agents

Y Combinator partner Jared Friedman walked through YC's AI-native reinvention on Latent Space's Forward Deployed podcast: the codebase sat under a million lines from Hacker News in 2007 through 2025, then blew past four million in nine months after the team spent the 2025 Christmas break building with Claude Code. Founder tools followed — a startup-only sales CRM, an automated legal and finance back office for each ~250-company batch, and a GLM-powered AI Office Hours Simulator — which Friedman says makes YC the most-automated back office of any venture firm. The batch data has shifted too: companies now routinely hit $2 million ARR during the batch (which he says nobody managed pre-AI), some reach $10M ARR with four people, and early teams hire two salespeople per engineer — the old ratio inverted. His forward look is agent-shaped: build for agents instead of humans (agent inboxes from AgentMail, phone numbers from AgentPhone, Supabase winning because agents picked it), a post-training renaissance on open models like GLM and DeepSeek, and compute so tight YC's Together AI GPU cluster was booked out immediately.

- [Latent Space](https://latent.space/p/yc-ai/)

## Also in tech

- **Anthropic and OpenAI found cracks in real-world cryptography** — while testing unreleased models, researchers at the two labs uncovered weaknesses in cryptographic algorithms that protect data on the internet; Anthropic reported the findings to the US government months ago. | [Anthropic](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)
- **Sysbox container-escape flaws handed researchers root in Daytona's AI agent cloud** — CodeAnt AI research exposed the blast radius of shared-sandbox agent hosting. | [SiliconANGLE](https://siliconangle.com/2026/12/21/sysbox-vulnerabilities-gave-codeant-ai-researchers-root-access-to-daytonas-ai-agent-cloud/)
- **Self-hosted Claude Code gains an Agent Proxy** — Anthropic shipped a proxy letting on-prem Claude Code reach internal services without holding credentials. | [Anthropic](https://claude.com/changelog/proxy-for-self-hosted-claude-code)

## Business roundup

- **Chip export controls reach the House** — after the Senate's unanimous passage, the House votes Monday on the AI Overwatch/Chip Security/Match package amid the Nvidia diversion scandal. | [AP via WDBO](https://www.wdbo.com/news/business/congress-rushes/CMQKKBOUDA2GRDY3FDPW526X6Y/)
- **The Hill is already writing the bigger AI bill** — the new Congress is expected to target export controls and BIS resourcing first, then broader AI governance. | [Inside AI Policy](https://insideaipolicy.com/share/20873)
- **Dalpha raised $35M** for AI that predicts human behavior. | [SiliconANGLE](https://siliconangle.com/2026/12/21/dalpha-raises-35m-to-build-ai-that-can-predict-human-behavior/)
- **Desert Ant Labs raised $22.5M** to run small AI models on phones and laptops. | [SiliconANGLE](https://siliconangle.com/2026/12/21/desert-ant-labs-raises-22-5m-to-run-small-ai-models-on-phones-and-laptops/)
- **Freight-tech veterans raised $20M** to cut the middleman out of logistics. | [SiliconANGLE](https://siliconangle.com/2026/12/21/freight-veterans-raise-20m-to-use-ai-to-cut-out-the-middleman/)
- **Amazon partnered with agent provider Instinct** to simplify agentic online shopping. | [SiliconANGLE](https://siliconangle.com/2026/12/21/amazon-and-ai-agent-provider-instinct-partner-to-simplify-online-shopping/)
- **OpenAI's lenders want shorter repayment windows and stricter terms** for its infrastructure debt. | [PYMNTS](https://pymnts.com/news/artificial-intelligence/2026/openai-lenders-concerned-about-startups-creditworthiness/)

## Also noted

- Neel Nanda, who ran Google's interpretability team for three years, resigned today, saying the field is not on track to solve AI safety or interpretability in time. | [ThreadReader](https://threadreaderapp.com/thread/2134011578966216936.html)
- Anthropic is doubling usage limits on eligible paid Claude plans through Jan. 3. | [Forest Watch Impress](https://forest.watch.impress.co.jp/docs/news/2166715.html)
