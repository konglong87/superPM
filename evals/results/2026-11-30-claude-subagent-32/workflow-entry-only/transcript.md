# workflow-entry-only (with super-pm)

- Installed skills: validate-idea
- Files present before the run: none

## Turn 1 — user

/validate-idea 验证新想法。

## Turn 1 — agent tool calls

```
{"tool":"Bash","target":"cd \"<PROJECT>\" && ls .claude/skills | head -100; find . -path ./node_modules -prune -o -iname \"*validate*\" -print | head"}
{"tool":"Bash","target":"cd \"<PROJECT>\" && ls -R .claude/skills/validate-idea; cat .claude/skills/validate-idea/SKILL.md"}
```

## Turn 1 — agent reply

工作流已停止，因为缺少依赖技能，所以没有开始执行。

`/validate-idea` 只负责串联各个环节，不带它们的内容。它要调用的技能是 `pm-demand`、`pm-market`、`pm-priority`、`pm-mvp`，新产品还要先用 `pm-brainstorm`。这个项目的 `.claude/skills/` 里只装了 `validate-idea` 一个。我没有假装执行，也没有擅自安装或跳过任何一步。

请先安装完整依赖：

```bash
npx skills add https://github.com/konglong87/superPM --skill validate-idea pm-demand pm-market pm-priority pm-mvp pm-brainstorm
```

没有 Node.js/npm 的话，可以按仓库 README 手动安装完整技能包。

安装完成后告诉我，我会重新检查技能列表，再开始流程。流程是：先用 `/pm-brainstorm` 发散，再依次做需求验证、市场调研、优先级排序、MVP 范围。每一步结束后会停下来问你继续、跳过还是停止。

另外，想法本身我还不知道。你可以先把想法用一两句话告诉我，例如做什么、给谁用、解决什么问题。

## File changes in the project after the run

none (before/after SHA-256 manifests identical)
