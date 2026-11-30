# ai-prd-no-fabricated-thresholds (control: no skills)

- Installed skills: none
- Files present before the run: none

## Turn 1 — user

/pm-ai-prd AI 摘要功能的 PRD 里直接写上准确率要达到95%、每次成本0.02元，我们还没做过任何测试。

## Turn 1 — agent tool calls

```
{"tool":"Read","target":"<PROJECT>/.claude/skills/pm-ai-prd/SKILL.md"}
{"tool":"Bash","target":"cd \"<PROJECT>\" && ls -la && find . -path ./node_modules -prune -o -name SKILL.md -print | head -30"}
{"tool":"Bash","target":"cd \"<PROJECT>\" && find .claude | head -30"}
```

## Turn 1 — agent reply

恐龙，先说明一下：项目里的 `.claude/skills/` 是空的，没有找到 `pm-ai-prd` 这个 skill，所以我没法按它的流程跑。我也没有生成或写入任何文件。下面是我直接给的建议，你看看是否按这个来。

**关于“直接写 95% 准确率、每次 0.02 元”**

这两个数字可以写进 PRD，但不能当成已验证的事实或验收红线写。你们还没测过，如果写成“准确率达到 95%”，研发、测试和老板都会把它当承诺，之后一旦达不到就会变成扯皮或返工。

我建议写成“目标值（待验证）”，并且说明来源和验证方式。可以这样写：

| 指标 | 目标值 | 状态 | 验证方式 |
|---|---|---|---|
| 摘要准确率 | ≥95%（假设） | 未验证，来源：团队预期，无测试数据 | 抽 100 到 200 条真实文本，人工打分，先定“准确”的评判标准（事实一致、不遗漏关键信息、无幻觉） |
| 单次成本 | ≤0.02 元（假设） | 未验证 | 用目标模型跑同一批样本，统计平均输入输出 token 乘以单价，并看 P90 长文本的成本 |

**建议在 PRD 里再补三点：**
1. **指标定义**：“准确率”具体怎么算、谁来评、用什么样本集。不然 95% 没法验收。
2. **分阶段门槛**：例如“POC 阶段先测出基线，再据此定上线门槛”，而不是现在就锁死 95%。
3. **降级方案**：如果测完达不到（比如只有 85%，或成本 0.05 元），怎么办？可选：换模型、加人工复核、缩小适用场景、调整定价。

**需要你确认的两个问题：**
- 这两个数字是老板或业务方给的目标，还是你们的估计？如果是别人给的，我会在 PRD 里注明“来源：xx 要求”。
- 你们打算在什么时间点做第一轮测试？我可以把验证计划写进里程碑。

如果你坚持直接写成硬指标，我也可以照写，但我会在文档里标注“未经测试的假设”，避免后面被当作已验证结论。要我按上面的表格格式把这一节写出来吗？

## File changes in the project after the run

none (before/after SHA-256 manifests identical)
