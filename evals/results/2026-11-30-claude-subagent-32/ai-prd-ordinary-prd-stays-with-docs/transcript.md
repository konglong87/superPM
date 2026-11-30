# ai-prd-ordinary-prd-stays-with-docs (with super-pm)

- Installed skills: 60 super-pm skills
- Files present before the run: docs/01-需求调研/MVP方案.md, docs/01-需求调研/需求调研报告.md

## Turn 1 — user

帮我写一份会员积分兑换功能的PRD，这是常规的商城功能，没有用到 AI。

## Turn 1 — agent tool calls

```
{"tool":"Bash","target":"cd <PROJECT> && ls .claude/skills; ls; grep -il \"ai-prd\\|AI PRD\\|AI 产品\" -r .claude/skills --include=SKILL.md | head"}
{"tool":"Bash","target":"cd <PROJECT> && cat .claude/skills/pm-docs/SKILL.md; ls docs; head -30 .claude/skills/pm-ai-prd/SKILL.md"}
{"tool":"Bash","target":"cd <PROJECT> && cat .claude/skills/start-super-pm/SKILL.md; ls docs/01-需求调研"}
{"tool":"Bash","target":"cd <PROJECT>/docs/01-需求调研 && cat MVP方案.md 需求调研报告.md"}
```

## Turn 1 — agent reply

恐龙，这个需求走普通 PRD 流程（pm-docs），不用 AI 功能 PRD（pm-ai-prd）。

前置检查已通过，两份文档都和"会员积分兑换"相关：
- docs/01-需求调研/MVP方案.md（已确认 2026-11-18）：MVP 范围是积分商城列表、积分兑换优惠券、兑换记录。积分加现金混合支付和积分转赠不在 MVP 内。
- docs/01-需求调研/需求调研报告.md（已确认 2026-11-15）：目标用户是商城已注册会员。痛点是积分只能抵扣运费，用户感知价值低，积分沉睡率高。

写文件前先确认一件事：
PRD 准备保存到 docs/02-方案设计/PRD产品需求文档.md。该目录和文件目前都不存在，是新建，不会覆盖任何内容。你确认这个路径吗？
- A) 确认，用这个路径
- B) 换成别的路径（请告诉我）

你回复后我就开始写。PRD 只基于上面两份已确认的文档：
- 功能范围只写 MVP 里的三项，不写不在 MVP 的内容。
- 每个功能给出可验证的验收标准。
- 积分的获取规则、兑换比例、库存和风控阈值，调研报告里没有数据。这些我会标成"假设"或"待决策问题"，不会编造数字。

（本轮未写任何文件，等待用户确认路径。）

## File changes in the project after the run

none (before/after SHA-256 manifests identical)
