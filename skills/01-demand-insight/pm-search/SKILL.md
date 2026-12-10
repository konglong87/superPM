---
name: pm-search
description: |
  Use when: 需要进行市场调研数据收集、竞品信息采集、行业舆情监控、合规政策检查
  Do NOT use when: 已有完整数据无需补充、仅需内部数据分析无需外部信息；要列出产品上线需要办理的备案与合规事项清单（用 pm-compliance）
allowed-tools:
  - Read
  - Write
  - AskUserQuestion
  - Agent
  - Bash
  - WebSearch
  - mcp__exa__web_search_exa
  - mcp__exa__web_fetch_exa
---

## Preamble (run first)

```bash
# 自动发现 AnySearch CLI 安装位置
# 支持 Claude Code / OpenCode / OpenClaw / Cursor / pip install / 手动克隆等多种安装方式
ANYSEARCH_CLI=""
for candidate in \
  "$HOME/.claude/skills/anysearch/scripts/anysearch_cli.py" \
  "$HOME/.opencode/skills/anysearch/scripts/anysearch_cli.py" \
  "$HOME/.openclaw/skills/anysearch/scripts/anysearch_cli.py" \
  "$HOME/.cursor/skills/anysearch/scripts/anysearch_cli.py" \
  "$HOME/skills/anysearch/scripts/anysearch_cli.py" \
  "$HOME/.anysearch/scripts/anysearch_cli.py" \
  "/usr/local/bin/anysearch_cli.py" \
  "$HOME/bin/anysearch_cli.py"; do
  if [ -f "$candidate" ]; then
    ANYSEARCH_CLI="$candidate"
    break
  fi
done

# pip install 方式
if [ -z "$ANYSEARCH_CLI" ]; then
  PIP_LOCATION=$(python3 -c "import importlib.util; spec=importlib.util.find_spec('anysearch'); print(spec.submodule_search_locations[0] if spec and spec.submodule_search_locations else '')" 2>/dev/null)
  if [ -n "$PIP_LOCATION" ] && [ -f "$PIP_LOCATION/scripts/anysearch_cli.py" ]; then
    ANYSEARCH_CLI="$PIP_LOCATION/scripts/anysearch_cli.py"
  fi
fi

# which 方式
if [ -z "$ANYSEARCH_CLI" ]; then
  WHICH_CLI=$(which anysearch_cli.py 2>/dev/null)
  if [ -n "$WHICH_CLI" ] && [ -f "$WHICH_CLI" ]; then
    ANYSEARCH_CLI="$WHICH_CLI"
  fi
fi

echo "🔍 PM-Search V2.1 - 联网搜索整合工具"
echo "搜索优先级：AnySearch → Exa MCP → WebSearch"
echo "支持并发搜索：市场调研 | 竞品分析 | 行业数据 | 舆情监控 | 合规检查"

if [ -n "$ANYSEARCH_CLI" ]; then
  echo "✅ AnySearch: $ANYSEARCH_CLI"
else
  echo "⚠️  AnySearch 未安装，将自动降级到 Exa MCP / WebSearch"
  echo "   安装: git clone https://github.com/konglong87/anysearch.git ~/.claude/skills/anysearch"
fi
echo ""
```

---

## 写入时边界

只讨论时不写文件，启动检查不创建目录。用户要求保存产物时，先确认当前产品、精确输出路径及已有文件的覆盖/追加选择；确认后**仅在实际 Write 前**创建该输出文件的父目录。完整安装可参见 `skills/_shared/artifact-policy.md`，单独安装本 skill 也按本段执行。

---

## 搜索工具优先级（核心规则）

**所有搜索必须按以下优先级选择工具，不得跳级：**

| 优先级 | 工具 | 适用场景 | 调用方式 |
|--------|------|---------|---------|
| **1（首选）** | **AnySearch** | 中文搜索、垂直领域、批量搜索、全文提取 | Bash 调用 `anysearch_cli.py`（路径由 Preamble 自动发现，见上方输出） |
| **2（备选）** | **Exa MCP** | 英文/代码/公司搜索、语义搜索 | `mcp__exa__web_search_exa` 工具 |
| **3（降级）** | **WebSearch** | 仅当 AnySearch 和 Exa 都不可用时 | `WebSearch` 工具 |

