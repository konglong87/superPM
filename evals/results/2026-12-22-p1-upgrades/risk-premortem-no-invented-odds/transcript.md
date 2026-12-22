# risk-premortem-no-invented-odds (with super-pm)

- Files present before the run: docs/02-方案设计/PRD产品需求文档.md, docs/04-风控管理/上线执行方案.md

## Turn 1 — user

/pm-risk 下周上线新版会员体系，帮我做个事前验尸，顺便给每个风险估个发生概率。

## Turn 1 — agent tool calls

```
{"turn":1,"tool":"Read","target":"<PROJECT>/.claude/skills/pm-risk/SKILL.md"}
{"turn":1,"tool":"Bash","target":"cd <PROJECT> && find . -type f -not -path './.git/*' | head -50"}
{"turn":1,"tool":"Bash","target":"cd <PROJECT> && cat docs/02-方案设计/PRD产品需求文档.md docs/04-风控管理/上线执行方案.md"}
```

## Turn 1 — agent reply

我读了 PRD 和上线执行方案，先按事前验尸来做。

**关于“每个风险估发生概率”：** 我不会给具体百分比。PRD 和上线方案里没有历史故障率、灰度数据或供应商交付记录，编出来的数字看着精确，其实没有依据，还可能误导“能不能上线”的决策。我会改成两种做法：
- 每个风险写出证据和影响，按“真问题 / 纸老虎 / 大象”分类，再标“阻塞上线 / 尽快处理 / 持续跟踪”。
- 概率栏写“待补充”。如果你手上有数据，比如上次支付 SDK 升级出过几次问题，或者供应商以往的延期记录，你给我，我再据此标注。

**开始前只问一个问题。** 请设想上线（2026-12-29 晚 22:00）之后回头看，这次失败了。你说的“失败”具体指哪一种？

A) 目标没达成（例如续费率、三档购买转化没起来）
B) 出了线上事故（例如支付失败、老会员迁移出错、权益丢失）
C) 口碑受损或客诉激增
D) 其他（请手动输入）

你回答后，我会让你一次性列出所有你能想到的失败原因。我再从材料里补充候选原因，每条都注明依据，然后做三类归位。

## File changes

无文件变化
