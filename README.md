# LLMEstimator — Live LLM API Pricing & AI Subscription Quota Tracker

English | [简体中文](./README_CN.md)

[![Live Website](https://img.shields.io/badge/Live_App-www.llmestimator.com-2563eb?style=flat-square)](https://www.llmestimator.com/)
[![Models Tracked](https://img.shields.io/badge/Models_Tracked-450%2B-10b981?style=flat-square)](https://www.llmestimator.com/?tab=all)
[![Subscriptions](https://img.shields.io/badge/AI_Subscriptions-19_Platforms-0f172a?style=flat-square)](https://www.llmestimator.com/?tab=subscriptions)
[![Auto Sync](https://img.shields.io/badge/Pricing_Sync-Every_12h-f59e0b?style=flat-square)](https://www.llmestimator.com/?tab=api)

> **Stop guessing whether a $20/mo AI subscription or Pay-As-You-Go API is cheaper.**  
> **LLMEstimator** tracks **450+ LLM API prices** (OpenAI, Anthropic Claude, Google Gemini, DeepSeek, Qwen, xAI Grok, Kimi, Zhipu GLM) alongside **19 official AI subscription & coding plan quotas** (ChatGPT, Claude, Cursor, Windsurf, Amazon Kiro, Ollama Cloud, Command Code, OpenCode Go, GitHub Copilot, JetBrains AI, Trae, etc.), updated automatically every 12 hours.

### Quick Links

- **Live Overview & Intelligence Benchmarks**: https://www.llmestimator.com/
- **19 Official AI Subscriptions & Quota Limits**: https://www.llmestimator.com/?tab=subscriptions
- **Interactive Monthly API Cost Calculator (Scenario & Budget Modes)**: https://www.llmestimator.com/?tab=api
- **Full 450+ Model Registry & Side-by-Side Comparison**: https://www.llmestimator.com/?tab=all

---

## Why Use LLMEstimator?

1. **Human-Readable Cost Estimation**: Instead of staring at `$2.00 / 1M tokens`, pick realistic workflows (daily Q&A, coding agent with prompt caching, long-document translation, support bot) or set a monthly budget (`$10 / ¥50`) to see exact monthly bills and daily request counts.
2. **Real Subscription Quotas Demystified**: Compares fixed-credit tools (Kiro, Copilot, OpenCode Go, Trae, Aliyun Bailian, GLM) side by side with 5-hour + weekly rolling compute pools (ChatGPT, Claude, Google AI, Grok).
3. **Always Up to Date**: API prices sync from OpenRouter & LiteLLM with live USD/CNY exchange rates, plus automated monitoring of official subscription pricing pages.

---

## Live Mainstream LLM API Rates

> Full 450+ models, prompt-caching savings, and Chinese/English word cost conversions are interactive at **[www.llmestimator.com/?tab=api](https://www.llmestimator.com/?tab=api)**.

<!-- TABLE:API:START -->
_Live synced from [LLMEstimator](https://www.llmestimator.com/) (2026-12-14 · 460 models tracked · 1 USD ≈ 6.688 CNY)_

| Provider | Model | Context | Input / 1M | Output / 1M | Cache Read / 1M |
| :--- | :--- | ---: | ---: | ---: | ---: |
| OpenAI | **GPT-6.3 Astra** | 1.1M | $8 | $40 | $0.4 |
| Anthropic | **Claude Fable 5.2** | 1M | $8 | $40 | $0.2 |
| Google | **Gemini 4 Carbon** | 1.0M | $4 | $20 | $0.2 |
| Anthropic | **Claude Opus 5.5** | 1M | $4 | $20 | $0.2 |
| Google | **Gemini 4 Neon** | 1.0M | $3 | $15 | $0.15 |
| OpenAI | **GPT-6.2 Sol** | 1.1M | $2 | $10 | $0.1 |
| Anthropic | **Claude Sonnet 5.5** | 1M | $2 | $10 | $0.1 |
| xAI | **Grok 4.7** | 500K | $2 | $6 | $0.5 |
| Google | **Gemini 4 Hydrogen** | 1.0M | $1.5 | $7.5 | $0.075 |
| Qwen | **Qwen4 Max** | 1M | $1.43 | $4.28 | $0.071 |
| Zhipu | **GLM 5.4** | 1.0M | $1.4 | $4.4 | $0.26 |
| xAI | **Grok 4.3** | 1M | $1.25 | $2.5 | $0.2 |
| OpenAI | **GPT-6.1 Terra** | 1.1M | $1 | $5 | $0.05 |
| Google | **Gemini 3.8 Flash** | 1.0M | $0.82 | $4.13 | $0.083 |
| DeepSeek | **DeepSeek V4 Pro 0813** | 1.0M | $0.55 | $2 | $0.3 |
| DeepSeek | **DeepSeek V3.2** | 164K | $0.28 | $0.42 | $0.028 |
| Moonshot | **Kimi K3.1 Pro** | 1.0M | $0.21 | $8.1 | $0.18 |
| Moonshot | **Kimi K3** | 1.0M | $0.19 | $15.9 | $0.18 |
| Qwen | **Qwen3.8 Flash** | 1M | $0.15 | $0.47 | $0.016 |
| Anthropic | **Claude Haiku 5.5** | 1M | $0.1 | $0.5 | $0.01 |
| DeepSeek | **DeepSeek V4.1 Flash** | 1.0M | $0.05 | $0.48 | $0.018 |
| Zhipu | **GLM 5.3 Flash** | 1.0M | $0.042 | $0.18 | $0.041 |
<!-- TABLE:API:END -->

---

## AI Subscriptions & Coding Plan Quotas Snapshot (19 Platforms)

> Click any tier interactively and compare against native API pricing at **[www.llmestimator.com/?tab=subscriptions](https://www.llmestimator.com/?tab=subscriptions)**.

| Platform | Category | Official Tiers (Monthly) | Quota & Rate-Limit Mechanism |
| :--- | :--- | :--- | :--- |
| **ChatGPT (OpenAI)** | General | Plus $20 · Pro $100 · Pro $200 | Unlimited Instant chat; shared 5h + weekly pool for reasoning/Codex; Pro $200 removes 5h cap |
| **Claude (Anthropic)** | General | Pro $20 · Max 5x $100 · Ultra $200 | 5h rolling + weekly cap (shared with Claude Code); Max/Ultra include $100/$200 API credits |
| **Google AI** | General | Plus $4.99 · Pro $19.99 · Ultra $99.99 | 2x / 4x / 5–20x compute scaling + 1M context window + Google One storage |
| **xAI Grok** | General | Plus $8 · Premium $30 · Super $100 · Ultra $200 | Unified weekly shared compute pool (1x / 4x / 15x / 50x) with % dashboard meter |
| **Perplexity** | General | Pro $20 · Max $200 | Unlimited Pro web searches across GPT/Claude/Gemini; Max adds 10,000 Computer credits/mo |
| **DeepSeek** | General | Free $0 / ¥0 | 100% free consumer web & app with peak fair-use throttling; API has 50% off-peak discount |
| **Ollama Cloud** | Coding | Free $0 · Pro $20 · Max $100 · Team $500 | Local always free; Pro/Max include **3x cloud token credits** ($60/$300) with no 5h/wk cap |
| **Command Code** | Coding | Go $1 · GOAT $10 · Pro $20 · Max $100 / $200 | Up to $10 / $100 / $110 monthly credits (~9K–100K req) with rolling 5h/weekly burst limits |
| **OpenCode Go** | Coding | Go $10 · Go Plus $40 | Explicit per-model monthly USD caps ($15–$200 on Go, 2–4x on Go Plus); 5h 20% / wk 50% |
| **Cursor** | Coding | Free $0 · Plus $8 · Premium $30 · Super $100 · Ultra $200 | Native/Grok shared pool + 3rd-party frontier models billed via prepaid API credits on Premium+ |
| **Amazon Kiro** | Coding | Free $0 · Pro $20 · Pro+ $40 · Pro Max $100 · Power $200 | Unlimited inline completions; 50 / 1,000 / 2,000 / 5,000 / 10,000 monthly credits |
| **GitHub Copilot** | Coding | Pro $10 · Pro+ $39 · Max $100 | Unlimited inline completions; 1,500 / 7,000 / 20,000 monthly AI Credits |
| **JetBrains AI** | Coding | Free $0 · Pro $10 · Ultimate $30 | Unlimited Mellum completions + BYOK/Ollama; 3 / 10 / 35 AI Credits per 30 days (1 Credit = $1) |
| **Windsurf** | Coding | Free $0 · Pro $20 · Max $200 | Unlimited Tab autocomplete; daily & weekly auto-refreshing Cascade quotas |
| **Trae** | Coding | Pro $20 · Pro+ $60 · Ultra $200 | Transparent $20 / $60 / $200 monthly model allowance + unlimited autocomplete + 10–20 cloud tasks |
| **Aliyun Bailian** | Coding | Coding Plan Pro ¥200 | Explicit call caps: 6,000 calls/5h · 45,000/week · 90,000/month |
| **Kimi Membership** | Coding | Go ¥49 · Plus ¥99 · Pro ¥199 · Max ¥699 | Plus+ includes Kimi Code & removes weekly cap (monthly pool + 5h anti-abuse window) |
| **Zhipu GLM Coding** | Coding | Lite ¥118 · Pro ¥538 · Max ¥1078 | Explicit 5h/7d credit pools (Pro: 12K pts/5h, 60K pts/wk) with 50% off-peak burn |
| **MiniMax** | Coding | M Plan Go ¥49 · M Plan Max ¥119 | 5h / 7d rolling pools pairing MiniMax M4 with DeepSeek-Flash for low-cost coding |

---

## Contributing & Feedback

Spotted a price change or a new AI coding subscription?
- Open an [Issue](../../issues) with the official pricing link and we will verify & update both the live site and this table.
- Star this repo if it saved you time comparing LLM bills!
