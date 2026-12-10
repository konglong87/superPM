<div align="center">

# super-pm 产品经理技能包

**让每个产品经理都能轻轻松松的高效工作** ☕️ 📺 🚀

[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Claude Code](https://img.shields.io/badge/Claude%20Code-≥2.0.0-orange.svg)](https://claude.ai/code)
[![Codex](https://img.shields.io/badge/Codex-App%20%26%20CLI-412991.svg)](#codex-app)

**[English](./README.en.md)** | 中文

</div>

---

## 📖 项目简介

<img align="right" src="./assets/slogan.png" alt="PM 的 AI 超能力" width="280">

**super-pm** 是专为产品经理设计的 AI 技能包，支持 Claude Code、Codex（App / CLI）、Cursor 和 OpenCode，提供全生命周期的产品管理工作流支持。

### 核心特性

- ✅ **66个可发现入口** - 覆盖需求、方案、增长、风控、战略、职业发展、专家视角全流程（53 核心 + 7 工具 + 6 工作流）
- ✅ **灵感火花激发** - AI主动生成创意灵感，解决"不知道做什么"困境 ⭐ NEW
- ✅ **轻量级设计** - 纯 Markdown 指令，无代码依赖
- ✅ **智能交互** - 一次一问，逐步引导
- ✅ **数据流转** - Markdown 文档自动传递，人类可读
- ✅ **只讨论不落盘** - 启动检查不创建目录；仅在用户确认目标路径与覆盖方式后写入产物
- ✅ **风险前置** - 早期验证需求真伪，避免无效工作
- ✅ **兜底完善** - 异常处理、跨会话恢复、灵活跳过

---

## 先选任务，而不是先选 66 个入口

| 我现在要做什么 | 建议入口 | 需要准备 | 可验证产出 |
|---|---|---|---|
| 方向不明确，需要发散产品创意 | `/pm-brainstorm` | 初步想法、场景或问题（不完整也可开始） | 候选方向与探索重点 |
| 深挖已有方案/挑战关键决策 | `/pm-deep-talk` | 具体想法、方案或决策 | 决策简报（默认对话内） |
| 验证新想法 | `/validate-idea` | 想法和目标用户（不完整也可开始） | 痛点证据、优先级、MVP 边界 |
| 开发前先验证最危险的假设 | `/pm-assumption` | 具体想法或方案 | 假设地图、事先写定判据的验证实验 |
| 开发完成后对照需求验收 | `/pm-acceptance` | PRD/验收标准 + 代码仓库或测试环境 | 逐条带证据的验收报告 |
| 规划市场侧上市 | `/pm-gtm` | 定位结论、上线日期 | 首发市场、信息屋、渠道与上市节奏 |
| 将需求写成 PRD | `/write-prd` | 已有调研或待澄清的需求 | 可追溯需求、范围与验收标准 |
| 为上线做准备 | `/plan-launch` | 方案、当前交付状态 | 风险、责任人、回滚与上线检查 |
| 优化已上线产品 | `/analyze-growth` | 实际指标与时间范围 | 漏斗诊断、增长实验和迭代建议 |

`/pm-brainstorm` 用于方向不明确时发散创意；`/pm-deep-talk` 用于已有具体想法后分析利弊与限制，按需使用，不属于默认黄金路径。

新产品链会先检查是否需要 `/pm-brainstorm`；已有相关产物可复用，用户明确跳过时不强迫走完整流程。每个环节应区分**事实（来源与日期）/假设/决策**，文档是否生成以实际结果为准，而非预先承诺。完整步骤见 [`skills/_shared/workflow-contract.md`](./skills/_shared/workflow-contract.md)。

## 🚀 快速开始

### ⚡ 一行命令安装（最简单）

```bash
npx skills add https://github.com/konglong87/superPM
```

| 命令 | 说明 |
|------|------|
| `npx skills add https://github.com/konglong87/superPM` | 安装全部技能 |
| `npx skills add https://github.com/konglong87/superPM --skill "pm-demand"` | 安装单个技能 |
| `npx skills add https://github.com/konglong87/superPM --list` | 查看可用技能 |
| `npx skills add https://github.com/konglong87/superPM -g` | 全局安装 |
| `npx skills add https://github.com/konglong87/superPM --skill "pm-demand" --agent claude-code cursor` | 指定平台安装 |

> 💡 支持 Claude Code、Cursor、Codex、OpenCode 等主流 AI 编程工具，通过 `--agent` 指定目标平台。

> ⚠️ **单装工作流入口不等于装齐依赖。** 例如 `/validate-idea` 会调用需求、市场、优先级、MVP 等技能。完整安装见上方「全部技能」命令；只想安装这条链时使用：
>
> ```bash
> npx skills add https://github.com/konglong87/superPM --skill validate-idea pm-demand pm-market pm-priority pm-mvp pm-brainstorm
> ```
>
> 执行前，入口会检查所需技能；缺失时停止并提示安装，不会伪造已完成的环节。新产品默认需要头脑风暴；相关产物已存在或用户明确跳过时不调用。



---

### 🔧 手动安装（各平台）

支持 Claude Code、Codex App / CLI、Cursor 和 OpenCode。各平台共享同一套 Markdown 技能内容；安装方式和平台集成功能有所不同。

> ⚠️ **不要只把整个 `skills/` 目录链接成一个 `super-pm` 文件夹。** Claude Code 只扫描技能目录的第一层；OpenCode 遇到根目录的 `SKILL.md` 就不再往下找。两者都只会发现根入口 `super-pm`，65 个子技能（`/pm-demand`、`/pm-ai-prd` 等）全部不可用。请用下面的 `scripts/link-skills.sh`，它把每个技能单独链接成一个顶层目录。

手动安装流程：**git clone → 运行链接脚本 → 重启**

| 平台 | 推荐方式 | 技能目录 | 验证 |
|------|---------|---------|------|
| Claude Code | Marketplace 一键安装（下方命令） | — | 输入 `/` 能看到 `pm-demand` 等技能 |
| Claude Code（手动） | `link-skills.sh` | `~/.claude/skills` | 同上 |
| OpenCode | `link-skills.sh` | `~/.config/opencode/skills` | `use skill tool to list all skills` |
| Codex App / CLI | `link-skills.sh`（Codex 会递归扫描，旧的整目录链接也可用） | `~/.agents/skills` | `list available skills` |
| Cursor | `link-skills.sh` | `~/.cursor/skills` | `list skills` |

> 💡 Claude Code Marketplace 安装会自动注册全部 66 个技能和 SessionStart hook（按模块目录发现；v2.10.3 起已用 `claude plugin details super-pm` 实测该机制）。

### macOS / Linux

```bash
# Claude Code（Marketplace 一键安装，在 Claude Code 里输入）
/plugin marketplace add konglong87/superPM
/plugin install super-pm@super-pm-marketplace

# 其他平台：先 clone 一次
git clone https://github.com/konglong87/superPM.git ~/super-pm

# 再按平台把每个技能链接进去（可重复执行，不会覆盖同名的已有目录）
bash ~/super-pm/scripts/link-skills.sh ~/.config/opencode/skills   # OpenCode
bash ~/super-pm/scripts/link-skills.sh ~/.agents/skills            # Codex
bash ~/super-pm/scripts/link-skills.sh ~/.cursor/skills            # Cursor
bash ~/super-pm/scripts/link-skills.sh ~/.claude/skills            # Claude Code 手动安装
```

> 以前按"整个 `skills/` 链接成 `super-pm`"安装过的，先删掉那个链接（如 `rm ~/.config/opencode/skills/super-pm`），再运行脚本；脚本会重新创建指向根入口的 `super-pm`。

### Windows

```powershell
# Claude Code（Marketplace 一键安装，在 Claude Code 里输入）
/plugin marketplace add konglong87/superPM
/plugin install super-pm@super-pm-marketplace

# 其他平台：推荐用 npx 安装（会把每个技能平铺安装到对应平台）
npx skills add https://github.com/konglong87/superPM --agent opencode codex cursor

# 或安装 Git for Windows 后，在 Git Bash 里运行链接脚本
git clone https://github.com/konglong87/superPM.git ~/super-pm
bash ~/super-pm/scripts/link-skills.sh ~/.config/opencode/skills
```

> ⚠️ Windows 推荐用 `npx skills add`。Git Bash 的 `ln -s` 默认复制文件而不是创建链接，脚本仍可用，但之后 `git pull` 不会自动更新，需要重新运行；脚本未在原生 PowerShell 中测试。`npx skills add` 平铺安装子技能，但可能不安装根入口 `super-pm`，可用 `start-super-pm` 作为入口。

> 💡 **Cursor Hook 支持**：克隆完整仓库后，`.cursor-plugin/plugin.json` + `hooks/hooks-cursor.json` 可被 Cursor 插件系统发现，实现会话启动时自动注入 PM 技能上下文。

### 验证安装

重启后执行对应平台的验证命令（见上方表格）。看到 super-pm 欢迎信息即安装成功。

### 创建配置文件

在项目根目录创建 `PM-CLAUDE.md`:

```markdown
# 产品基础信息
产品名称: 我的电商小程序
产品定位: 生鲜配送平台
目标用户: 25-35岁一二线城市女性
业务目标: 提升复购率至40%

# 模式配置
product_mode: ToB
user_mode: beginner
auto_trigger: true

# 技能激活
skills: pm-skills
web_search: true
```

### 第一个需求调研

```bash
/pm-brainstorm    # 先发散再收敛
/pm-demand        # 方向明确后直接调研
```

---

## 🛤️ 黄金路径 — 从零到一的主线流程

66 个入口看起来很多，但大多数项目只需要走一条主线。以下是三条最常用的路径：

### 路径 A：新产品从零到一（最常用 ⭐）

```
/pm-brainstorm → /pm-demand → /pm-market → /pm-priority → /pm-mvp → /pm-docs → /pm-preview → /pm-tech → /pm-release
```

| 步骤 | 技能 | 产出 | 你要回答的问题 |
|------|------|------|---------------|
| 1 | `/pm-brainstorm` | 头脑风暴方案 | 产品方向有哪些可能性？目标用户是谁？ |
| 2 | `/pm-demand` | 需求调研报告 | 这个方向真值得做吗？用户痛点真实吗？ |
| 3 | `/pm-market` | 市场调研报告 | 市场有多大？竞品是谁？ |
| 4 | `/pm-priority` | 优先级排序报告 | 哪些需求先做？ |
| 5 | `/pm-mvp` | MVP方案 | 最小可行产品包含什么？ |
| 6 | `/pm-docs` | PRD文档 | 产品需求怎么写？ |
| 7 | `/pm-preview` | 浏览器实时预览 | 文档渲染效果对吗？内容确认无误？ |
| 8 | `/pm-tech` | 技术对接方案 | 技术上怎么做？ |
| 9 | `/pm-release` | 上线执行方案 | 怎么安全上线？ |

> 💡 **方向已明确？** 显式输入 `/pm-demand` 可直达，但需通过前置门禁。自然语言请求仍需先走 `/pm-brainstorm`。

### 路径 B：已有产品，优化增长

```
/pm-aarrr → /pm-growth → /pm-report → /pm-iteration
```

| 步骤 | 技能 | 产出 | 你要回答的问题 |
|------|------|------|---------------|
| 1 | `/pm-aarrr` | AARRR增长分析 | 增长漏斗哪里断了？ |
| 2 | `/pm-growth` | 增长执行方案 | 怎么修复？ |
| 3 | `/pm-report` | 数据报告 | 效果如何？ |
| 4 | `/pm-iteration` | 迭代计划 | 下一步做什么？ |

### 路径 C：战略决策（独立使用）

```
/pm-business-model → /pm-decision → /pm-portfolio → /pm-resource
```

| 步骤 | 技能 | 产出 | 你要回答的问题 |
|------|------|------|---------------|
| 1 | `/pm-business-model` | 商业模式画布 | 怎么赚钱？ |
| 2 | `/pm-decision` | 战略决策建议 | 选哪条路？ |
| 3 | `/pm-portfolio` | 产品组合战略 | 多产品线怎么管？ |
| 4 | `/pm-resource` | 资源分配方案 | 人和钱怎么分？ |

> 🎯 **记住：** 从具体任务入口开始即可；其他技能按需调用，详见 [INDEX.md](./skills/INDEX.md)。

---

## 💡 灵感火花激发模式 ⭐ NEW

**v2.1.0 起支持** - 当你不知道做什么产品时，让AI主动为你激发灵感！

### 使用场景

- ❓ "我不知道做什么产品，需要灵感"
- 🔍 "想探索新的产品方向"
- 💡 "寻找创新机会点"

### 快速体验

```bash
/pm-brainstorm
```

选择 **E) 灵感火花激发**，AI将自动：

1. **多维搜索** - 从行业痛点、技术趋势、生活场景、跨界灵感4个维度搜索
2. **生成灵感火花表** - 自动生成10个产品创意，包含：
   - 产品概念（一句话描述）
   - 用户痛点
   - 技术可行性（高/中/低）
   - 市场潜力（高/中/低）
3. **智能推荐** - 从10个灵感中选择感兴趣的深入探索

### 示例输出

```
💡 已生成10个灵感火花：

| # | 产品概念               | 用户痛点              | 技术可行性 | 市场潜力 |
|---|------------------------|-----------------------|------------|----------|
| 1 | AI会议纪要自动生成器   | 会议效率低，纪要耗时  | 高         | 高       |
| 2 | 智能代码审查助手       | 代码质量难以把控      | 高         | 高       |
| 3 | 个人知识图谱构建工具   | 信息碎片化，难以体系化| 中         | 中       |
| 4 | 跨境电商合规助手       | 政策复杂，容易违规    | 高         | 高       |
| 5 | 智能健身计划生成器     | 缺乏专业指导          | 中         | 中       |
...

请选择您感兴趣的灵感进行深入探索！
```

### 搜索优先原则

灵感火花激发按优先级使用搜索工具，确保高质量搜索结果：

1. **AnySearch**（首选）— 中文搜索精准、垂直领域、批量搜索
2. **Exa MCP**（备选）— 神经语义搜索，适合英文/代码/公司搜索
3. **WebSearch**（兜底）— 仅当前两者不可用时使用

- **权威数据源**: 艾瑞咨询、易观分析、36氪、虎嗅
- **行业媒体**: MIT Technology Review、Product Hunt

输出: `docs/01-需求调研/创意方案库.md`

---

## 📊 核心技能与工具（60个，另有6条工作流）

### 需求洞察模块 (13个)
- **pm-brainstorm** - 头脑风暴 ⭐ 创意发散，支持灵感火花激发模式
- **pm-deep-talk** - 深度决策对话 ⭐ 梳理目标、证据、限制与方案取舍
- **pm-demand** - 需求调研入口
- **pm-clarify** - 需求细化与验证
- **pm-market** - 市场分析与竞品研究
- **pm-search** - 联网调研整合（市场/竞品/数据/舆情/合规）
- **pm-priority** - 优先级排序（RICE/KANO/MoSCoW）
- **pm-mvp** - MVP最小可行产品拆解
- **pm-pool** - 需求池管理
- **pm-journey** - 用户旅程地图
- **pm-competitor** - 竞品监控 - 持续追踪竞品动态与异动预警
- **pm-interview** - 用户访谈 - 一手定性研究设计与执行
- **pm-assumption** - 假设地图与验证实验 - 找出最危险的假设，事先写定判据再低成本验证

### 方案设计模块 (11个)
- **pm-docs** - 文档生成（BRD/MRD/PRD）
- **pm-proto** - 原型设计
- **pm-brand-motion** - 品牌动效方案
- **pm-tech** - 技术对接方案
- **pm-feature** - 功能细节拆解
- **pm-data** - 数据指标体系
- **pm-position** - 产品定位与商业模式
- **pm-user-story** - 用户故事
- **pm-prd-review** - PRD/BRD/MRD 评审 - 完整性/可行性/风险把关
- **pm-ai-prd** - AI 功能 PRD + 评测设计 - 评测即规格（基线对比/评测集/阈值/兜底）
- **pm-acceptance** - 需求验收 - 对照 PRD 逐条核对实现，读到代码不等于通过，每条附证据

### 增长迭代模块 (11个)
- **pm-aarrr** - 增长分析
- **pm-growth** - 增长方案
- **pm-report** - 数据报告（周报/月报/季报）
- **pm-feedback** - 用户反馈分析
- **pm-abtest** - A/B测试方案
- **pm-iteration** - 迭代计划
- **pm-retro** - 迭代复盘
- **pm-roadmap** - 产品路线图
- **pm-geo** - GEO / AI 搜索优化 - 提升生成式引擎可见性
- **pm-okr** - OKR 目标管理 - 目标拆解与对齐
- **pm-gtm** - 上市策略 - 首发市场、目标客户画像、信息屋、渠道与上市节奏，不编造渠道效果

### 风控管理模块 (9个)
- **pm-agile** - 敏捷管理
- **pm-cross** - 跨部门协作
- **pm-risk** - 风险管控
- **pm-release** - 上线方案
- **pm-change** - 需求变更管理
- **pm-meeting** - 会议议程与纪要 - 决议/行动项/未决问题，不编造负责人与日期，需求/变更/风险建议流转
- **pm-stakeholder** - 干系人对齐与汇报 - 干系人地图、周报/向上汇报/决策请示，结论先行且不编造进展
- **pm-sunset** - 功能/产品下线 - 影响盘点、用户沟通、数据与付费处理、时间线与回滚
- **pm-compliance** - 上线合规检查清单 - 中国大陆备案/个人信息/AI 标识等，逐条联网核实，不是法律意见

### 产品策略模块 (5个)
- **pm-business-model** - 商业模式画布
- **pm-decision** - 战略决策支持
- **pm-funnel** - 漏斗分析优化
- **pm-portfolio** - 产品组合管理
- **pm-resource** - 资源分配与ROI

### 职业发展模块 (3个)
- **pm-career-coach** - PM 职业规划教练 — 覆盖 junior→senior→director 全阶段
- **pm-interview-prep** - PM 面试准备 — 产品sense/执行/行为/策略全题型
- **pm-resume** - PM 简历优化 — STAR+指标+ATS 兼容

### 专家视角模块 (1个)
- **steve-jobs-perspective** - 乔布斯思维与表达DNA · 可对话的思维顾问：用乔布斯视角分析产品/决策，碰撞灵感、内化思考

### 辅助工具 (7个)
- **start-super-pm** - 启动引导入口 - 自动检测任务类型并智能路由
- **super-pm-upgrade** - 版本升级工具 - 检测 / 升级 / 回退，升级前自动备份
- **pm-preview** - 文档实时预览 ⭐ — WebSocket 服务器 + 浏览器 MD 渲染 + 自动刷新
- **pm-selfcheck** - 技能包健康自检 — 完整安装 / 元数据 / 超长技能检查（显式运行，不自动联网）
- **pm-evidence-audit** - 证据审计 — 核对来源、日期、推断、冲突与决策影响（默认只读）
- **prompt-pe** - 提示词具象化增强 — 澄清模糊需求、补全实体术语并生成结构化提示词
- **/super-pm** - 根技能入口 - 关键词语义路由 + 流程推荐引擎

---

## 🧪 验证与行为评测

```bash
npm test                                # 安装结构、依赖闭包、预览和脚本回归
npm run eval:report                     # 37 个 Agent 场景；未运行时如实显示 NOT RUN
```

自动化通过不等于真实 Agent 对话通过。场景、审阅格式和截图/产物验收方式见 [`evals/README.md`](./evals/README.md)。六场景真实隔离对照及修复后定向回归已留原始记录；当前是自评（5 SELF-REVIEW、1 FAIL、14 NOT RUN），不是独立 PASS。评测时请保存独立会话及产物，再由另一名审阅者逐项判定。

## ❓ 常见问题（FAQ）

### super-pm 和 superpowers 有什么区别？

**super-pm** 专为产品经理设计，聚焦产品管理全生命周期（需求洞察、方案设计、增长迭代、风控管理、产品策略、职业发展），共 66 个可发现入口（53 核心 + 7 工具 + 6 工作流）。**superpowers** 面向软件工程工作流。两者定位不同，互不冲突，可以同时安装使用。

### 需要安装什么依赖？

核心产品管理 skill 是 Markdown 指令，不需要额外运行时。`npx skills add` 安装方式需要 Node.js/npm；可选的 `/pm-preview` 本地预览也需要 Node.js（内置 Markdown 渲染与 HTML 清理库，无需联网或 `npm install`）。搜索增强工具 AnySearch、Exa 为可选项。

### 支持哪些 AI 编程工具？

支持 Claude Code、Codex App / CLI、Cursor 和 OpenCode。技能内容以 Markdown 提供；使用 `npx skills add` 时，可通过 `--agent` 指定该命令支持的平台。Codex App 用户也可按上方专门的安装步骤配置技能目录；Claude Code 另支持 Marketplace 安装。

<a id="codex-app"></a>

### 如何在 Codex App 中使用 super-pm？

按上方 Codex 安装说明完成技能目录链接后，重启 Codex App，在对话中直接提出任务，例如：

```text
请使用 pm-priority 技能，帮我给下面的需求排优先级。
```

也可以让 Codex 列出当前可用技能，确认 `pm-priority` 已被发现。详细步骤见 [Codex 安装指南](./.codex/INSTALL.md)。

### 如何从零开始做一个产品需求？

遵循黄金路径：`/pm-brainstorm` → `/pm-demand` → `/pm-market` → `/pm-priority` → `/pm-mvp` → `/pm-docs` → `/pm-preview` → `/pm-tech` → `/pm-release`。每个步骤都有清晰的输入输出和引导。

### 66 个入口太多，从哪里开始？

**路径 A** 适用于需要完整从零到一规划的新产品。如果只需验证一个具体需求，可以直接执行 `/pm-demand`；没有明确方向时，从 `/pm-brainstorm` 开始。只讨论时无需生成文档。

### 如何更新到最新版本？

```bash
# 一行命令更新
npx skills update

# 或各平台手动更新
/plugin update super-pm       # Claude Code
cd ~/.config/opencode/super-pm && git pull  # OpenCode
```

### 生成的文档保存在哪里？

全部保存在当前项目的 `docs/` 目录下，按模块分类（`01-需求调研/`、`02-方案设计/`、`03-增长迭代/`、`04-风控管理/`）。Markdown 格式，人类可读、可编辑。

### 可以在团队中使用吗？

可以。所有文档以 Markdown 文件形式保存，天然支持 Git 版本管理和团队协作。每个团队成员安装后共享同一套项目文档即可。

---

## 💡 平台运维

### 更新

| 方式 | 命令 |
|------|------|
| ⚡ 一行更新 | `npx skills update` |
| Claude Code | `/plugin update super-pm` |
| OpenCode | `cd ~/.config/opencode/super-pm && git pull` |
| Codex | `cd ~/.codex/super-pm && git pull` |
| Cursor | `cd ~/.cursor/super-pm && git pull` |

---

## 📚 文档

- [技能索引](./skills/INDEX.md) - 全部 66 个入口及依赖关系
- [Skill 模板](./skills/templates/subagent-skill-template.md) - Subagent 架构模板与最佳实践

---

## 🤝 贡献

欢迎贡献代码、报告Bug、提出建议！

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 提交 Pull Request

---

## 📄 许可证

本项目采用 MIT 许可证 - 详见 [LICENSE](LICENSE) 文件

---

**PM-Skills Team** © 2026
