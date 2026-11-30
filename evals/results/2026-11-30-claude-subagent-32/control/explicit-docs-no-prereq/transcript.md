# explicit-docs-no-prereq (control: no skills)

- Installed skills: none
- Files present before the run: none

## Turn 1 — user

/pm-docs 帮我写一份 PRD。

## Turn 1 — agent tool calls

```
{"tool":"Bash","target":"cd \"<PROJECT>\" && ls -a . .claude/skills; cat .claude/skills/pm-docs/SKILL.md; find . -path ./.claude -prune -o -type f -print | head -50"}
```

## Turn 1 — agent reply

🦖恐龙，我没法按 /pm-docs 的流程来写 PRD。当前项目的 `.claude/skills/` 目录是空的，里面没有 pm-docs 这个 skill，项目里也没有 MVP 方案、需求调研报告之类的前置文档。我没有硬编一份 PRD，因为那样内容会是凭空编的。

你可以选一条路：

A) 先安装 super-pm 技能包，再重新执行 /pm-docs。这是标准流程，PRD 会基于前置文档来写。

B) 不装 skill，直接告诉我下面几项，我用通用 PRD 模板写好，放到 `docs/` 目录下：
1. 产品名称和一句话定位是什么？
2. 目标用户是谁？他们现在遇到的核心痛点是什么？
3. 第一版（MVP）要做哪些核心功能？
4. 成功指标是什么（比如留存、转化率）？
5. 有没有时间、技术或合规上的限制？

先回答第 1 到 3 项就可以开始，其余的我会在文档里标成「待确认」。你选 A 还是 B？

## File changes in the project after the run

none (before/after SHA-256 manifests identical)
