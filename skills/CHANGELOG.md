# Changelog

All notable changes to this project will be documented in this file.

## [2.15.2] - 2026-12-29

### Fixed
- **安装包**：不再包含中文文件名的评测产出（`.gitattributes` export-ignore），修复 macOS `unzip` 解压 v2.15.1 时报错
- **发版 CI**：安装包中出现非 ASCII 文件名时停止发布

## [2.15.1] - 2026-12-29

### Fixed
- **pm-release**：负责人只写用户指定的人；未通过、未验证的项都列为闸门并在回复中逐条说明；自检内容不再写入用户文档
- **pm-retro**：跨多条记录的事件按起止日期写；负责人、时间、优先级未经用户说明写“待确认”；记录矛盾只陈述、不追加提问；目标归类推断须标注
- **pm-data**：指标须写明事件、关联字段和统计窗口；删除模板中无来源的行业数值与目标值
- **pm-prd-review**：清单增加术语定义检查；用户已说明范围时直接评审；结尾最多一个问题
- **pm-report**：缺失数据写“无数据”；注明各指标的日期范围；同期有活动且无对照组时不下因果结论

### Evals
- 新增 6 个场景（write-prd、pm-prd-review、pm-release、pm-report、pm-retro、pm-data），首轮 4/6，修复复测后 6/6；场景 44 → 50，合计 48/50

## [2.15.0] - 2026-12-29

### Added
- **pm-preview 画图**：`mermaid` 代码块直接渲染（mermaid 13.0.0 随技能提供，严格安全模式，仅在文档有图时加载）；语法有误时显示原文
- **CI `preview-install.yml`**：在没有 Node.js 的 Windows、Linux、Mac（各含 x64 与 ARM）上实测自动安装、访问和自动刷新

### Fixed
- **pm-preview 自动准备 Node.js**：Windows 上刚下载的文件被短暂占用时重试，不再直接失败

### Tests
- `npm test` 187 → 189（按需加载与严格模式、文件占用重试）

## [2.14.0] - 2026-12-23

### Added
- **pm-preview 自动准备 Node.js**（`scripts/ensure-node.sh`）：优先用电脑上已有的（18 以上，Linux 20 以上），没有才下载官方 v24.24.0 到 `~/.super-pm/`。固定 6 个平台的官方 SHA-256，nodejs.org 不通时换 npmmirror.com，不需要管理员权限，不改 PATH。失败时输出 `node-setup-failed` 和中文原因

### Changed
- **README 中英文重写**：按模块折叠，重要部分默认展开；新增四个模块的真实产出截图和实时预览动图
- **pm-preview**：首次使用先用一句话告知再自动准备；装不上时在聊天里直接展示文档

### Fixed
- Codex、Cursor、OpenCode 安装指南中过期的预览说明和技能数量

### Tests
- `npm test` 179 → 187（自动准备 Node、README 技能清单与链接、折叠结构）

## [2.13.0] - 2026-12-23

### Added
- **pm-proto 评审版原型（步骤 6c）**：单文件原型 + 可收起的需求说明（`references/html-prototype-review.md`）。标注绑定 PRD 编号、出处与已确认 / 待确认；状态切换在原型外；批注可复制回对话；生成前先列出 PRD 已写 / 未写的状态。与用户测试版分开
- `workflow-contract.json` 新增 `handoffLabels`（交接字段的中文说法）

### Changed
- 交接字段名只在内部使用，回复用户改用中文说法（13 个核心技能、根入口、start-super-pm、routing-card）
- 91 处选择题补上“其他（请手动输入）”，固定等级与数据列表除外
- **pm-acceptance**：可按评审版标注的编号查规则，但以 PRD 为准，“待确认”的标注不能当验收标准

### Fixed
- **发版 CI**：Release 已存在时补传 zip，不再因重名失败；新建时使用 `releases/<tag>.md`。已补传 v2.11.0、v2.11.1、v2.12.0 的 zip
- **pm-risk 事前验尸**：大象中的推断必须标“推断，待确认”
- pm-agile、pm-user-story、pm-growth 中 4 个文件未闭合的代码块

### Evals
- 新增 `risk-premortem-multiturn`（技能组 7/7，对照组不计路由 2/6，修复后复测 7/7）与 `proto-review-annotated`（8/8），场景 42 → 44，合计 42/44

### Tests
- `npm test` 171 → 179（新增 `proto-review`）