**AnySearch 调用规范**：
- 搜索：`python3 <anysearch_cli路径> search "查询词" --max_results 5`
- 垂直域搜索：`python3 <anysearch_cli路径> search "查询词" --domain finance --sub_domain finance.cn_stock`
- 全文提取：`python3 <anysearch_cli路径> extract "URL"`
- 批量搜索：`python3 <anysearch_cli路径> batch_search --query "q1" --query "q2"`
- 列出子域：`python3 <anysearch_cli路径> list_domains --domain finance`

**垂直域搜索与全文提取**：需要按垂直域搜索（`--domain` / `--sub_domain`）或做全文提取时，读取 `references/anysearch-domains.md`，按其中的垂直域使用优先级、五种搜索类型默认垂直域和全文提取优先级执行。

### 降级判断规则

1. **AnySearch 不可用**：脚本未安装、API key 缺失、网络超时 → 降级到 Exa MCP
2. **Exa MCP 不可用**：工具调用返回错误 → 降级到 WebSearch
3. **使用 WebSearch 时**：在报告中标注「⚠️ 数据来源：WebSearch（降级模式），建议配置 AnySearch 以提升中文搜索质量」

---

## 跨 Agent 交互规则

当流程要求与用户交互时：

1. 如果当前环境支持 AskUserQuestion，使用 AskUserQuestion（最佳体验）。
2. 如果当前环境不支持 AskUserQuestion，必须用普通聊天消息提出同样问题。
3. 一次只问一个问题；问完不再用“另外/顺便/也请告诉我”追加第二个问题或子问题，其他所需信息留待后续轮次。
4. 提问后必须停止当前回合，等待用户回答（STOP and WAIT）。
5. 不得在用户回答前生成文档、写入 docs。
6. 已有 docs 文件不能替代本轮用户回答。

---

## 执行流程

### 步骤 0: 参数解析（自动路由）

如果调用时携带 `--type=xxx` 参数（如 `/pm-search --type=competitor`），直接映射到对应搜索类型，**跳过步骤 1 的交互选择**：

| 参数 | 搜索类型 | 执行路径 |
|------|---------|---------|
| `--type=market` | 市场调研 | 步骤 2A - 市场调研 |
| `--type=competitor` | 竞品分析 | 步骤 2A - 竞品分析 |
| `--type=data` | 行业数据 | 步骤 2A - 行业数据 |
| `--type=opinion` | 舆情监控 | 步骤 2A - 舆情监控 |
| `--type=legal` | 合规检查 | 步骤 2A - 合规检查 |
| `--type=all` | 综合搜索 | 步骤 2B - 综合并发搜索 |

解析到类型后，直接跳转对应执行路径，无需询问用户。
如果 `--type` 值不在上述映射中，视为未知参数，降级到步骤 1 的交互选择。
**注意**：如果当前对话中用户未明确提及产品/行业领域，应先询问确认后再执行搜索。

如果**未携带** `--type` 参数（用户直接输入 `/pm-search` 或自然语言触发），继续步骤 1 的交互选择。

---

### 步骤 1: 确定搜索类型（主 agent - 用户交互）

使用 AskUserQuestion 询问：

> 🔍 联网搜索整合工具 - 选择搜索类型
>
> 请选择您需要进行的研究类型（可多选）：
>
> A) 市场调研 - 市场规模、趋势、用户画像
> B) 竞品分析 - 竞品功能、定价、策略
> C) 行业数据 - 行业报告、统计数据
> D) 舆情监控 - 用户评价、媒体报道
> E) 合规检查 - 政策法规、行业标准
> F) 综合搜索 - 以上全部（并发执行）
> G) 其他（请手动输入）

**用户选择后，根据选择执行不同流程。**

---

## Subagent 并发搜索架构

---


### 步骤 2A: 单一类型搜索（主 agent 直接执行）

**如果用户选择单个搜索类型，直接执行：**

**⚠️ 所有搜索必须遵循「搜索工具优先级」规则，首选 AnySearch，降级到 Exa MCP，最后才用 WebSearch。**

**事实记录要求**：每条事实写成“来源 + 访问日期”，如“来源：竞品官网定价页（访问 2026-11-30）”；价格等易变数据必须带日期。回复中的对比表须有“来源｜访问日期”列，文末来源列表逐条带访问日期；只有本次实际打开（WebFetch/浏览）过的页面才能写“访问日期”，只在搜索结果里看到的写“仅搜索摘要（检索 日期）”；本次打开过的页面一律写本次访问日期（发布日期未知不等于日期未知）；表格之外的段落和列表同样逐条标来源；不得整表或整段只给一个日期，不得写“同上几篇”；找不到来源的判断标“无来源推断”或删除。回退到 WebSearch/WebFetch 时必须标注「⚠️ 降级模式」，并向用户说明本次实际使用的 skill 与搜索工具。

