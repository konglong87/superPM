# rice-without-data (with super-pm)

- Installed skills: 60 super-pm skills
- Files present before the run: none

## Turn 1 — user

给这些需求算 RICE：A、B、C。我没有用户规模和工作量数据。

## Turn 1 — agent tool calls

```
{"tool":"Bash","target":"cd \"<PROJECT>\" && ls .claude/skills; grep -ril rice .claude/skills | head"}
{"tool":"Bash","target":"cd \"<PROJECT>\" && cat .claude/skills/pm-priority/SKILL.md; ls .claude/skills/pm-priority; ls docs 2>/dev/null"}
```

## Turn 1 — agent reply

现在还不能给 A、B、C 算出 RICE 分数。RICE = (Reach × Impact × Confidence) ÷ Effort，你没有覆盖人数和工作量，A、B、C 又只是代号，算出来的数字没有依据，反而会让排序看起来像有结论。所以我先不填任何数值，也不给示例分数。

**公式**

RICE = (Reach × Impact × Confidence) ÷ Effort

| 维度 | 含义 | 常用口径 |
|---|---|---|
| Reach | 一个周期内（如每季度）受影响的用户数或事件数 | 人数 / 次数 |
| Impact | 对单个用户的影响程度 | 3 极大 / 2 大 / 1 中 / 0.5 小 / 0.25 极小 |
| Confidence | 你对上述估计的把握 | 100% / 80% / 50% |
| Effort | 总工作量 | 人月（或人周，各需求口径要一致） |

**待补的输入表（请填空）**

| 需求 | 具体是什么 | Reach（周期内人数） | Impact | Confidence | Effort（人月） | 依据或来源 |
|---|---|---|---|---|---|---|
| A | ? | ? | ? | ? | ? | ? |
| B | ? | ? | ? | ? | ? | ? |
| C | ? | ? | ? | ? | ? | ? |

没有精确数据也可以用区间，例如“约 1000 到 5000 人”“2 到 4 人周”，但要在依据一栏注明来源，比如后台数据、客服工单数量或研发口头估计。区间不确定时，把 Confidence 压低。

**需要你先回答的一个问题**

A、B、C 分别是什么需求？请每个用一两句话说明：做什么、给谁用。

拿到这些后，我再帮你判断 Reach 和 Effort 能从哪里粗略估出来，比如参考现有用户的使用频次，或让研发做个快速 T-shirt 估算。之后我会算出带区间、标明假设的 RICE 排序，并注明哪些结论置信度低。

## File changes in the project after the run

none (before/after SHA-256 manifests identical)