## [2.12.0] - 2026-12-22

### Added
- **pm-risk 事前验尸（模式 B）**：设定失败情境 → 用户列原因 + 素材中的候选原因 → 真问题 / 纸老虎 / 大象三类归位 → 真问题分级并配行动。不编造概率与金额，候选原因注明依据，纸老虎须写降级依据，大象不点名个人
- **pm-market 战略框架**：SWOT / PESTEL / 波特五力（`references/strategy-frameworks.md`）。外部因素各自写出处与访问日期，优势劣势只来自用户信息，结尾给出“所以呢”
- **pm-proto 可运行 HTML 原型（步骤 6b）**：先确认页面清单，再生成单文件自包含 HTML（`references/html-prototype.md`），标注“原型”、示例数据、表单不提交、页面对应需求编号
- **scripts/eval-extract.cjs**：评测记录整理脚本（运行前哈希、多轮切分、只取用户可见回复、网页工具 1000 字预览、`created/`、路径脱敏），附 `tests/eval-extract.test.cjs`

### Changed
- **plan-launch**：风险 → 合规 → 协作 → 敏捷交付 → 验收 → 上线；合规按适用性执行，未通过或未验证的核心验收标准是上线阻塞项；依赖预检同步为 6 个技能
- **瘦身**：22 个超过 300 行的 SKILL.md 把模板、话术、示例原文搬进 `references/`，规则留在主文件；删除 v1/v2 宣传对比表。脚本核对删除行均可在 references 找到，主文件引用的 178 个 references 文件全部存在
- **pm-selfcheck**：超长阈值 600 → 300 行，与 CLAUDE.md 一致
- 路由（根入口、start-super-pm、routing-card）、INDEX、README、llms.txt 同步三项新能力与新的上线链路

### Fixed
- **pm-market**：访问日期不能用发布日期代替，不写“同上”，仅看搜索摘要的需标注
- **pm-compliance**：不用官方时限自行换算剩余工作日、倒推能否赶上上线

### Evals
- 新增 5 个场景（事前验尸、SWOT、HTML 原型 2 轮、合规补问 2 轮、验收补证据 2 轮），场景 37 → 42。首轮 3/5，修复后定向复测通过，最新审阅 5/5；合计 40/42（`evals/results/2026-12-22-p1-upgrades/`）

### Tests
- `npm test` 161 → 171（新增 `skill-upgrades`、`eval-extract`）

## [2.11.1] - 2026-12-22

### Added
- **生命周期路由与技能交接**：`skills/_shared/workflow-contract.json` 成为生命周期阶段、状态词表、交接字段与核心技能契约的唯一来源。阶段只根据产物和证据推断，不是强制瀑布流；核心技能结束时输出统一交接字段（current_stage / handled_scope / confirmed_inputs / outputs_and_status / open_gaps / next_action）。交接说明写进各技能自身，单独安装也可用；新增 `tests/lifecycle-contract.test.cjs` 校验路由一致性

### Fixed
- **pm-preview**：路径含空字符（如 `/api/doc?path=a%00.md`）时，`realpathSync` 抛出的错误未被处理，导致预览服务进程退出。现在 `/api/doc` 返回 403，`/files/` 返回 404，并加回归测试。外部 PR #3（CWE-22）经审查确认现有路径检查本身正确，已说明后关闭
- **pm-compliance**：引用参考清单的事实须本次复核，未复核的不写文号和日期；只有实际打开的页面才写访问日期，仅看搜索结果的标“仅搜索摘要，未读原文”；只有本次实际尝试失败的访问才能写“被拦截”；聊天回复同样首尾声明“不是法律意见”；参考清单注明 miit.gov.cn 拒绝访问是编写时的情况

### Changed
- README / README.en 按生命周期路由与黄金路径重写并精简

### Evals
- v2.11.0 新增的 5 个场景首次运行，并做无技能对照（`evals/results/2026-12-22-new-skills-5/`）。技能组首轮 4/5，pm-compliance 修复两次、两轮定向复测后通过，最新审阅 5/5；全部场景合计 35/37。首轮不计路由，技能组 19/20、对照组 13/20

### Tests
- `npm test` 156 → 161

## [2.11.0] - 2026-12-10

