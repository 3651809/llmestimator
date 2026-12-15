#!/usr/bin/env node

/**
 * Fetches public live pricing from https://www.llmestimator.com/api/models
 * and refreshes the Markdown comparison tables in README.md and README_CN.md.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const API_URL = "https://www.llmestimator.com/api/models";

function formatCtx(tokens) {
  if (!tokens) return "-";
  if (tokens >= 1_000_000) return `${(tokens / 1_000_000).toFixed(tokens % 1_000_000 === 0 ? 0 : 1)}M`;
  return `${Math.round(tokens / 1000)}K`;
}

function formatPrice(usd) {
  if (usd === null || usd === undefined) return "-";
  if (usd === 0) return "$0";
  if (usd < 0.1) return `$${Number(usd.toFixed(3))}`;
  return `$${Number(usd.toFixed(2))}`;
}

function replaceSection(content, marker, body) {
  const startTag = `<!-- ${marker}:START -->`;
  const endTag = `<!-- ${marker}:END -->`;
  const sIdx = content.indexOf(startTag);
  const eIdx = content.indexOf(endTag);
  if (sIdx === -1 || eIdx === -1 || eIdx < sIdx) return content;
  return (
    content.slice(0, sIdx + startTag.length) +
    "\n" +
    body.trim() +
    "\n" +
    content.slice(eIdx)
  );
}

async function main() {
  const localFile = process.argv[2];
  let data;
  if (localFile && fs.existsSync(localFile)) {
    data = JSON.parse(fs.readFileSync(localFile, "utf8"));
  } else {
    const res = await fetch(API_URL, {
      headers: { "User-Agent": "llmestimator-github-sync/1.0", Accept: "application/json" },
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} from ${API_URL}`);
    }
    data = await res.json();
  }
  const mainstream = (data.models || [])
    .filter((m) => m.mainstream && !m.isFree)
    .sort((a, b) => b.inputPer1M - a.inputPer1M);

  const updatedDate = (data.meta?.updatedAt || new Date().toISOString()).slice(0, 10);
  const totalCount = data.meta?.totalCount || data.models?.length || 0;
  const fx = data.meta?.usdToCny || 7.0;

  const enHeader = `_Live synced from [LLMEstimator](https://www.llmestimator.com/) (${updatedDate} · ${totalCount} models tracked · 1 USD ≈ ${fx} CNY)_\n\n| Provider | Model | Context | Input / 1M | Output / 1M | Cache Read / 1M |\n| :--- | :--- | ---: | ---: | ---: | ---: |`;
  const enRows = mainstream.map(
    (m) =>
      `| ${m.provider} | **${m.name}** | ${formatCtx(m.contextLength)} | ${formatPrice(m.inputPer1M)} | ${formatPrice(m.outputPer1M)} | ${m.cacheReadPer1M !== null ? formatPrice(m.cacheReadPer1M) : "-"} |`
  );
  const enTable = [enHeader, ...enRows].join("\n");

  const zhHeader = `_数据自动同步自 [LLMEstimator](https://www.llmestimator.com/)（更新于 ${updatedDate} · 共收录 ${totalCount} 个模型 · 1 USD ≈ ${fx} CNY）_\n\n| 厂商 | 模型 | 上下文 | 输入 / 1M | 输出 / 1M | 缓存命中 / 1M |\n| :--- | :--- | ---: | ---: | ---: | ---: |`;
  const zhRows = mainstream.map(
    (m) =>
      `| ${m.provider} | **${m.name}** | ${formatCtx(m.contextLength)} | ${formatPrice(m.inputPer1M)} | ${formatPrice(m.outputPer1M)} | ${m.cacheReadPer1M !== null ? formatPrice(m.cacheReadPer1M) : "-"} |`
  );
  const zhTable = [zhHeader, ...zhRows].join("\n");

  const readmeEnPath = path.join(ROOT, "README.md");
  const readmeZhPath = path.join(ROOT, "README_CN.md");

  if (fs.existsSync(readmeEnPath)) {
    const nextEn = replaceSection(fs.readFileSync(readmeEnPath, "utf8"), "TABLE:API", enTable);
    fs.writeFileSync(readmeEnPath, nextEn, "utf8");
  }
  if (fs.existsSync(readmeZhPath)) {
    const nextZh = replaceSection(fs.readFileSync(readmeZhPath, "utf8"), "TABLE:API", zhTable);
    fs.writeFileSync(readmeZhPath, nextZh, "utf8");
  }

  console.log(`Updated README tables with ${mainstream.length} mainstream models (${updatedDate}).`);
}

main().catch((err) => {
  console.error("Sync failed:", err.message);
  process.exit(1);
});
