# LLMEstimator — 主流大模型 API 真实月费与 AI 订阅额度对比

[English](./README.md) | 简体中文

[![在线工具](https://img.shields.io/badge/在线访问-www.llmestimator.com-2563eb?style=flat-square)](https://www.llmestimator.com/)
[![收录模型](https://img.shields.io/badge/收录模型-460-10b981?style=flat-square)](https://www.llmestimator.com/?tab=all)
[![开放API](https://img.shields.io/badge/开放接口-免鉴权_JSON-0ea5e9?style=flat-square)](https://www.llmestimator.com/api/models)
[![自动同步](https://img.shields.io/badge/数据更新-每_12_小时-f59e0b?style=flat-square)](https://www.llmestimator.com/?tab=api)

> **到底买 ¥140/月 的 AI 订阅划算，还是直接按量调 API 更省钱？**  
> **LLMEstimator** 每 12 小时自动同步 **460+ 个大模型 API 官方单价、实时汇率、Artificial Analysis 与 Agent 榜单**，同时汇总 **新模型官方实测对比** 与 **19 家主流 AI 订阅套餐真实额度**，支持按场景算月费与一键分享对比链接。

### 快速直达官网

- **综合智力榜 & API 性价比总览**：https://www.llmestimator.com/
- **新模型实测效果与横向对比**：https://www.llmestimator.com/?tab=releases
- **19 家 AI 订阅价格与真实额度横评**：https://www.llmestimator.com/?tab=subscriptions
- **按日常用量 / 每月预算计算 API 真实月费（支持复制分享链接）**：https://www.llmestimator.com/?tab=api
- **全部 460+ 模型库与同屏 PK 对比**：https://www.llmestimator.com/?tab=all

---

## 开放免鉴权 JSON 数据接口（CDN 缓存 · 免费调用）

如果你在做个人工具、桌面小组件或选型脚本，可直接免鉴权读取以下实时只读 JSON 接口（边缘缓存 30 分钟，支持浏览器 CORS）：

| 接口地址 | 说明 |
| :--- | :--- |
| [`GET https://www.llmestimator.com/api/models`](https://www.llmestimator.com/api/models) | 460+ 模型最新 API 单价 / Cache 价格与实时美元汇率 |
| [`GET https://www.llmestimator.com/api/benchmarks`](https://www.llmestimator.com/api/benchmarks) | 实时抓取的 AA 智力榜、Agent Arena 及各模型速度/任务成本指标 |
| [`GET https://www.llmestimator.com/api/changelog`](https://www.llmestimator.com/api/changelog) | 近 14 天自动监测到的新模型上新、API 调价与榜单名次异动 |
| [`GET https://www.llmestimator.com/api/subscriptions`](https://www.llmestimator.com/api/subscriptions) | 19 家 AI 平台官方包月订阅档位与结构化额度明细 |

```bash
# 获取全部模型实时单价与汇率
curl -s https://www.llmestimator.com/api/models | jq '.meta, .models[0]'

# 获取实时 AA 综合智力榜与各模型速度/单任务开销
curl -s https://www.llmestimator.com/api/benchmarks | jq '.aaIntelligence[:3]'
```

```js
const res = await fetch("https://www.llmestimator.com/api/models");
const { meta, models } = await res.json();
console.log(`汇率: ${meta.usdToCny}, 最新模型: ${models[0].name}`);
```

---

## 核心亮点

1. **各家最新模型永远排在最前**：定时任务自动按发布时间与系列去重筛选，上新自动置顶，淘汰陈旧老代型号。
2. **新模型「官方报告 × 第三方实时实测」同屏对比**：明确区分 `artificialanalysis.ai` / `Agent Arena` 独立实测分数与厂商官方发布的基准报告成绩，不混为一谈。
3. **算好直接一键分享**：场景参数、每月预算与 4 模型 PK 结果全部写入 URL，复制链接发给同事打开即还原完整测算。

---

## 主流大模型 API 实时单价速览

> 查看完整 460+ 模型、上下文缓存折扣与「每百万汉字成本」交互测算：👉 **[www.llmestimator.com/?tab=api](https://www.llmestimator.com/?tab=api)**

<!-- TABLE:API:START -->
_数据自动同步自 [LLMEstimator](https://www.llmestimator.com/)（更新于 2026-12-30 · 共收录 326 个模型 · 1 USD ≈ 6.6822 CNY）_

| 厂商 | 模型 | 上下文 | 输入 / 1M | 输出 / 1M | 缓存命中 / 1M |
| :--- | :--- | ---: | ---: | ---: | ---: |
| OpenAI | **GPT-6.3 Astra** | 1.1M | $8 | $40 | $0.4 |
| Anthropic | **Claude Fable 5.2** | 1M | $8 | $40 | $0.2 |
| Anthropic | **Claude Opus 5.6** | 1M | $4 | $20 | $0.2 |
| Google | **Gemini 4 Carbon** | 1.0M | $4 | $20 | $0.2 |
| Qwen | **Qwen3.8 Max Prime** | 1M | $4 | $12 | $0.5 |
| Google | **Gemini 4 Neon** | 1.0M | $3 | $15 | $0.15 |
| Moonshot | **Kimi K3** | 1.0M | $3 | $15 | $0.3 |
| Anthropic | **Claude Sonnet 5.6** | 1M | $2 | $10 | $0.1 |
| OpenAI | **GPT-6.2 Sol** | 1.1M | $2 | $10 | $0.1 |
| Moonshot | **Kimi K3.1 Pro** | 1.0M | $2 | $10 | $0.2 |
| xAI | **Grok 4.7** | 500K | $2 | $6 | $0.5 |
| Zhipu | **GLM 5.3 Prime** | 1M | $1.68 | $5.28 | $0.34 |
| Google | **Gemini Helium** | 1.0M | $1.5 | $7.5 | $0.075 |
| Qwen | **Qwen4 Max** | 1M | $1.5 | $4.5 | $0.075 |
| Zhipu | **GLM 5.4** | 1.0M | $1.4 | $4.4 | $0.26 |
| DeepSeek | **DeepSeek V4 Pro 0813** | 1.0M | $1.32 | $3.96 | $0.044 |
| OpenAI | **GPT-6.1 Terra** | 1.1M | $1 | $5 | $0.05 |
| Google | **Gemini 3.8 Flash** | 1.0M | $0.75 | $3.75 | $0.075 |
| Moonshot | **Kimi K3.2 Flash** | 1.0M | $0.3 | $1.2 | $0.006 |
| DeepSeek | **DeepSeek V4.1 Flash 1214** | 1.0M | $0.3 | $1.2 | $0.006 |
| Zhipu | **GLM 5.3 FlashX** | 1.0M | $0.29 | $1 | $0.081 |
| Anthropic | **Claude Haiku 5.5** | 1M | $0.1 | $0.5 | $0.01 |
| OpenAI | **GPT-6 Luna** | 1.1M | $0.1 | $0.5 | $0.01 |
| Qwen | **Qwen4 35B A3B** | 1.0M | $0.06 | $0.36 | $0.003 |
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
| **OpenCode Go** | 编程 | Go $10 · Teams $20 · Go Plus $40 | 各模型独立月度美元上限（Go $15~$200，Teams +$5，Go Plus 2~4x），5h 20% / 周 50% |
| **Cursor** | 编程 | Free $0 · Plus $8 · Premium $30 · Super $100 · Ultra $200 | 原生/Grok 共享池 + Premium 起解锁第三方模型按 API 额度扣减 |
| **Amazon Kiro** | 编程 | Free $0 · Pro $20 · Pro+ $40 · Pro Max $100 · Power $200 | 行内补全无限免费；每月 50 / 1,000 / 2,000 / 5,000 / 10,000 Credits |
| **GitHub Copilot** | 编程 | Pro $10 · Pro+ $39 · Max $100 | 行内代码补全无限；每月 1,500 / 7,000 / 20,000 AI Credits |
| **JetBrains AI** | 编程 | Free $0 · Pro $10 · Ultimate $30 | Mellum 补全无限 + 支持接 Ollama/BYOK；每 30 天 3 / 10 / 35 Credits（1 Credit=$1） |
| **Windsurf** | 编程 | Free $0 · Pro $20 · Max $200 | Tab 补全无限；Cascade Agent 按日+周两级动态配额刷新 |
| **Trae** | 编程 | Free $0 · Pro $20 · Pro+ $60 · Ultra $200 | $20 / $60 / $200 等值模型额度 + 无限补全 + 10~20 并发云任务 |
| **阿里云百炼** | 编程 | Coding Plan Pro ¥200 | 明确调用次数上限：5h 6,000 次 · 周 45,000 次 · 月 90,000 次 |
| **Kimi 会员** | 编程 | Go ¥49 · Plus ¥99 · Pro ¥199 · Max ¥699 · Ultra ¥1,399 | Plus 起含 Kimi Code 并取消周限（月度统一池 + 5h 防刷） |
| **智谱 GLM Coding** | 编程 | Lite ¥118 · Pro ¥538 · Max ¥1078 | 明确 5h/7 天积分池（Pro 为 12K/5h、60K/周），闲时积分消耗享 5 折 |
| **MiniMax** | 编程 | M Plan Go ¥49 · M Plan Max ¥119 | 5h / 7 天周期重置，配合 DeepSeek-Flash 混合调度省额度 |

---

## 反馈与纠错

如果发现某家平台悄悄调价或出了新套餐，欢迎提 [Issue](../../issues) 附上官方链接。  
如果这个价格表和在线计算器帮到了你，欢迎点个 **Star** ⭐ 支持！