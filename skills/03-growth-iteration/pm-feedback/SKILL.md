---
name: pm-feedback
description: |
  Use when: 需要分析用户反馈和评论、评估用户满意度、收集产品改进建议、进行情感分析
  Do NOT use when: 用户反馈数据极少、仅需收集无需分析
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
echo "📊 PM-Feedback V2 - 用户反馈分析工具"
echo "支持并发分析：反馈分类 | 情感分析 | 优先级评估 | 问题归类"
echo ""
```

---

## 写入时边界

只讨论时不写文件，启动检查不创建目录。用户要求保存产物时，先确认当前产品、精确输出路径及已有文件的覆盖/追加选择；确认后**仅在实际 Write 前**创建该输出文件的父目录。完整安装可参见 `skills/_shared/artifact-policy.md`，单独安装本 skill 也按本段执行。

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


### 步骤 1: 收集反馈数据（主 agent - 用户交互）

使用 AskUserQuestion 询问：

> 📊 用户反馈分析 - 数据来源
>
> 请提供用户反馈数据：
>
> A) 从文件读取（输入文件路径）
> B) 直接粘贴反馈内容
> C) 从应用商店/社交媒体爬取（需 WebSearch）
> D) 使用示例数据演示
> E) 其他（请手动输入）

**用户选择后，获取反馈数据。**

---

## Subagent 并发分析架构

### 架构图


---

### 步骤 2: 并发分析（Subagent 并行执行）

**使用 Agent tool 并发派发 4 个 subagent：**

```markdown
在一条消息中并发调用 4 个 Agent tool：

**Subagent 1: Feedback Categorization**
- type: "general-purpose"
- prompt: "分析用户反馈，进行分类（功能需求/Bug报告/体验问题/价格反馈/其他），输出到 docs/03-增长迭代/feedback-categories.md"

**Subagent 2: Sentiment Analysis**
- type: "general-purpose"
- prompt: "分析用户反馈情感倾向（正面/中性/负面），识别关键情绪点，输出到 docs/03-增长迭代/sentiment-analysis.md"

**Subagent 3: Priority Assessment**
- type: "general-purpose"
- prompt: "评估用户反馈优先级（P0-P3），基于影响面/紧急程度/实现成本，输出到 docs/03-增长迭代/priority-assessment.md"

**Subagent 4: Problem Clustering**
- type: "general-purpose"
- prompt: "对用户反馈问题进行聚类分析，识别核心问题群，输出到 docs/03-增长迭代/problem-clusters.md"

**并发执行，等待所有 subagent 完成**
```

---

### 步骤 3: 主 Agent 整合分析

**读取所有 subagent 分析结果：**

```bash
read docs/03-增长迭代/feedback-categories.md
read docs/03-增长迭代/sentiment-analysis.md
read docs/03-增长迭代/priority-assessment.md
read docs/03-增长迭代/problem-clusters.md
```

**整合成综合报告：**

使用 Write 生成：`docs/03-增长迭代/用户反馈分析报告.md`

---

## 综合报告结构

生成报告前读取 `references/output-template.md`，按「综合报告结构」写入（含反馈概览、分类统计、情感分析、优先级评估、问题聚类、改进建议、下一步建议七部分）。

---

## 使用示例

使用示例见 `references/usage-example.md`（需要演示完整对话流程时读取）。

---

## Subagent Prompt 模板

派发步骤 2 的 4 个 subagent 前，读取 `references/subagent-prompts.md`，按对应模板填入反馈数据（分类 / 情感 / 优先级 / 聚类各一份），并要求完成后立即返回结果。

---

## 注意事项

### 反馈数据质量

**高质量反馈**：
- 具体描述问题
- 提供复现步骤
- 包含环境信息

**低质量反馈**：
- 模糊描述（"不好用"）
- 情绪化表达（无具体内容）
- 重复提交

### 分析偏差控制

1. **样本代表性** - 确保反馈来源多样
2. **时间窗口** - 避免只看短期数据
3. **情感偏向** - 负面反馈通常多于正面
4. **验证机制** - 关键结论需要交叉验证

---

## 下一步建议

完成用户反馈分析后，推荐执行：

1. **pm-priority** - 对改进建议进行优先级排序
2. **pm-iteration** - 制定迭代计划
3. **pm-docs** - 更新产品文档

---

**Super-PM - 让用户反馈分析更深入、更全面** 📊

---

## 输出质量对比

**✅ Good 示例**：
```
- 有数据引用：「根据 Q4 数据，留存率从 35% 降至 28%」
- 有验证来源：「数据来源：Google Analytics, 2025-12-01」
- 有明确建议：「建议将新手引导步骤从 5 步减少至 3 步」
```

**❌ Bad 示例**：
```
- 模糊结论：「数据表明留存率有所下降」
- 无来源：「根据经验，这个功能很重要」
- 没有行动建议：「留存是个问题」
```

---

## 常见误区 / Red Flags — STOP

出现以下情况立即停止并回溯：

| 误区 | 正确做法 |
|------|---------|
| 使用"应该"、"大概"、"看起来"做结论 | 必须基于实际数据和验证 |
| 未运行检查就声称已完成 | 先验证，再陈述 |
| 因时间紧迫跳过关键步骤 | 没有例外，时间紧更要严格 |
| "这次应该没问题"的想法 | 每次都要重新验证 |

---

## 产出质量检查 / Verification Checklist

- [ ] 前置依赖已满足（输入文档/数据已收集）
- [ ] 核心步骤已全部执行
- [ ] 输出文档已生成到 `docs/` 目录
- [ ] 每个判断都有数据/证据支撑
- [ ] 已推荐 2-3 个后续 skill

> ⚠️ 任何一项未通过 → 补全后再标记完成。

---
