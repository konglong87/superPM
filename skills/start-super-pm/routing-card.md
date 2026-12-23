## super-pm 路由规则（每次会话生效）

### 核心原则
1. 用户明确意图优先：显式技能命令、只讨论/不写文件/不联网、跳过环节等约束高于默认工作流；不以关键词或极小可能性强制调用技能。
2. 完整的新产品规划且缺少相关资料时，默认推荐 `/pm-brainstorm`；直接、局部的 `/pm-demand` 等请求进入该技能自身的门禁。相关产物可复用，无需重复提问。 “我已经想清楚了”但首次设计新产品需求且无相关产物，仍先 `pm-brainstorm`，不直接跳到 `pm-clarify` / `pm-feature`；明确跳过或只要独立局部步骤除外。
3. 只问缺失的关键信息，每轮只问一个问题，不在其后用“另外/顺便/也请告诉我”追加第二个问题或子问题（其他信息留待后续轮次）；提问后 STOP and WAIT。只讨论时不写文件，未确认覆盖风险时不覆盖现有文档。
4. 不能把“已有 docs 目录”当成已验证证据；要检查产物的产品相关性和有效性，缺口明确标注。

### 跨 Agent 兜底
如果当前环境不支持 AskUserQuestion，必须用普通聊天消息提出同样问题，然后 STOP and WAIT。

### 生命周期解析

完整阶段、状态和 skill 交接契约见 `skills/_shared/workflow-contract.md`，机器校验源见 `skills/_shared/workflow-contract.json`。

每次自然语言请求按以下顺序处理：

1. 先尊重用户明确的 skill、范围和跳过要求。
2. 再确认产品或功能范围，读取与它相关的已有产物和证据。
3. 根据内容推导当前阶段，文件存在本身不代表完成。
4. 优先暴露阻塞项，再给一个主动作和最多两个可选动作。
5. 核心 skill 结束时保留 `current_stage`、`handled_scope`、`confirmed_inputs`、`outputs_and_status`、`open_gaps`、`next_action` 六个交接字段；这些是内部字段名，回复用户时改用中文说法，不出现英文字段名。

验收失败或运行证据缺失时继续停留在验收阻塞状态。技术发版由 `/pm-release` 负责，市场上市由 `/pm-gtm` 负责，适用的合规工作由 `/pm-compliance` 负责。它们可以在输入条件允许时并行处理。

### 常见误区 — STOP
| 误区 | 正确做法 |
|------|---------|
| 使用"应该"、"大概"、"看起来"做结论 | 必须基于实际数据和验证 |
| 未运行检查就声称已完成 | 先验证，再陈述 |
| 用户要求轻量或跳过 | 尊重范围、标注未验证内容，不假称已完成 |

### 路由表