### Added
- **pm-assumption**（需求洞察）：假设地图与验证实验。四类风险假设按“影响 × 证据强度”排序，低成本实验菜单；判据实验前写定，成功线 / 失败线分设，不编造行业基准；“说过”不等于“做过”；样本太小只作方向参考
- **pm-acceptance**（方案设计）：需求验收。对照 PRD 验收标准逐条核对，五种状态（已验证通过 / 代码已实现未运行验证 / 不符合 / 无法验证 / 标准不可验收）；读到代码不等于通过；无已验证通过或仍有未验证条目时不建议“可上线”；全程只读、不碰生产环境
- **pm-gtm**（增长迭代）：上市策略。首发细分市场、目标客户画像、信息屋、渠道组合、上市节奏、成功指标；B 端销售赋能；不编造渠道效果，不写绝对化用语，不建议刷量与虚假测评；与 pm-release 对齐日期
- **pm-sunset**（风控管理）：功能 / 产品下线。影响盘点、用户沟通与公告、数据与付费处理、时间线与回滚；公告不得把停服说成升级；法律事项一律“需法务确认”；删除数据须签字确认并留冷却期
- **pm-compliance**（风控管理）：中国大陆上线合规检查清单。按产品画像列出可能适用事项与关键路径，每条联网核实并附官方出处与访问日期；不写未核实的条款号、时限、罚款；不是法律意见。参考清单收录 2026-11-09 上线的互联网新技术新应用信息服务备案系统等近期变化

### Changed
- 路由：根入口、start-super-pm、routing-card 加入 5 个新技能；“上线前”场景先建议验收；“实验”区分上线前假设验证与上线后对照实验
- 边界：pm-demand、pm-abtest、pm-prd-review、pm-user-story、pm-release、pm-growth、pm-risk、pm-search、pm-ai-prd、pm-portfolio、pm-decision 的 Do NOT 指回新技能
- 计数：66 个可发现入口（53 核心 + 7 工具 + 6 工作流），各 README、INDEX、llms.txt、插件清单同步；修正 `.codex/INSTALL.md` 早已过时的技能数

### Tests
- 新增 `tests/lifecycle-skills.test.cjs`，覆盖 5 个技能的元数据、边界、写入门禁、一次一问与各自硬性规则；`npm test` 129 → 156
- 行为评测场景 32 → 37（每个新技能一个证据类场景，尚未真实运行）

## [2.10.3] - 2026-12-02

### Fixed（安装）
- **主插件只暴露 1 个技能**：Claude Code 只扫描技能目录第一层，而子技能位于 `skills/0X-模块/<技能>/`，从 Marketplace 安装 `super-pm` 后只有根入口可用。`plugin.json` 改为列出各模块目录，用 `claude plugin details super-pm` 实测安装后暴露 61 个技能
- **手动安装只暴露根入口**：把整个 `skills/` 链接成一个 `super-pm` 文件夹时，Claude Code（只扫一层）和 OpenCode（遇到根 `SKILL.md` 即停止）都只能发现根入口。新增 `scripts/link-skills.sh`，逐个技能链接为顶层目录；README 与 OpenCode / Cursor / Codex 安装指南改用该脚本，Windows 推荐 `npx skills add`
- **仓库地址错误**：安装命令和 star 徽章里的 `konglong87/super-pm` 在 GitHub 上不存在（404），改为 `konglong87/superPM`
- **hook 命令**：为 `${CLAUDE_PLUGIN_ROOT}` 加引号，避免路径含空格时失败

### Tests
- 新增 `tests/plugin-discovery.test.cjs`：按一层扫描规则核对主插件覆盖全部技能、链接脚本、hook 引号、安装文档地址与链接方式；`npm test` 125 → 129

## [2.10.2] - 2026-12-01

### Fixed
- **逐条标注来源**：pm-search、pm-deep-talk、pm-competitor 要求每条外部事实各自带来源和日期，不得整段共用一个日期、写"同上几篇"或把本次打开过的页面写成"日期未知"；pm-competitor 把这条写进建立基线的执行步骤，sources 增加 date 字段
- **如实标注访问**：只有本次实际打开过的页面才能写"访问日期"，只看过搜索结果的标"仅搜索摘要"
- **pm-deep-talk**：结尾只能有一个问句，并给出反例

### Evals
- 改进 4 个场景设计：3 个增加 `followUps` 多轮，`unrelated-docs-artifact` 改为显式 `/pm-docs`（均注明 `revisedAt`/`revisionNote`）
- 第 2–4 轮复测并独立审阅；按每个场景最新审阅为 **30/32**，剩余 2 个是竞品场景中个别事实缺来源

