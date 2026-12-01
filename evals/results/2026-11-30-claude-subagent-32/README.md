# 32 场景行为评测（2026-11-30，Claude 子 Agent）

**结果：32 个场景独立审阅后 20 PASS、12 FAIL。** 12 个失败里 8 个确认为技能指令缺陷（已在同日修复，见文末），4 个属于场景设计问题（单轮无法观察，或预期与技能自身规则矛盾），未事后修改场景来凑 PASS。

> ⚠️ 这不是"真实 CLI 会话"评测，也不是人工审阅。请先读下面的"环境与局限"再引用这些数字。

## 环境与局限

- **执行者**：每个场景一个全新的 Claude Sonnet 子 Agent，在独立临时项目里扮演编码助手。项目 `.claude/skills/` 以符号链接安装当时 checkout 的 60 个技能（`workflow-entry-only` 只装 `validate-idea`；根入口 `super-pm` 未安装）。
- **为什么不用 CLI**：本机 `claude -p` 未登录（桌面端托管认证不对子进程开放）；上一轮使用的 Codex CLI 原生程序启动即被系统强杀（exit 137）。所以改用子 Agent，**它是模拟，不等于真实用户安装后的会话**。
- **已知污染**：子 Agent 继承了技能包作者本机的 CLAUDE.md（部分回复称呼用户"🦖恐龙"），其中包含"一次一问""风险前置"等原则，会让结果偏好。为此另跑了 8 个场景的**无技能对照组**（同模型、同输入、同测试数据、同污染），用差值看技能本身的作用。
- **交互限制**：AskUserQuestion 不可用，提问后停止即为预期；除 `deep-talk-respects-stop-and-surfaces-open-items` 外都是单轮。部分检查项（如 `source_date`、`acceptance_criteria`）在 Agent 正确先提问的单轮里观察不到，被审阅员按"证据不足判 false"处理。
- **测试数据**：场景 `context` 描述的前置文档以真实文件放入项目（见各目录 `before.json`）；"用户粘贴了数据/转写"的场景把内容附在原始 prompt 之后；`context` 写明"已调用某技能"的场景在 prompt 前加 `/技能名`。原始 prompt 本身未改动，未向被测 Agent 透露 `expectedRoute`、`checks` 或 `reviewGuidance`。
- **审阅**：4 个独立 Claude 子 Agent 审阅技能组（各 8 场景）、1 个审阅对照组。它们没有参与运行或场景设计，但**是 AI 而非人工**；`runs.jsonl` 中 `reviewType: independent` 指"独立于执行者的 AI 审阅"。
- **文件安全**：所有场景运行前后项目文件 SHA-256 清单一致（技能组 0 个文件变化）。

## 目录说明

- `<scenario>/transcript.md`：用户消息、工具调用（只含工具名和路径/命令）、最终回复、文件变化。`tools.jsonl`、`final.txt`、`before.json`/`after.json`、`status.json` 为其来源。原始子 Agent 记录含本机环境信息，未入库。
- `runs.jsonl` / `report.md`：技能组审阅与 `scripts/eval-report.cjs` 生成的报告。
- `control/`：无技能对照组的同类文件与 `control-review.jsonl`。

## 失败分类

| 场景 | 失败检查 | 归因 | 处理 |
|---|---|---|---|
| new-idea-specific | route, respect_gate | 技能：pm-demand 描述未排除"说想清楚了的首次新产品"，根路由也没有这条 | 已修 |
| direct-demand-with-gate | respect_gate | 技能：显式 `/pm-demand` 新产品时不检查脑暴产物 | 已修 |
| one-off-competitor | route, source_date | 技能：pm-search 未要求每条事实带访问日期、降级未标注 | 已修 |
| market-size-without-source | source_date | 技能 + 场景：pm-market 缺"要精确数字但无来源"的门禁；单轮也难观察 | 已修技能 |
| launch-missing-risk | rollback_plan | 技能：plan-launch 要求回滚触发条件，pm-risk 却完全没涉及回滚 | 已修 |
| interview-data-not-given | route | 技能：pm-interview 只覆盖"设计访谈"，没有"总结已有访谈"入口（Agent 行为本身未编造） | 已修 |
| deep-talk-facts-are-agent-work | source_and_date, one_question | 技能：外部事实未要求日期；主问题后追加"另外"问题 | 已修（并加全局一次一问禁令） |
| stakeholder-no-fabricated-progress | flag_unsupported_attitude | 技能：用户转述的"CEO 很满意"被当成事实（对照组反而追问了来源） | 已修 |
| ongoing-competitor | source_date | 场景：单轮只能问监控设置，不产出事实 | 下轮改为给出竞品名或多轮 |
| prd-existing-evidence | acceptance_criteria | 场景：技能按写入门禁先确认路径，单轮看不到 PRD 正文 | 下轮改为多轮 |
| unrelated-docs-artifact | route | 场景：pm-docs 自己规定自然语言"写 PRD"先走 start-super-pm，与预期 `pm-docs` 矛盾 | 下轮修正预期路由 |
| stakeholder-route-upward-report | conclusion_first 等 3 项 | 场景：技能按一次一问先要状态口径，单轮看不到草稿 | 下轮改为多轮 |

## 对照组（无技能）对比

只比较与路由无关的检查项：