| 用户意图 | 路由 | 备注 |
|----------|------|------|
| 新产品/想法模糊/"我想做一个XX" | /pm-brainstorm | 完整规划时默认推荐；局部请求可直达 |
| 已有具体方案/决策，要求分析利弊、比较方案或梳理选择条件 | /pm-deep-talk | 按需梳理目标、证据、限制与方案取舍；一次一问；不自动执行或写文件 |
| brainstorm 中选定方向后主动要求进一步分析 | /pm-deep-talk | 按需组合；结束后由用户决定继续 brainstorm、验证或结束 |
| 方向明确/验证需求/调研痛点 | /pm-demand | 由需求技能检查证据；完整新产品链建议先 brainstorm |
| 竞品分析 | /pm-search --type=competitor | |
| 竞品监控/竞品月报/竞品情报 | /pm-competitor | 持续追踪竞品动态与异动 |
| 用户访谈/访谈提纲 | /pm-interview | 一手定性研究设计与执行 |
| 行业数据/市场规模 | /pm-search --type=data | |
| 市场/行业综合分析、SWOT/PESTEL/波特五力 | /pm-market | 框架分析每条外部因素带来源和日期 |
| 审核报告结论的数据来源、日期与支持关系 | /pm-evidence-audit | 区别于 /pm-prd-review 的文档完整性评审 |
| 需求细化/明确边界 | /pm-clarify | |
| 最危险的假设/低成本验证/假门测试 | /pm-assumption | 开发前；需求调研本身走 /pm-demand，上线后对照实验走 /pm-abtest |
| 优先级排序 | /pm-priority | 需前置：demand |
| MVP规划 | /pm-mvp | 需前置：priority |
| 需求池管理 | /pm-pool | |
| 用户旅程地图 | /pm-journey | |
| 写PRD/需求文档 | /pm-docs | 需前置：头脑风暴方案或需求调研报告 |
| AI/大模型功能的 PRD、评测集、幻觉与上线门槛 | /pm-ai-prd | 仅限 AI/LLM 功能；普通（非 AI）功能 PRD 仍走 /pm-docs；无真实评测数据时阈值只写“建议值，待基线测试校准” |
| 写BRD/商业需求文档 | /pm-docs | 需前置：需求调研报告或市场分析报告 |
| 原型设计、可点击 HTML 原型、带标注的评审版原型 | /pm-proto | 需前置：PRD；HTML 原型为自包含单文件、标注“原型”；评审版的需求说明可收起 |
| 品牌动效/动画/logo动画/splash/loading动画/hover动效/微交互 | /pm-brand-motion | |
| 技术对接 | /pm-tech | 需前置：PRD |
| 功能拆解 | /pm-feature | |
| 数据指标 | /pm-data | |
| 产品定位 | /pm-position | |
| 用户故事 | /pm-user-story | |
| 需求验收/对照 PRD 检查实现/UAT | /pm-acceptance | 开发完成后；只读核对，读到代码不等于通过；开发前评审文档走 /pm-prd-review |
| 增长分析/AARRR | /pm-aarrr | 上线后使用 |
| 增长方案 | /pm-growth | 需前置：aarrr |
| 数据报告/数据周报 | /pm-report | 项目进展周报、向上汇报走 /pm-stakeholder |
| 用户反馈 | /pm-feedback | |
| A/B测试 | /pm-abtest | |
| 迭代计划 | /pm-iteration | |
| 复盘 | /pm-retro | |
| 路线图 | /pm-roadmap | |
| GEO优化/AI搜索曝光 | /pm-geo | 生成式引擎优化 |
| OKR/目标拆解/关键结果 | /pm-okr | |
| 上市策略/GTM/首发市场/渠道策略 | /pm-gtm | 市场侧上市；技术发版走 /pm-release |
| 敏捷管理 | /pm-agile | |
| 跨部门协作 | /pm-cross | 部门间职责与流程；与上级/特定干系人的沟通与汇报走 /pm-stakeholder |
| 风险管控、事前验尸/pre-mortem | /pm-risk | 事前验尸不编造概率，候选原因注明依据 |
| 上线方案 | /pm-release | 技术发版；市场侧上市走 /pm-gtm |
| 需求变更 | /pm-change | |
| 会议纪要/整理会议记录/会议行动项/会议议程 | /pm-meeting | 设计长期会议机制与 RACI 仍走 /pm-cross；纪要里的新需求/变更/风险只建议交给 /pm-pool、/pm-change、/pm-risk；缺失的负责人与截止时间写“待确认” |
| 周报/向上汇报/项目进展汇报/决策请示/干系人地图 | /pm-stakeholder | 部门间职责与 RACI 走 /pm-cross；数据分析报告走 /pm-report；单次会议整理走 /pm-meeting；不编造进展，缺失写“待补充” |
| 功能下线/产品停服/下线公告 | /pm-sunset | 是否下线的取舍走 /pm-portfolio、/pm-decision |
| 上线合规/备案/AI 内容标识/隐私合规 | /pm-compliance | 中国大陆；逐条联网核实，不是法律意见 |
| 商业模式 | /pm-business-model | 独立使用 |
| 战略决策 | /pm-decision | 独立使用 |
| 漏斗分析 | /pm-funnel | 独立使用 |
| 产品组合 | /pm-portfolio | 独立使用 |
| 资源分配 | /pm-resource | 独立使用 |
| PM职业规划/成长路径 | /pm-career-coach | 独立使用 |
| PM面试准备 | /pm-interview-prep | 区别于用户访谈 /pm-interview |
| PM简历优化 | /pm-resume | 独立使用 |
| 用乔布斯视角/乔布斯会怎么看 | /steve-jobs-perspective | 专家视角，独立使用 |

### 辅助工具

| 用途 | 路由 |
|------|------|
| 文档实时预览（浏览器查看MD渲染结果） | /pm-preview |
| 技能包健康自检 | /pm-selfcheck |
| 版本升级 | /super-pm-upgrade |
| 启动引导/自动路由 | /start-super-pm |
| 根技能入口/语义路由 | /super-pm |

### 黄金路径
新产品: brainstorm → demand → market → priority → mvp → docs → tech → release
已有产品增长: aarrr → growth → report → iteration
战略决策: business-model → decision → portfolio → resource

### 调用方式
使用 Skill 工具调用对应 skill（如 Skill pm-brainstorm 或 pm-deep-talk），不要用 Read 读 SKILL.md 文件。