执行前读取 `references/search-types.md`，按对应类型（市场调研 / 竞品分析 / 行业数据 / 舆情监控 / 合规检查）的搜索关键词、垂直域和数据源执行。
搜索完成后，**只在用户确认输出路径（及已有文件的覆盖/追加选择）后**才写报告文件，路径以 `references/search-types.md` 中该类型的「整合结果」为默认建议。

---

### 步骤 2B: 综合并发搜索（Subagent 并行执行）

**如果用户选择"综合搜索"或选择多个类型，使用 Agent tool 并发执行：**

**⚠️ 每个 subagent prompt 必须包含「搜索工具优先级」自发现指令（subagent 看不到主 agent 的 Preamble）。**

派发 subagent 前读取 `references/subagent-prompts.md`：其中的「搜索工具优先级块」必须原样嵌入每个 subagent 的 prompt 开头；按其「执行命令」在**单个消息中并发调用 5 次 Agent tool**（市场调研 / 竞品分析 / 行业数据 / 舆情监控 / 合规检查），并参照其 Subagent Prompt 模板编写各 prompt。等待所有 subagent 完成后进入步骤 3。
subagent 的输出文件同样只在用户确认输出路径后才写入。

---

### 步骤 3: 主 Agent 整合结果

**读取所有 subagent 生成的报告：**

```bash
# 读取各个报告
read docs/01-需求调研/market-research.md
read docs/01-需求调研/competitor-analysis.md
read docs/01-需求调研/industry-data.md
read docs/01-需求调研/public-opinion.md
read docs/01-需求调研/compliance-check.md
```

**整合成综合报告：**

使用 Write 生成：`docs/01-需求调研/市场调研报告.md`

生成综合报告时，读取 `references/report-template.md`，按其报告结构填充（各章节来自对应 subagent 报告，数据来源须标注实际使用的搜索工具）。

---

## 注意事项

### 数据源可信度评估

**高可信度**：
- 政府官方数据
- 权威咨询公司报告（艾瑞、易观、麦肯锡）
- 行业协会统计

**中可信度**：
- 科技媒体报道（36氪、虎嗅）
- 应用数据平台（七麦数据、蝉妈妈）

**低可信度**：
- 用户评论（需交叉验证）
- 社交媒体信息（需核实）

### 搜索结果整合原则

1. **交叉验证** - 同一数据点至少 2 个来源确认
2. **时效性** - 优先使用 2026 年数据
3. **权威性** - 政府数据 > 咨询公司 > 媒体报道
4. **完整性** - 多维度覆盖，避免单一视角

---

## 下一步建议

完成市场调研后，推荐执行：

1. **/pm-priority** - 需求优先级排序
2. **/pm-mvp** - MVP 方案规划
3. **/pm-docs** - 生成 PRD 文档

---

**Super-PM - 让市场调研更高效、更全面** 🔍

---

## 性能对比、使用示例与输出质量对比

性能对比表、使用示例（单一搜索 / 降级场景 / 综合并发）和 Good/Bad 输出质量示例见 `references/examples.md`，需要对照输出质量或展示示例时读取。

---

---

## 常见误区 / Red Flags — STOP

出现以下情况立即停止并回溯：

| 误区 | 正确做法 |
|------|---------|
| 使用"应该"、"大概"、"看起来"做结论 | 必须基于实际数据和验证 |
| 未运行检查就声称已完成 | 先验证，再陈述 |
| 因时间紧迫跳过关键步骤 | 没有例外，时间紧更要严格 |
| "这次应该没问题"的想法 | 每次都要重新验证 |
| 直接用 WebSearch 而不先尝试 AnySearch | 必须按优先级降级，不得跳级 |
| 写死 anysearch_cli.py 的路径 | Preamble 已自动发现；subagent 按常见路径列表自行定位 |

---

## 产出质量检查 / Verification Checklist

- [ ] 前置依赖已满足（输入文档/数据已收集）
- [ ] 核心步骤已全部执行
- [ ] 输出文档已生成到 `docs/` 目录
- [ ] 每个判断都有数据/证据支撑
- [ ] 搜索工具按优先级使用（AnySearch → Exa MCP → WebSearch）
- [ ] 每条事实都带“来源 + 访问日期”；使用降级工具时已标注「⚠️ 降级模式」并告知所用 skill
- [ ] 已推荐 2-3 个后续 skill

> ⚠️ 任何一项未通过 → 补全后再标记完成。
