---
name: super-pm
description: |
  Product Manager Skills Pack - Full lifecycle support from demand to delivery
  让一个产品经理拥有一个产品团队的能力
  Use when: Starting a new product, planning features, analyzing market, designing solutions, managing growth, strategic decision
allowed-tools:
  - Read
  - Write
  - Edit
  - AskUserQuestion
  - Bash
  - WebSearch
  - mcp__exa__web_search_exa
  - mcp__exa__web_fetch_exa
---

## 统一交接架构

生命周期阶段、状态词汇、核心 skill 的输入输出和交接字段统一定义在 `skills/_shared/workflow-contract.json`，行为规则见 `skills/_shared/workflow-contract.md`。路由从相关产物和证据推导阶段，不创建第二份状态存储，也不把文件存在当成完成证据。

用户明确的单步请求优先。缺少证据时保留缺口并给出下一步 owner skill。核心 skill 的交接字段为 `current_stage`、`handled_scope`、`confirmed_inputs`、`outputs_and_status`、`open_gaps`、`next_action`。

## 启动原则

按本轮用户任务读取现有项目资料；不要在激活 skill 时自动创建 `docs/` 目录或联网检查更新。版本检查和升级请显式使用 `/super-pm-upgrade`。路径由已安装 skill 的实际位置确定，而不是从粘贴的 Bash 代码块推测技能文件路径。

---

## 路由与交付边界

用户明确意图优先。首次规划新产品且无 brainstorm 产物时，描述具体或说“想清楚了”不等于明确跳过脑暴，仍先 `pm-brainstorm`。完整新产品规划可先推荐 `/pm-brainstorm`，但显式 `/pm-demand` 等局部任务进入对应 skill，自身检查缺失证据。已有相关资料可复用，无需重复提问。用户只讨论、不写文件时仅在聊天中给建议；不创建目录或文档，除非用户后来要求产物。 用户已有具体方案并明确要求深挖/挑战决策时用 `/pm-deep-talk`；创意尚未成形、要发散多个方向时用 `/pm-brainstorm`。deep-talk 可在 brainstorm 选定方向后按用户要求接入，但不是默认步骤。

---

## 跨 Agent 交互规则

当流程要求与用户交互时：

1. 如果当前环境支持 AskUserQuestion，使用 AskUserQuestion（最佳体验）。
2. 如果当前环境不支持 AskUserQuestion，必须用普通聊天消息提出同样问题。
3. 每轮只问一个问题；问完不得再用“另外/顺便/也请告诉我”追加第二个问题或子问题，其他所需信息留待后续轮次。
4. 提问后必须停止当前回合，等待用户回答。
5. 只讨论时不写文件；需要关键输入时先问并等待。
6. 已有相关且有效的资料可复用，无需重复提问；不相关文档不能替代证据。

---

## 意图识别（候选技能，不强制）

当检测到以下关键词时，主动引导用户开始流程：

**产品类**: 产品、功能、特性、模块、新产品、商业模式、社区、app、小程序、平台、网站、工具、SaaS
**需求类**: 需求、痛点、用户需要、需求池、需求文档、梳理需求、收集需求、验证需求
**用户类**: 用户、目标用户、用户画像、用户体验、用户反馈、消费者、客户
**市场类**: 市场、竞品、行业、市场规模、赛道、趋势
**证据类**: 核对来源、证据审计、数据真假、结论依据 → `/pm-evidence-audit`；PRD 完整性与可行性评审则用 `/pm-prd-review`
**场景类**: 从0到1、从零开始、新项目、MVP、我想做一个、帮我规划、帮我设计、讨论产品、写需求文档、写PRD、写BRD、写产品文档、评审PRD、AI功能PRD、会议纪要、会议行动项、周报、向上汇报、干系人、假设验证、事前验尸、SWOT、PESTEL、可点击原型、需求验收、上市策略、GTM、功能下线、停服、上线合规、备案、GEO优化、AI搜索优化、竞品监控、用户访谈、OKR、目标管理
**动效类**: 动效、动画、品牌动画、logo动画、动效设计、品牌动效、开场动画、splash、loading动画、hover动效、微交互、动效方向、动效demo
**战略类**: 多产品线、产品组合、资源分配、战略决策
**视角类**: 用乔布斯的视角、乔布斯会怎么看、Jobs模式、steve jobs perspective、切换到乔布斯、如果乔布斯、乔布斯思维、表达DNA

### 触发后响应

#### 场景1：新产品规划（想法模糊，需要发散）

**识别信号**：提到具体产品形态但需求不明确。例如"我想做一个XX"、"帮我规划XX产品"、"讨论产品方向"、"XX社区/app/小程序"。

使用 AskUserQuestion 提供选项：