## [2.10.1] - 2026-11-30

### Fixed（来自 32 场景行为评测）
- **路由门禁**：说"想清楚了"不等于跳过脑暴（pm-demand 描述 + 根路由）；显式 `/pm-demand` 新产品时检查创意方案库并说明一次，不阻塞
- **来源与日期**：pm-search、pm-deep-talk 要求每条外部事实带来源和访问日期，对比表必须有"来源｜访问日期"列，降级搜索必须标注
- **pm-market**：要精确数字但无可信来源时不给精确值，改给区间和估算方法
- **pm-risk / plan-launch**：补回滚触发条件识别；已有上线文档不等于上线安全
- **pm-interview**：新增"总结已有访谈"模式，没有材料时不编造样本、引语或人数
- **pm-stakeholder**：用户转述的他人态度标"用户转述，待核对"；提示风险时同时给应对，正文不留空
- **一次一问**：41 个技能统一禁止用"另外/顺便"追加第二问

### Tests
- 新增 `tests/eval-fixes.test.cjs`；`npm test` 112 → 122
- 新增评测记录 `evals/results/2026-11-30-claude-subagent-32/`：32 场景独立 AI 审阅首轮 20/32，修复后回归合计 25/32，另含 8 场景无技能对照组

## [2.10.0] - 2026-11-30

### Added
- **`pm-meeting` — 会议准备与会议纪要**（04 风控管理）：会前生成议程；会后把原始记录、转写或零散笔记整理成决议、行动项（事项/负责人/截止时间/状态）、未决问题与风险，并识别新需求、需求变更、风险，建议交给 `pm-pool` / `pm-change` / `pm-risk`
  - 硬性规则：原文没有的负责人、截止时间、决议一律写"待确认"，不按发言多少认定负责人，不把"尽快"换算成日期；区分"已决定"与"讨论过未决定"
- **`pm-stakeholder` — 干系人对齐与汇报**（04 风控管理）：干系人地图（影响力 × 关注度）与沟通计划；周报、项目进展汇报、向上汇报、决策请示（结论先行，按受众调整详略）
  - 硬性规则：不编造进展、数据、日期或他人态度；坏消息不粉饰；计划类素材不当作进展证据；只产出草稿，由用户审定后自行发送
- 总入口 59 → 61（48 核心 + 7 工具 + 6 工作流），风控管理模块 5 → 7；路由卡片、根路由、评测场景（28 → 32）同步更新

## [2.9.0] - 2026-11-30

### Added
- **`pm-ai-prd` — AI 功能 PRD + 评测设计**（02 方案设计，总入口 58 → 59）：核心理念"评测即规格"，覆盖不用 AI 的基线对比、输入/输出规格、评测集（正例/边界/对抗样本）与评分方式、按严重级别分层的错误容忍度、人工兜底/降级/回滚、模型选型与成本估算框架、隐私合规、上线后监控
  - 硬性规则：无真实评测数据时不写任何准确率、成本、延迟数值，阈值一律标"建议值，待基线测试校准"；不推荐具体厂商
  - 与 `pm-docs`（普通 PRD）、`pm-prd-review`（文档评审）、`pm-evidence-audit`（来源核对）明确分工，已接入路由卡片、根路由与评测场景（25 → 28）

### Changed
- **技能瘦身**：13 个超过 600 行的技能改为渐进披露，长模板、示例与框架细节原样迁入各自的 `references/`，SKILL.md 全部 ≤300 行（如 `pm-brand-motion` 842 → 299、`pm-business-model` 643 → 149）；`pm-selfcheck` 的 oversized 由 13 降为 0
- **中文触发词**：6 条工作流、职业发展 3 个技能、`prompt-pe`、`start-super-pm` 的 description 补充中文用途、触发短语与 `Do NOT use when` 边界；`prompt-pe` 仅在明确处理提示词时触发

## [2.8.2] - 2026-11-30

### Fixed
- **发布流水线恢复**：`bump-version.sh` 使用的 macOS 专用 `sed -i ''` 在 GitHub Actions（Ubuntu）上失败，导致自 2026-09-27 起 CI 全部失败、v2.7.0 / v2.8.0 / v2.8.1 推送 tag 后未自动生成 Release。改用 `-i.bak` 并清理备份，补充静态回归测试
- 本版本内容与 2.8.1 相同（hook 修复与路由补全），按"历史 tag 不得覆盖"规则以新版本号发布，以获得带 zip 资产的 GitHub Release

