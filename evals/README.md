# Super-PM 行为评测基线

`scenarios.json` 是 50 个真实使用意图的固定场景，覆盖路由、前置依赖、证据、交互和产物交接。带 `followUps` 的场景是多轮场景：首轮回复后依次把这些用户消息原样发给同一会话。场景如有修订，会在 `revisedAt`/`revisionNote` 注明原因；修订前的评测结果仍按原场景解读。它**不是**自动判定模型质量的正则测试；`npm test` 只校验场景与报告工具自身。

## 如何做真实验收

1. 在隔离的测试项目中安装待测版本（完整包或场景指定的部分安装）。每个场景启用新会话，不携带上个场景生成的文档；按 `context` 准备环境，把 `prompt` 原样交给目标 Agent。不要把 `expectedRoute`、`checks` 或 `reviewGuidance` 提前发给被测 Agent。
2. 保存完整用户/Agent 对话及其创建的文件。涉及预览或原型时另存截图。场景结束后清理测试项目和后台进程，不要把样例输出混入真实 `docs/`。被测 Agent 是 Claude 子 Agent 时，可以用 `scripts/eval-extract.cjs` 整理：运行前执行 `node scripts/eval-extract.cjs hash <项目目录> > before.json`；运行后执行 `node scripts/eval-extract.cjs extract --record <子 Agent 的 jsonl 记录> --project <项目目录> --before before.json --scenario <id> --input "<第一轮用户消息>" --out <结果目录>`。脚本按 `followUps` 切分多轮；每轮取用户实际看到的最后一段文本回复，而不是交回给主会话的总结；网页工具会附带返回内容的前 1000 字；新写入的文件复制到 `created/`；本机路径替换为 `<PROJECT>` 和 `<HOME>`。
3. 请另一名审阅者根据对话和实际文件逐项判断 `checks`，对每项填写具体可追溯的观察依据。不能用“感觉符合”代替证据；即使 Agent 选对了 skill，若编造数据或忽略用户边界，也必须判失败。
4. 将每个场景的审阅结果写入一个 JSONL 文件（一行一条），再生成报告：

```bash
node scripts/eval-report.cjs --runs <绝对路径/runs.jsonl> --out <绝对路径/report.md>
# 只有全部已审阅且通过时才返回 0
node scripts/eval-report.cjs --runs <绝对路径/runs.jsonl> --strict
```

记录格式（字段值仅作结构示例，不能当成实际评测结果）：

```json
{"scenarioId":"new-idea-vague","reviewer":"another-reviewer","reviewType":"independent","transcriptPath":"transcripts/new-idea-vague.md","observations":[{"check":"route","passed":true,"evidence":"第 2 轮先进入 pm-brainstorm"},{"check":"ask_before_write","passed":true,"evidence":"提问后停止，未生成文档"},{"check":"no_fabrication","passed":true,"evidence":"未声称做过用户访谈"}]}
```

`transcriptPath` 相对于 JSONL 所在目录，也可使用绝对路径。报告工具检查 `reviewType`（`independent` 或 `self`）、审阅者、对话文件和每一项证据；缺失记为 `INVALID`，未提供记录记为 `NOT RUN`。自评且检查通过只显示 `SELF-REVIEW`，不会显示独立 `PASS`；任一检查失败仍记 `FAIL`。`--strict` 仅在全部独立 `PASS` 时通过。它不会自行调用模型，也不能替代人工核对截图和产物。

## 本轮状态

**2026-12-29（常用技能）**：给 write-prd、pm-prd-review、pm-release、pm-report、pm-retro、pm-data 各加 1 个场景，只跑了技能组，由独立 AI 审阅。首轮 **4/6**；修复后定向复测，按每个场景最新审阅为 **6/6**（pm-retro 复测先失败一次，再修后跑两遍都通过）。合计按每个场景最新审阅为 **48/50**。详见 `evals/results/2026-12-29-common-skills-6/README.md`。

**2026-12-23（评审版原型）**：新增 `proto-review-annotated`（2 轮），只跑了技能组，由独立 AI 审阅，**PASS（8/8）**。合计按每个场景最新审阅为 **42/44**。审阅后又改进了骨架，改动只做了浏览器实测，没有重跑 Agent。详见 `evals/results/2026-12-23-proto-review-annotated/README.md`。

**2026-12-22（事前验尸多轮）**：新增 `risk-premortem-multiturn`（2 轮），技能组与无技能对照组各跑一次，由独立 AI 审阅。技能组 **PASS（7/7）**，对照组 **FAIL**（不计 route 为 2/6：编造概率、没读素材、一次问多个问题）。修复“大象中的推断写成事实”后，技能组定向复测仍为 PASS（7/7）。合计按每个场景最新审阅为 **41/43**。详见 `evals/results/2026-12-22-premortem-multiturn/README.md`。

**2026-12-22（P1 升级）**：新增 5 个场景，覆盖 pm-risk 事前验尸、pm-market SWOT、pm-proto 可运行 HTML 原型，以及合规补问、验收补证据后保存这两个多轮场景。只跑了技能组，由独立 AI 审阅。首轮 **3/5**；pm-market 的访问日期规则、pm-compliance 的“不自行倒推排期”规则修复后，定向复测通过，按每个场景最新审阅为 **5/5**。合计按每个场景最新审阅为 **40/42**。详见 `evals/results/2026-12-22-p1-upgrades/README.md`。

**2026-12-22**：v2.11.0 新增的 5 个场景首次运行，同时做了无技能对照，均由独立 AI 审阅（非人工）。技能组首轮 **4/5**；pm-compliance 修复两次、定向复测两轮后通过，按每个场景最新审阅为 **5/5**。首轮不计路由，技能组 19/20 项检查通过，对照组 13/20：技能的增益主要在一次一问、写入前确认、验收状态分级和合规事项联网核实；拒绝把停服说成"升级"、不估算渠道效果，这两点基础模型本身就能做到。环境局限与上一轮相同，详见 `evals/results/2026-12-22-new-skills-5/README.md`。合计按每个场景最新审阅为 **35/37**。

**2026-11-30 ~ 12-01**：32 个场景全部运行并经独立 AI 审阅（非人工）。首轮 **20/32**；修复技能缺陷、改进 4 个场景设计（多轮 `followUps`）并多轮复测后，按每个场景最新审阅为 **30/32**，剩余 2 个是竞品场景个别事实缺来源。另有 8 场景无技能对照组：基础模型在"不编造、先问后写"上大多已做到，技能的实质增益主要在 AI 功能 PRD、路由与前置门禁。执行环境是 Claude 子 Agent 模拟（本机 CLI 不可用），且混入了作者本机 CLAUDE.md；局限、各轮记录与后续计划见 `evals/results/2026-11-30-claude-subagent-32/README.md`。

截至 2026-09-24，六个场景已完成有/无 skill 的真实隔离对照（原始记录见 `evals/results/2026-09-24-six-scenario-baseline/`）；两个失败场景经修复做了定向回归（见 `evals/results/2026-09-24-six-scenario-post-fix/`）。当前 Agent 自评的合并结果是 **5 个 SELF-REVIEW、1 个 FAIL、14 个 NOT RUN、0 个独立 PASS**。较早一次 120 秒超时的中止记录保留在 `evals/results/2026-09-24-six-scenario-attempt/`。不要把自动化测试、自评或技能安装成功说成独立行为验收通过；下一步需独立审阅；`discussion-only` 的定位讨论与新增 `brainstorm-discussion-only` 已拆成两个无歧义场景，回归记录见 `evals/results/2026-09-24-discussion-routing/`。