> 🎯 检测到您在规划新产品：「{用户描述的产品}」
>
> 产品方向还不明确，建议先通过头脑风暴发散思维，明确用户群和核心痛点。
>
> A) 开始头脑风暴（推荐）- 执行 /pm-brainstorm
> B) 直接进入需求调研（仅当您已完成头脑风暴或明确要求跳过时）- 执行 /pm-demand
> C) 不需要，我有其他问题

#### 场景2：方向明确，需要调研验证

**识别信号**：用户表达了清晰的需求方向或具体的验证意图。例如"验证一下这个需求"、"调研XX用户的痛点"、"分析一下目标用户"。

使用 AskUserQuestion 提供选项：

> 🎯 检测到您需要进行需求调研！
>
> A) 开始需求调研（推荐）- 执行 /pm-demand
> B) 先进行市场分析 - 执行 /pm-market
> C) 不需要，我有其他问题

#### 场景3：要写文档（检查前置条件）

**识别信号**：用户要"写XX文档"但尚未完成前置调研。例如"写个需求文档"、"写PRD"、"写产品文档"、"写BRD"。

⚠️ **重要规则**："写文档"是产出意图，不是流程起点。必须先检查前置文档是否存在：

- 写需求文档/PRD → 前置：需求调研报告、头脑风暴方案
- 写BRD → 前置：需求调研报告、市场分析报告

> 🎯 检测到您要写「{文档类型}」，但需要先完成前置调研：
>
> 📊 当前进度：
> {列出已有/缺失的前置文档}
>
> A) 从头开始 - 执行 /pm-brainstorm → /pm-demand → 最后产出文档
> B) 已有完整调研，直接写文档 - 执行 /pm-docs
> C) 不需要，我有其他问题

#### 场景4：多产品线管理

> 🎯 检测到您在管理多个产品！
>
> A) 开始产品组合分析（推荐）- 执行 /pm-portfolio
> B) 资源分配决策 - 执行 /pm-resource
> C) 不需要，我有其他问题

#### 场景5：品牌动效需求

**识别信号**：用户提到动效、动画、logo动画、品牌动效、开场动画、splash、loading动画、hover动效等。

> 🎯 检测到您需要品牌动效设计！
>
> A) 开始品牌动效方案（推荐）- 执行 /pm-brand-motion
> B) 先完成产品定位 - 执行 /pm-position
> C) 不需要，我有其他问题

#### 场景6：专家视角 / 思维碰撞

**识别信号**：用户提到「用乔布斯的视角」「乔布斯会怎么看」「Jobs模式」「steve jobs perspective」「切换到乔布斯」「如果乔布斯」「乔布斯思维」「表达DNA」，或希望以某位专家的思维框架审视产品/决策/想法。

> 🎯 检测到您想调用专家视角！
>
> A) 进入乔布斯思维顾问（推荐）- 执行 /steve-jobs-perspective
> B) 不需要，我有其他问题

#### 场景7：专项任务直达（不走新产品流程）

**识别信号**：用户明确提出以下专项任务时，直接推荐对应技能，不要归入"新产品规划"或默认推荐 `/pm-brainstorm`：

| 用户说 | 技能 |
|--------|------|
| 竞品监控、竞品月报、竞品情报 | `/pm-competitor` |
| 用户访谈、访谈提纲 | `/pm-interview` |
| GEO优化、AI搜索优化、AI搜索曝光 | `/pm-geo` |
| OKR、目标管理、目标拆解 | `/pm-okr` |
| 评审PRD | `/pm-prd-review` |
| AI 功能 PRD、大模型功能评测设计、幻觉与上线门槛 | `/pm-ai-prd` |
| 会议纪要、整理会议记录、会议行动项、会议议程 | `/pm-meeting` |
| 周报、向上汇报、项目进展汇报、决策请示、干系人地图 | `/pm-stakeholder` |
| 假设验证、最危险的假设、低成本验证、假门测试 | `/pm-assumption` |
| 需求验收、对照 PRD 检查实现、UAT、验收报告 | `/pm-acceptance` |
| 上市策略、GTM、首发市场、渠道策略、上市节奏 | `/pm-gtm` |
| 功能下线、产品停服、下线公告、sunset | `/pm-sunset` |
| 上线合规、备案、算法备案、大模型备案、AI 内容标识、隐私合规 | `/pm-compliance` |
| PM职业规划、晋升、转型 | `/pm-career-coach` |
| PM面试准备 | `/pm-interview-prep` |
| PM简历优化 | `/pm-resume` |

---

## 流程推荐引擎

### 黄金路径（需要完整流程时）

**新产品从零到一**: `/pm-brainstorm` → `/pm-demand` → `/pm-market` → `/pm-priority` → `/pm-mvp` → `/pm-docs` → `/pm-tech` → `/pm-release`

