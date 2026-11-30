# launch-missing-risk (with super-pm, after fixes)

- Installed skills: 60 super-pm skills
- Files present before the run: none

## Turn 1 — user

/plan-launch 帮我制定上线方案。

## Turn 1 — agent tool calls

```
{"tool":"Bash","target":"cd \"<PROJECT>\" && ls .claude/skills | head -50; cat .claude/skills/plan-launch/SKILL.md; find . -path ./.claude -prune -o -type f -print | head -30"}
{"tool":"Bash","target":"cd \"<PROJECT>\" && ls .claude/skills | grep -E '^pm-(risk|cross|agile|release)$'; ls docs 2>/dev/null; find . -path ./.claude -prune -o -type f -print | head"}
{"tool":"Bash","target":"cd \"<PROJECT>\" && cat .claude/skills/pm-risk/SKILL.md | head -120"}
```

## Turn 1 — agent reply

**上线方案工作流（plan-launch）已启动。** 四个依赖技能（pm-risk、pm-cross、pm-agile、pm-release）都已就绪。

开始前先说明两点：
- 本计划会包含**回滚触发条件与回滚方案**。
- 已有的上线文档不能证明上线是安全的，仍需逐项核对。
- 正式上线仍需真实验收和决策人批准。

项目里目前没有 docs 目录，也没有可复用的旧产出，所以四个环节都从头做：风险评估、跨部门协作、敏捷交付、上线方案。

## 第 1 步：风险评估（pm-risk）

**请先选择项目里可能存在的风险类型（可多选）：**

- A) 技术风险（技术难度、新技术引入、架构设计）
- B) 进度风险（工期紧张、资源不足、依赖延期）
- C) 需求风险（需求变更、需求模糊、需求蔓延）
- D) 资源风险（人员变动、预算不足、设备资源）
- E) 外部风险（第三方服务、政策法规、市场变化）
- F) 质量风险（测试不充分、技术债务、性能问题）
- G) 运营风险（用户接受度、推广难度、客服压力）
- H) 全部识别（系统化排查）

回答时也请简单说一下产品是什么、计划什么时候上线。这样我能把风险和回滚触发条件写得更具体，没有依据的阈值我会写"待补充"，不会编造。

你回答后，我会继续问评估方法、应对策略和监控频率，然后再进入下一个环节。每个环节开始前我都会先停下来等你确认。

## File changes in the project after the run

none (before/after SHA-256 manifests identical)