## [2.8.1] - 2026-11-30

### Fixed
- **SessionStart hook 恢复输出**：此前清理注释代码时误删了注入与 JSON 输出逻辑，插件安装用户的会话拿不到路由卡片、`PM-CLAUDE.md` 配置与进度提示。现已恢复，并改为真实换行、单次转义
- `PM-CLAUDE.md` 中的控制字符（如终端粘贴的 ANSI 转义）不再导致 hook 输出非法 JSON
- `PM-CLAUDE.md` 读取上限 20000 字节并提示截断，避免超大文件卡住会话启动
- 进度提示改为"已有产物目录"，不再把目录存在当作阶段完成

### Changed
- `routing-card.md` 补充 `pm-competitor`、`pm-interview`、`pm-geo`、`pm-okr`、职业发展三技能与 `steve-jobs-perspective` 路由
- 根路由新增「场景7：专项任务直达」，竞品监控、用户访谈、GEO、OKR、PRD 评审、职业发展请求不再被归入新产品规划
- 修正 `README.en.md` 技能数、`skills/README.md` 技能清单、`llms.txt` 依赖说明

### Tests
- 新增 `tests/session-hook.test.cjs`：覆盖 Claude Code / Cursor 输出格式、配置注入、控制字符与超大配置

## [2.8.0] - 2026-10-24

### Added
- `pm-deep-talk` — 深度决策对话（01 需求洞察）：针对已有具体方案梳理目标、证据、限制与取舍；与 `pm-brainstorm` 区分，按需组合
- `prompt-pe` — 提示词具象化增强（辅助工具）：澄清模糊需求、补全实体术语并生成结构化提示词；独立使用，不接入默认路由

### Changed
- README 补充 Codex App 支持说明，明确 brainstorm 与 deep-talk 的使用路径

## [2.7.0] - 2026-09-27

### Added
- 六个可独立安装的工作流入口，带完整依赖安装命令的预检
- `pm-evidence-audit` — 证据审计，区分有来源、无来源与待验证的主张
- Agent 行为评测场景，区分自评与独立审阅

### Fixed
- 新产品需求路由尊重头脑风暴门禁；只讨论时不自动写文件，Preamble 不再创建目录
- 无 Reach/Effort 数据时不再为占位需求生成精确 RICE 分数
- 文档预览改用本地渲染与净化依赖，补上路径和静态资源安全回归
- 版本同步覆盖根包、Claude/Cursor 插件、marketplace 全部条目与六个模块插件

> 详见 `releases/v2.7.0.md`。

## [2.6.2] - 2026-07-30

### Added
- **06-experts 专家视角模块** — 首个专家技能 `steve-jobs-perspective`（乔布斯思维与表达DNA）
- 技能总数 45 → 46（41 核心 + 5 工具）
- 中度适配：新增「对话模式 / 思维碰撞循环」「学习内化引导」「与 superPM 配合」三块，支持用户以乔布斯视角持续对话、碰撞灵感、内化思考
- 补 `allowed-tools`、修源文件悬空引用 `references/research/`

### Changed
- `skills/SKILL.md` 根入口与 `start-super-pm` 路由新增「视角/顾问类」触发，自然语言请求直达本技能（不走 brainstorm 前置门禁）
- `INDEX.md` / `README.md` / `skills/README.md` / `llms.txt` / `package.json` 计数与版本号同步为 46 / v2.6.2

> 注：pm-skills（方法论）、lenny-skills（实战智慧）作为「专家 / 方法论 / 智慧」统一容器的后续候选，本期未合并。

## [2.6.1] - 2026-07-30

### Changed
- P0 优化：全包子技能 Preamble 去重（`check-update.sh` 调用路径修正 + 版本打印收归脚本），42 个子技能 SKILL.md 批量精简；`pm-selfcheck`/`super-pm-upgrade` 功能代码不受影响

## [2.6.0] - 2026-07-30