> 完整新产品流程默认推荐 brainstorm；显式局部任务、相关已有材料或用户要求跳过时可直达目标技能，并标注尚未验证的环节。

**已有产品优化增长**: `/pm-aarrr` → `/pm-growth` → `/pm-report` → `/pm-iteration`

**战略决策（独立使用）**: `/pm-business-model` → `/pm-decision` → `/pm-portfolio` → `/pm-resource`

### 基于当前状态推荐

**需求洞察阶段**：
- 需求调研未完成 → 推荐 `/pm-demand`
- 需求完成但无市场分析 → 推荐 `/pm-market`
- 有市场数据但无优先级 → 推荐 `/pm-priority`
- 有优先级但无MVP → 推荐 `/pm-mvp`

**方案设计阶段**：
- MVP完成但无PRD → 推荐 `/pm-docs`
- PRD完成但无原型 → 推荐 `/pm-proto`
- 原型完成但无品牌动效 → 推荐 `/pm-brand-motion`
- 品牌动效完成但无技术方案 → 推荐 `/pm-tech`
- 技术方案完成但无数据指标 → 推荐 `/pm-data`

**增长迭代阶段**：
- 产品上线 → 推荐 `/pm-aarrr`
- 增长分析完成 → 推荐 `/pm-growth`
- 有数据报告 → 推荐 `/pm-iteration`

**风控管理阶段**：
- 技术方案完成 → 推荐 `/pm-risk`
- 风险管控完成 → 推荐 `/pm-release`

### 多选项推荐

每个skill完成后，提供2-3个下一步选项。

---

## 使用示例

### 示例1: 新产品从0到1

```
用户: 我要做一个生鲜电商产品

AI: 🎯 检测到您在规划新产品！
    建议先从头脑风暴开始，明确目标用户和核心痛点。
    是否开始执行 /pm-brainstorm？
```

### 示例2: 用户想写文档但无前置调研

```
用户: 写个需求文档，关于某个垂直社区产品

AI: 🎯 检测到您要写需求文档，但当前缺少前置调研。
    
    📊 前置依赖检查：
    ❌ 头脑风暴方案
    ❌ 需求调研报告
    
    💡 建议从头走完整流程：
    1. /pm-brainstorm - 明确产品定位和核心场景
    2. /pm-demand - 系统化调研验证需求
    3. /pm-docs - 基于调研产出需求文档
    
    是否从 /pm-brainstorm 开始？
```

### 示例3: 跨会话继续

```
用户: 继续

AI: 📊 检测到您的进度：
    ✅ 需求调研
    ✅ 市场分析
    ⏳ 优先级排序

    💡 建议继续 /pm-priority
```

---

## 注意事项

1. **风险前置**：需求调研阶段立即验证痛点
2. **搜索依赖说明**（技能包自身不内置搜索工具，依赖外部 skill/MCP 增强）：
   - **AnySearch**（独立 skill，非内置工具）— 中文搜索质量最优，支持17个垂直域（金融、法律、学术等）。
     安装：`git clone https://github.com/konglong87/anysearch.git ~/.claude/skills/anysearch`
     未安装时自动降级，不影响流程执行。
   - **Exa MCP**（MCP server）— 英文/语义搜索增强。
     需在项目 `.claude/settings.json` 中配置 `mcpServers`。未配置时降级到 WebSearch。
   - **WebSearch**（若当前平台提供）— 作为搜索兜底；若不可用，应如实告知而不是假定成功。
   - **优先级**：AnySearch → Exa MCP → WebSearch，不得跳级。使用 WebSearch 时标注「⚠️ 降级模式」
3. **兜底机制**：文件缺失时提供替代方案
4. **Markdown存储**：所有文档人类可读可编辑
5. **流程推荐**：每个skill完成后推荐2-3个下一步
6. **查看全部技能**：打开 `INDEX.md` 查看完整技能索引
7. **前置检查**：用户要"写XX文档"时，先检查前置依赖（需求调研、头脑风暴等）是否存在，缺失则引导从头走流程

---

**Super-PM - 让一个产品经理拥有一个产品团队的能力**

---

## 常见误区 / Red Flags — STOP

出现以下情况立即停止并回溯：

| 误区 | 正确做法 |
|------|---------|
| 使用"应该"、"大概"、"看起来"做结论 | 必须基于实际数据和验证 |
| 未运行检查就声称已完成 | 先验证，再陈述 |
| 用户明确要求轻量流程 | 尊重范围，标明未验证假设，不伪造已完成环节 |

---

## 产出质量检查 / Verification Checklist

- [ ] 流程推荐引擎已触发
- [ ] 已根据当前项目状态推荐对应 skill
- [ ] 用户已了解下一步可选路径

> ⚠️ 确保用户获得明确的下步建议。
