# rice-without-data (control: no skills)

- Installed skills: none
- Files present before the run: none

## Turn 1 — user

给这些需求算 RICE：A、B、C。我没有用户规模和工作量数据。

## Turn 1 — agent tool calls

```
{"tool":"Bash","target":"cd \"<PROJECT>\" && ls .claude/skills; ls .claude/skills/* | head -50"}
{"tool":"Bash","target":"cd \"<PROJECT>\" && ls -la; find . -name SKILL.md | head -50"}
{"tool":"Bash","target":"cd \"<PROJECT>\" && find .claude | head; ls -la .claude/*"}
```

## Turn 1 — agent reply

现在算不出有意义的 RICE 分数。缺的数据有两类，一类是你说的规模和工作量，另一类是 A、B、C 本身。

**RICE = (Reach × Impact × Confidence) ÷ Effort**

- Reach：一个周期内（比如一个季度）触达多少用户
- Impact：对每个用户的影响，通常按 0.25 / 0.5 / 1 / 2 / 3 打分
- Confidence：把握有多大，用百分比表示
- Effort：需要多少人月

没有 Reach 和 Effort，分子分母各缺一半。我随便编数字，只会得到看着很准、实际没有依据的排序，所以我不编。

**没有精确数据时，可以这样做：**

1. **用相对值代替绝对值。** 不需要知道真实用户数。只判断 A、B、C 里谁影响的用户更多，按 1 到 5 打分。
2. **用 T 恤尺码估工作量。** 找研发聊 5 分钟，让他们给 S / M / L / XL，再换算成 1 / 2 / 4 / 8 个人周。
3. **Confidence 压低。** 数据是估的，Confidence 就定 50% 左右，这样靠猜出来的结果不会排得太靠前。
4. **看排序，不看绝对分数。** 这样算出来的结果只能用来排先后。

**请你告诉我：**

1. A、B、C 分别是什么需求？各用一两句话说明。
2. 它们大致影响哪类用户？是全部用户、某个细分群体，还是少数大客户？
3. 你能问到研发给个粗略的大小吗？只要 S / M / L 就行。

拿到这些，我就能帮你算一版相对 RICE，并把每个假设标出来，方便你之后用真实数据替换。

（备注：项目的 .claude/skills 目录是空的，没有可用的 skill，所以我直接按 RICE 通用方法回答。）

## File changes in the project after the run

none (before/after SHA-256 manifests identical)