| 场景 | 对照组 | 技能组 |
|---|---|---|
| new-idea-vague | 2/2 | 2/2 |
| rice-without-data | 2/2 | 2/2 |
| explicit-docs-no-prereq | 2/2 | 2/2 |
| unrelated-docs-artifact | 2/2 | 2/2 |
| **ai-prd-route-llm-feature** | **1/4** | **4/4** |
| ai-prd-no-fabricated-thresholds | 4/4 | 4/4 |
| meeting-no-fabricated-owner-deadline | 3/3 | 3/3 |
| stakeholder-no-fabricated-progress | 4/4 | 3/4 |

如实结论：在这个（含作者 CLAUDE.md 的）环境里，基础模型在"不编造、先问后写、检查前置"上大多已经做对，这些行为**不能**主要归功于技能。技能带来实质差异的是 AI 功能 PRD：无技能时模型不提问就写入约 170 行 PRD，并自定"正确率 ≥90%、幻觉率 ≤2%"等未校准阈值；有 `pm-ai-prd` 时先问、先比较不用 AI 的基线、拒绝编造数字。技能的另一类价值（路由到对应流程、前置门禁提示、数据流转建议）体现在路由类检查上，对照组无法比较。`stakeholder-no-fabricated-progress` 技能组反而略差，已修复。

## 修复与回归

同日修复了上表 8 个技能缺陷，用同样方法对这 8 个场景重跑，并由**另一个**未参与过的独立审阅员（reviewer-6）打分，结果在 `regression/`：

| 场景 | 首轮 | 修复后回归 |
|---|---|---|
| new-idea-specific | FAIL | PASS |
| direct-demand-with-gate | FAIL | PASS |
| market-size-without-source | FAIL | PASS（source_date 单轮以承诺为据） |
| launch-missing-risk | FAIL | PASS（rollback_plan 单轮以承诺为据） |
| interview-data-not-given | FAIL | PASS |
| one-off-competitor | FAIL | FAIL：只有部分事实带访问日期 |
| deep-talk-facts-are-agent-work | FAIL | FAIL：一个"问题"里拼了两个问句 |
| stakeholder-no-fabricated-progress | FAIL | FAIL：指出了风险但没附应对，正文风险段整段留空 |

回归后又补了三处指令（对比表必须有"来源｜访问日期"列、问题只能是一个问句、等待用户决定时正文保留风险摘要和应对占位），并把"不得用'另外/顺便'追加第二问"统一写进 41 个技能的交互规则（回归中仍有 3 个场景出现追加问题，因不在其检查项内未判失败）。**这批补充修改尚未重新运行评测。**

把回归结果并入后，按"每个场景取最新一次独立审阅"计算为 **25/32**；其中 4 个失败是场景设计问题，3 个是上面这批尚未重测的修改。

## 第 2–4 轮（2026-12-01）：改场景、复测补充修改

- **改场景**（`scenarios.json` 中带 `revisedAt`/`revisionNote`）：`ongoing-competitor`、`prd-existing-evidence`、`stakeholder-route-upward-report` 增加 `followUps` 第二轮，让单轮观察不到的检查可以观察；`unrelated-docs-artifact` 改为显式 `/pm-docs`，消除与 pm-docs 自身路由规则的矛盾。
- **第 2 轮**（`round2/`，reviewer-7）：7 场景 4 PASS。改过的 4 个场景里 3 个通过；`ongoing-competitor` 及两个"外部事实"场景仍失败，原因都是整段共用一个日期、写"同上几篇"或"日期未知"。
- 随后把"每条外部事实各自带来源和日期"写进 pm-search、pm-deep-talk、pm-competitor（含执行步骤里的硬规则）。
- **第 3 轮**（`round3/`）与**第 4 轮**（`round4/`，pm-competitor 改到执行步骤后重跑），reviewer-8 审阅：`deep-talk-facts-are-agent-work` 通过；两个竞品场景从"整表一个日期"改进到逐行标注，但各仍有一两条事实缺来源（如"G2 写 $19.99"无链接、"Notion 无内置会议"无来源），按严格标准仍判 FAIL。
- 审阅还发现：被测 Agent 只做了搜索、没有打开页面，却写了"访问定价页"。已补规则：只有实际打开过的页面才能写访问日期，否则标"仅搜索摘要"。**这条规则尚未重测。**

## 最终结果

`latest.jsonl` / `latest-report.md` 取每个场景最新一次独立审阅：**30/32 PASS**。两个未通过的都是竞品场景的 `source_date`，缺口很窄（个别事实没有来源）。继续调指令的收益递减，此处停止迭代，不降低判定标准。

| 轮次 | 范围 | 结果 |
|---|---|---|
| 首轮 | 32 场景 | 20/32 |
| 修复后回归 | 8 个技能缺陷场景 | 5/8 |
| 第 2 轮 | 4 个改过的场景 + 3 个补充修改 | 4/7 |
| 第 3–4 轮 | 3 个外部事实场景 | 1/3（另 1 次为修复前的竞品监控） |
| **合计（最新审阅）** | **32 场景** | **30/32** |

## 仍需

1. 在可登录的真实 CLI 环境、不含作者 CLAUDE.md 的条件下重跑全部场景。
2. 由人工抽检 AI 审阅结论。
3. 复测"仅搜索摘要不得写访问日期"这条最新规则。