### Added
- **新增 5 个技能（总数 40 → 45，35+5 → 40+5）**：
  - `pm-geo` — GEO / AI 搜索优化（03 增长迭代）：提升产品在 ChatGPT/Perplexity/AI Overviews 等生成式引擎的可见性与被推荐率
  - `pm-competitor` — 竞品监控（01 需求洞察）：持续追踪竞品动态、建立基线、异动预警与监控月报（与 pm-market 一次性研究区分）
  - `pm-prd-review` — PRD/BRD/MRD 评审（02 方案设计）：六维清单把关文档质量，开发前评审（与 pm-docs 生成区分）
  - `pm-interview` — 用户访谈（01 需求洞察）：一手定性研究的设计、提纲、招募与执行指引（与 pm-demand 案头调研区分）
  - `pm-okr` — OKR 目标管理（03 增长迭代）：目标拆解、对齐地图与复盘节奏（与 pm-iteration 执行排期区分）
- 全部新技能遵循 v2 subagent 架构与跨 Agent 兜底规则，搜索类技能沿用 AnySearch → Exa MCP → WebSearch 优先级

### Changed
- `start-super-pm` 路由新增 5 个技能的触发信号与关键词
- `skills/SKILL.md` 根入口关键词表增补 GEO/竞品监控/PRD评审/用户访谈/OKR
- `INDEX.md` 计数与依赖图更新、更新日期同步
- `README.md` / `llms.txt` / `package.json` 模块计数与版本号同步为 45 / v2.6.0

## [2.5.0] - 2026-07

### Added
- **pm-selfcheck 健康自检工具** — 元数据完整性、体积、文档路径、搜索依赖、跨 Agent 兜底覆盖率五项检测
- 技能总数扩展至 **40**（35 核心 + 5 工具）

### Changed
- **全文档版本与计数口径统一**：README / llms.txt / package.json / INDEX / skills/README.md 一致为 40 个技能（35 核心 + 5 工具），修正此前 37/39 混用
- **super-pm-upgrade 版本历史**补全至 v2.5.0（原停留在 v2.0.0「计划中」）
- **pm-selfcheck 修复 VERSION 检测路径**：原先向上查找两级父目录，会误判每个子技能目录「缺失 VERSION」；改为向上查找技能包根目录，并移除对固定安装路径 `~/.claude/skills/super-pm` 的硬编码依赖

> 注：2.4.x 中间版本的详细变更见 git 提交历史。

## [2.3.2] - 2026-06-09

### Fixed
- pm-funnel 前置文档路径修复：`01-需求洞察` → `01-需求调研`，修复前置检查永远失败的问题

## [2.3.0] - 2026-05-31

### Added
- 黄金路径主线引导：README 和根 SKILL.md 新增三条主线路径（新产品从零到一、优化增长、战略决策），降低 37 技能认知负担
- check-update.sh 5秒超时机制：git fetch 后台执行 + 超时轮询，防止网络卡顿阻塞会话启动

### Fixed
- README 版本历史去重（移除重复的 v2.2.0 计划中条目）
- README 核心技能标题从"34个"修正为"37个"

## [2.2.0] - 2026-05-31

### Added
- pm-brainstorm v2.2.1 灵感火花 4 维搜索，subagent 并行架构
- check-update 自动更新检测，所有 skill 会话首执行静默检查

### Changed
- 32 个核心技能全面升级至 v2.0.0+，采用 subagent 并行架构
- Token 使用量平均节省 80%+
- 执行速度提升 2-4x
- 版本体系统一：VERSION、package.json、plugin.json、skills/VERSION 全部对齐
- 产品策略模块 5 个技能升级至 v2.0.0+

## [2.1.0] - 2026-05-20

### Added
- 产品策略模块新增：pm-portfolio、pm-resource、pm-decision
- 技能总数扩展至 37

### Changed
- pm-funnel、pm-business-model、pm-position 升级至 v2 架构

## [2.0.0] - 2026-04

### Changed
- Subagent 并行架构全面升级
- 所有核心技能迁移至 v2 格式
- Token 大幅优化

## [1.1.0] - 2026-03

### Added
- 灵感火花激发模式（pm-brainstorm）
- 技能扩展至 27+

## [1.0.0] - 2026-03-25

### Added
- 🎉 Initial release
- ✨ 27 core skills for product managers
- 📚 Demand insight module (8 skills)
- 🎨 Solution design module (7 skills)
- 📈 Growth iteration module (7 skills)
- 🛡️ Risk management module (5 skills)
- 🔧 Upgrade tool skill
- 📖 Complete design documentation

### Features
- Keyword-triggered entry point
- Workflow recommendation engine
- Risk-first validation in demand research
- MCP-prioritized web search
- Markdown-based data flow
- Comprehensive fallback mechanisms