# LLMEstimator — 主流大模型 API 真实月费与 AI 订阅额度对比

[English](./README.md) | 简体中文

[![在线工具](https://img.shields.io/badge/在线访问-www.llmestimator.com-2563eb?style=flat-square)](https://www.llmestimator.com/)
[![收录模型](https://img.shields.io/badge/收录模型-450%2B-10b981?style=flat-square)](https://www.llmestimator.com/?tab=all)
[![订阅平台](https://img.shields.io/badge/AI_订阅对比-19_家平台-0f172a?style=flat-square)](https://www.llmestimator.com/?tab=subscriptions)
[![自动同步](https://img.shields.io/badge/数据更新-每_12_小时-f59e0b?style=flat-square)](https://www.llmestimator.com/?tab=api)

> **到底买 ¥140/月 的 AI 订阅划算，还是直接按量调 API 更省钱？**  
> **LLMEstimator** 每 12 小时自动同步 **450+ 个大模型 API 官方单价与实时汇率**，同时整理核对 **19 家主流 AI 对话与编程订阅的真实额度规则**，支持按日常使用场景直接估算每月账单（支持上下文缓存折扣与人民币/美元切换）。

### 快速直达官网

- **综合智力榜 & API 性价比总览**：https://www.llmestimator.com/
- **19 家 AI 订阅价格与真实额度横评**（ChatGPT、Claude、Cursor、Windsurf、Kiro、Ollama Cloud、Command Code、OpenCode Go、Trae、Kimi、智谱 GLM 等）：https://www.llmestimator.com/?tab=subscriptions
- **按日常用量 / 每月预算计算 API 真实月费**：https://www.llmestimator.com/?tab=api
- **全部 450+ 模型库与同屏 PK 对比**：https://www.llmestimator.com/?tab=all

---

## 核心亮点

1. **说人话的月费估算**：不用自己算百万 Token，直接选「个人日常问答」「写代码（带缓存）」「读长文档」「小团队客服」或输入每月预算（如 `¥50/月`），立刻算出每月大概花多少钱、每天能问多少次。
2. **拆解三大订阅额度套路**：把“明码标额度/积分制”、“5 小时 + 周滚动算力池”和“纯免费 + API 按量兜底”摆在一起对比，并关联同厂 API 单价区间。
3. **12 小时自动同步**：API 单价自动同步自 OpenRouter 与 LiteLLM，附带美元/人民币实时汇率及官网定价页变更巡检。

---

## 主流大模型 API 实时单价速览

> 查看完整 450+ 模型、上下文缓存折扣与「每百万汉字成本」交互测算：👉 **[www.llmestimator.com/?tab=api](https://www.llmestimator.com/?tab=api)**

<!-- TABLE:API:START -->
_数据自动同步自 [LLMEstimator](https://www.llmestimator.com/)（更新于 2026-12-14 · 共收录 460 个模型 · 1 USD ≈ 6.688 CNY）_

| 厂商 | 模型 | 上下文 | 输入 / 1M | 输出 / 1M | 缓存命中 / 1M |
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

## 19 家主流 AI 订阅与编程套餐额度一览

> 在网页端支持点击每一家的**档位切换胶囊**直接查看明细，并与同厂 API 单价联动对比：👉 **[www.llmestimator.com/?tab=subscriptions](https://www.llmestimator.com/?tab=subscriptions)**

| 平台 | 类型 | 官方月费档位 | 核心额度与限流机制 |
| :--- | :--- | :--- | :--- |
| **ChatGPT (OpenAI)** | 通用 | Plus $20 · Pro $100 · Pro $200 | 轻聊无限；高阶推理与 Codex 共用 5h+周池；Pro $200 取消 5h 限制 |
| **Claude (Anthropic)** | 通用 | Pro $20 · Max 5x $100 · Ultra $200 | 5h 滚动 + 周上限（与 Claude Code 共用）；Max/Ultra 另赠 $100/$200 API |
| **Google AI** | 通用 | Plus $4.99 · Pro $19.99 · Ultra $99.99 | 2x / 4x / 5~20x 算力 + 1M 上下文 + Google One 云盘 |
| **xAI Grok** | 通用 | Plus $8 · Premium $30 · Super $100 · Ultra $200 | 周共享算力池（1x / 4x / 15x / 50x），后台可见剩余百分比 |
| **Perplexity** | 通用 | Pro $20 · Max $200 | 无限 Pro 联网搜索并可切多模型；Max 含 10,000 Computer 额度/月 |
| **DeepSeek** | 通用 | 官方个人免费版 ¥0 | 网页与 App 永久免费（高峰防刷限流）；官方 API 闲时/节假日 5 折 |
| **Ollama Cloud** | 编程 | Free $0 · Pro $20 · Max $100 · Team $500 | 本地永久免费；Pro/Max 直接给足 **3 倍云端 Token 额度（$60/$300）** 且无 5h/周限流 |
| **Command Code** | 编程 | Go $1 · GOAT $10 · Pro $20 · Max $100 / $200 | 月度额度池最高 $10 / $100 / $110（~9K–100K 请求），含 5h/周防爆发窗口 |
| **OpenCode Go** | 编程 | Go $10 · Go Plus $40 | 各模型独立月度美元上限（Go 版单模型 $15~$200），5h 20% / 周 50% |
| **Cursor** | 编程 | Free $0 · Plus $8 · Premium $30 · Super $100 · Ultra $200 | 原生/Grok 共享池 + Premium 起解锁第三方模型按 API 额度扣减 |
| **Amazon Kiro** | 编程 | Free $0 · Pro $20 · Pro+ $40 · Pro Max $100 · Power $200 | 行内补全无限免费；每月 50 / 1,000 / 2,000 / 5,000 / 10,000 Credits |
| **GitHub Copilot** | 编程 | Pro $10 · Pro+ $39 · Max $100 | 行内代码补全无限；每月 1,500 / 7,000 / 20,000 AI Credits |
| **JetBrains AI** | 编程 | Free $0 · Pro $10 · Ultimate $30 | Mellum 补全无限 + 支持接 Ollama/BYOK；每 30 天 3 / 10 / 35 Credits（1 Credit=$1） |
| **Windsurf** | 编程 | Free $0 · Pro $20 · Max $200 | Tab 补全无限；Cascade Agent 按日+周两级动态配额刷新 |
| **Trae** | 编程 | Pro $20 · Pro+ $60 · Ultra $200 | $20 / $60 / $200 等值模型额度 + 无限补全 + 10~20 并发云任务 |
| **阿里云百炼** | 编程 | Coding Plan Pro ¥200 | 明确调用次数上限：5h 6,000 次 · 周 45,000 次 · 月 90,000 次 |
| **Kimi 会员** | 编程 | Go ¥49 · Plus ¥99 · Pro ¥199 · Max ¥699 | Plus 起含 Kimi Code 并取消周限（月度统一池 + 5h 防刷） |
| **智谱 GLM Coding** | 编程 | Lite ¥118 · Pro ¥538 · Max ¥1078 | 明确 5h/7 天积分池（Pro 为 12K/5h、60K/周），闲时积分消耗享 5 折 |
| **MiniMax** | 编程 | M Plan Go ¥49 · M Plan Max ¥119 | 5h / 7 天周期重置，配合 DeepSeek-Flash 混合调度省额度 |

---

## 反馈与纠错

如果发现某家平台悄悄调价或出了新套餐，欢迎提 [Issue](../../issues) 附上官方链接。  
如果这个价格表和在线计算器帮到了你，欢迎点个 **Star** ⭐ 支持！
