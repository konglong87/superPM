---
name: pm-decision
description: |
  Use when: 需要做重大战略决策（自研vs外包vs收购）、投资评估、多方案比较选择
  Do NOT use when: 决策已由高层确定、决策影响极小无需系统分析；已决定下线某功能或产品、需要执行方案（用 pm-sunset）
allowed-tools:
  - Agent
  - Read
  - Write
  - AskUserQuestion
  - Bash
  - WebSearch
  - mcp__exa__web_search_exa
  - mcp__exa__web_fetch_exa
---

## Preamble (run first)

```bash
# 检查是否有相关前置文档
if [ -f "docs/05-产品战略/产品组合战略.md" ]; then
  echo "✅ 检测到产品组合战略文档"
fi

if [ -f "docs/05-产品战略/资源分配方案.md" ]; then
  echo "✅ 检测到资源分配方案文档"
fi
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


### 步骤 1: 明确决策问题

**询问方式**：使用 AskUserQuestion 逐个询问

---

**问题 1: 决策类型**

使用 AskUserQuestion 询问：

> 请问您面临的决策类型是？

A) 自研 vs 外包决策
B) 自研 vs 收购决策
C) 产品投资决策
D) 市场进入决策
E) 业务转型决策
F) 合作伙伴选择
G) 其他（请手动输入）

---

**问题 2: 决策背景**

询问：

> 请简要描述决策背景

引导用户输入：
- 决策触发因素
- 面临的问题或机会
- 决策时间要求
- 决策影响范围

---

**问题 3: 决策约束条件**

询问：

> 决策面临的主要约束条件是？（可多选）

A) 资金预算限制
B) 时间紧迫性
C) 技术能力限制
D) 人才资源限制
E) 风险承受能力
F) 战略一致性要求
G) 其他（请手动输入）

---

### 步骤 2: 识别决策选项

根据步骤 1 的决策类型识别可选方案（自研 vs 外包、自研 vs 收购、产品投资等场景各有标准选项集）。**识别选项前，读取 `references/framework-details.md` 的「步骤 2」部分**，按其场景方案列表整理选项并与用户确认。

---

### 步骤 3: 决策矩阵评估

对每个决策选项进行多维度评估：先确认评估维度，再逐项（一次一问）使用 AskUserQuestion 询问每个选项的得分（1-10 分），最后设定权重（总和 100%）。**进入本步骤时，读取 `references/framework-details.md` 的「步骤 3」部分**，使用其中的推荐维度、打分选项与权重表。

---

### 步骤 4: 决策树分析

针对复杂决策，询问关键不确定性因素及其概率，对各情景分析收益/成本/净收益并计算期望收益。**读取 `references/framework-details.md` 的「步骤 4」部分**获取决策树构建与情景分析格式。

---

### 步骤 5: 敏感性分析

询问哪些关键假设可能影响决策结果，并对成本上升、市场规模下降等情景测试决策是否改变。**读取 `references/framework-details.md` 的「步骤 5」部分**获取常见关键假设与情景测试格式。

---

### 步骤 6: 生成战略决策建议

使用 Write 工具生成文档：

仅在用户确认保存及输出路径后才写入（见「写入时边界」）。**生成文档时，读取 `references/output-template.md` 并按其结构填充**（含 frontmatter、八个章节与结尾下一步建议）；模板中的数字、概率、供应商名称均为占位示例，必须替换为用户在本次对话中提供的真实数据，不得编造。

文档末尾的下一步建议为：
1. /pm-resource - 制定详细的资源分配方案
2. /pm-risk - 制定风险管控方案
3. /pm-release - 制定上线执行方案

---

## Subagent 并行分析（v2.0 新增）

在决策矩阵评估完成后，可派发 subagent 并行进行深度分析：

**Agent 1: 方案可行性调研**
```
type: "general-purpose"
prompt: "基于决策选项，搜索各方案的实际案例、成功率和关键因素。搜索工具优先级：首选 AnySearch（Bash 调用 anysearch_cli.py（先定位：检查 ~/.claude/skills/anysearch/scripts/ ~/.opencode/skills/anysearch/scripts/ ~/.openclaw/skills/anysearch/scripts/ ~/.cursor/skills/anysearch/scripts/ ~/.anysearch/scripts/ 或 which anysearch_cli.py，找到后 python3 <路径>）search），失败降级到 Exa MCP（mcp__exa__web_search_exa），最后才用 WebSearch。使用 WebSearch 时标注降级模式。"
```

**Agent 2: 市场数据验证**
```
type: "general-purpose"
prompt: "搜索行业数据验证决策假设，包括市场规模、竞争格局、增长率。搜索工具优先级：首选 AnySearch（Bash 调用 anysearch_cli.py（先定位：检查 ~/.claude/skills/anysearch/scripts/ ~/.opencode/skills/anysearch/scripts/ ~/.openclaw/skills/anysearch/scripts/ ~/.cursor/skills/anysearch/scripts/ ~/.anysearch/scripts/ 或 which anysearch_cli.py，找到后 python3 <路径>）search），失败降级到 Exa MCP（mcp__exa__web_search_exa），最后才用 WebSearch。使用 WebSearch 时标注降级模式。"
```

## V1 vs V2 对比

| 维度 | v1（串行） | v2（Subagent 并行） |
|------|-----------|-------------------|
| 方案调研 | 主 agent 手动搜索 | Subagent 独立研究 |
| 市场验证 | 无系统验证 | Subagent 并行验证 |
| Token 占用 | 搜索结果占主上下文 | Subagent 独立处理 |
| 决策依据 | 用户主观判断 | 数据支撑的客观建议 |

---

## 注意事项

1. **决策科学性**：基于数据和事实，避免主观臆断
2. **多维评估**：综合考虑财务、战略、技术、风险等多维度
3. **动态调整**：根据环境变化及时调整决策
4. **决策记录**：记录决策过程和依据，便于复盘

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
