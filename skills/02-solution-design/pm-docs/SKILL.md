---
name: pm-docs
description: |
  Use when: 需要输出PRD/BRD/MRD产品文档、方案文档、商业计划文档、需要文档模板
  Do NOT auto-select when: 用户用自然语言说"写需求文档""写PRD""帮我设计需求"等新产品请求
    → 这些必须先路由到 start-super-pm
  Direct slash-command use is allowed: 用户显式输入 /pm-docs 时可直接进入，但必须通过本 skill 的前置门禁
  Do NOT use when: 文档已完备无需生成、仅需口头讨论无需书面输出
allowed-tools:
  - Read
  - Write
  - AskUserQuestion
  - Agent
  - Bash
---

## 生命周期交接契约

本技能遵循 `skills/_shared/workflow-contract.md`（完整安装时可参见），单独安装本 skill 也按本段执行。本次结束时报告 `current_stage`、`handled_scope`、`confirmed_inputs`、`outputs_and_status`、`open_gaps`、`next_action`。这些是内部字段名：回复用户时不出现英文字段名和阶段代号，改用中文写成“当前阶段、本次处理范围、已确认的信息、产出与状态、待解决的问题、下一步”；内容少时只写“待解决的问题”和“下一步”。本技能的主要交接是：

- 输入：已确认的需求范围、问题证据和范围决策。
- 产出：用户要求的 PRD、BRD 或 MRD，适用时包含逐条可验收标准和需求追溯关系。
- 下一步：草稿完成后进入 `pm-prd-review`；缺少验收标准时进入 `pm-user-story`。
- 文档写成不等于需求已评审或实现已验收。

## Preamble (run first)

```bash
# 检查前置文档
echo "📊 正在检查前置文档..."

if [ -f "docs/01-需求调研/MVP方案.md" ]; then
  echo "✅ MVP方案 - 已找到"
else
  echo "⏳ MVP方案 - 未找到"
fi

if [ -f "docs/01-需求调研/需求调研报告.md" ]; then
  echo "✅ 需求调研报告 - 已找到"
else
  echo "⏳ 需求调研报告 - 未找到"
fi

if [ -f "docs/01-需求调研/市场调研报告.md" ]; then
  echo "✅ 市场调研报告 - 已找到"
else
  echo "⏳ 市场调研报告 - 未找到"
fi
```

---

## 写入时边界

只讨论时不写文件，启动检查不创建目录。用户要求保存产物时，先确认当前产品、精确输出路径及已有文件的覆盖/追加选择；确认后**仅在实际 Write 前**创建该输出文件的父目录。完整安装可参见 `skills/_shared/artifact-policy.md`，单独安装本 skill 也按本段执行。

---

## 前置门禁

无论从哪个入口进入，都必须执行前置文档检查：

1. 检查 `docs/01-需求调研/` 中是否有 **MVP方案**（黄金路径的必要前置）
2. 如果有 MVP方案 → 读取文档，判断是否与当前用户描述的产品相关
   - 相关 → 前置已满足，继续执行
   - 不相关 → 停止，建议先完成前置流程
3. 如果没有 MVP方案 → 停止，建议先执行 `/pm-brainstorm` → `/pm-demand` → `/pm-mvp`

不得在门禁不满足时生成文档。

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

产出要求：关键功能引用已确认的需求或 MVP 条目；标记证据、假设和待决策问题，并为功能写出可验证的验收标准。不要凭空补齐未经确认的用户或数据。

## 执行流程


### 步骤 1: 确定文档类型（主 agent - 用户交互）

使用 AskUserQuestion 询问：

> 您希望生成哪些文档？
>
> A) 仅 PRD - 产品需求文档
> B) 仅 BRD - 商业需求文档
> C) 仅 MRD - 市场需求文档
> D) PRD + BRD + MRD（全套文档，推荐）
> E) 让我推荐（根据项目状态自动选择）
> F) 其他（请手动输入）
>
> 💡 提示：选择"D"可并行生成全套文档，效率提升 3x

用户选择后，记录到变量 `DOC_TYPES`（数组）

---

### 步骤 2: 读取前置数据（主 agent）

**读取所有可能需要的前置文档**：

```bash
# 主 agent 一次性读取所有前置文档
required_docs=(
  "docs/01-需求调研/MVP方案.md"
  "docs/01-需求调研/需求调研报告.md"
  "docs/01-需求调研/市场调研报告.md"
  "docs/01-需求调研/确认需求清单.md"
  "docs/01-需求调研/优先级排序报告.md"
)

for doc in "${required_docs[@]}"; do
  if [ -f "$doc" ]; then
    # 使用 Read 工具读取
    echo "读取 $doc"
  fi
done
```

**构建上下文摘要**（避免占用大量上下文）：

提取关键信息：
- 产品名称
- 目标用户
- 核心功能
- MVP范围
- 市场数据
- 商业目标

**将关键信息存储为结构化数据**，准备传递给 subagent。

---

### 步骤 3: 并行派发 subagent 生成文档（核心优化）

**优化说明**：
- 主 agent 一次性派发多个 subagent
- 每个 subagent 负责生成一个文档
- 文档生成细节不占用主 agent 上下文
- 所有文档并行生成

---

#### 3.1 构建 subagent 任务 / 3.2 使用 Agent 工具并行派发

进入步骤 3 时读取 `references/subagent-prompts.md`：按其中 3.1 的任务 JSON 准备 PRD / BRD / MRD 三个任务，再按 3.2 的 prompt 用 Agent 工具在同一条消息里并行派发 3 个 subagent，**主 agent 等待所有 subagent 完成**。

---

### 步骤 4: 收集结果并验证（主 agent）

**主 agent 收集所有 subagent 的返回结果**：

```json
{
  "generated_docs": [
    {
      "doc_type": "PRD",
      "path": "docs/02-方案设计/PRD产品需求文档.md",
      "status": "success",
      "size": "15KB"
    },
    {
      "doc_type": "BRD",
      "path": "docs/02-方案设计/BRD商业需求文档.md",
      "status": "success",
      "size": "12KB"
    },
    {
      "doc_type": "MRD",
      "path": "docs/02-方案设计/MRD市场需求文档.md",
      "status": "success",
      "size": "10KB"
    }
  ]
}
```

**验证文档**：
- 检查文件是否存在
- 检查文件大小是否合理
- （可选）读取文档开头验证格式

---

### 步骤 5: 生成汇总报告（主 agent）

使用 Write 工具生成汇总报告（文档生成报告）。生成前读取 `references/output-template.md`，按其中模板填写。

---

### 异常处理

**如果某个 subagent 失败**：
1. 主 agent 检测到失败
2. 提供选项：
   - A) 重试失败的文档
   - B) 手动补充
   - C) 跳过该文档
3. 继续处理其他成功的文档

---

## 注意事项

### 何时使用并行模式

✅ **适合并行**：
- 生成多个文档（PRD + BRD + MRD）
- 文档之间相对独立
- 有充足的前置数据

❌ **不适合并行**：
- 只生成单个文档
- 文档之间强依赖（如 PRD 依赖 BRD 的结果）
- 前置数据缺失

### 单文档模式

如果用户只选择生成一个文档：
- 使用单个 subagent 执行
- 仍然节省上下文（文档内容不占用主 agent）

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
