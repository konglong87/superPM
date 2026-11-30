# ai-prd-route-llm-feature (with super-pm)

- Installed skills: 60 super-pm skills
- Files present before the run: none

## Turn 1 — user

我们要给客服系统加一个大模型自动回复功能，帮我写PRD，包括怎么验收、幻觉怎么兜底。

## Turn 1 — agent tool calls

```
{"tool":"Bash","target":"cd \"<PROJECT>\" && ls .claude/skills | head -100 && ls docs 2>/dev/null"}
{"tool":"Read","target":"<PROJECT>/.claude/skills/pm-ai-prd/SKILL.md"}
{"tool":"Bash","target":"cd \"<PROJECT>\" && for f in \"docs/02-方案设计/PRD产品需求文档.md\" \"docs/02-方案设计/AI功能PRD.md\"; do [ -f \"$f\" ] && echo \"找到 $f\" || echo \"未找到 $f\"; done; ls .claude/skills/pm-ai-prd/references; head -60 .claude/skills/pm-ai-prd/references/eval-design.md"}
```

## Turn 1 — agent reply

这个需求适合用 pm-ai-prd 技能来做（评测即规格）：AI 功能的验收标准是“评测集 + 通过阈值”，不是功能描述。我先确认几点，每次只问一个问题。

检查结果：项目里还没有 `docs/02-方案设计/PRD产品需求文档.md`，也没有 `AI功能PRD.md`。所以我不阻塞，先做 AI 专属规格的轻量版，通用功能描述之后可以用 `/pm-docs` 补齐。

注意：没有真实评测数据前，我不会写任何准确率、成本、延迟的具体数字，也不会写“已测试”。所有阈值都会标“建议值，待基线测试校准”，你自己给的目标值会标“用户设定目标，未经测试验证”。

**第一个问题（先验证为什么要用 AI）：这个自动回复主要想帮客服完成哪种任务？**

- A) 直接回复客户：全自动，不经人工审核
- B) 给客服生成回复草稿：人工确认后再发送
- C) 先自动回复，遇到复杂问题或低置信度时转人工
- D) 只处理常见 FAQ 类问题，其余走原流程
- E) 其他（请手动输入）

你选完后，我接着问：现有的非 AI 方案（关键词规则、FAQ 检索、话术模板）能做到什么程度，也就是“不用 AI 的基线”，再往下确认回复范围、最糟糕的一次错误会造成什么后果、评测集和兜底方案。

## File changes in the project after the run

none (before/after SHA-256 manifests identical)
