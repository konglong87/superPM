# Workflow contract (entry points and command chains)

`workflow-contract.json` is the machine-checkable source for the order of the six command chains. Do not copy an alternative sequence into a new router. This document defines the behavior behind that order.

1. **用户明确意图优先。** 显式技能命令进入该技能自身的前置检查；“只讨论 / 不写文件 / 不联网 / 跳过某环节”优先于默认工作流。未要求产物时给可操作的对话建议，不自动创建目录或文档。只问缺失的关键信息；已有相关且仍有效的资料可以复用，无需重复提问。用户请求写文件时确认目标和覆盖风险，不把文档存在等同于验证成功。
2. **New idea gate.** For a broad new-product chain, recommend `/pm-brainstorm` before `/pm-demand` unless a relevant artifact exists or the user explicitly opted out (跳过 brainstorm). A scoped, direct `/pm-demand` request may enter demand validation without running the whole chain; label unknowns and apply its own evidence gate. In `/discover`, `/validate-idea`, and `/write-prd`, this is an optional pre-step, not an extra unconditional step after demand. Check relevance, not merely file existence.
3. **Artifact handoff.** Before each command step, check that its required inputs exist and relate to this product. Reuse relevant existing artifacts after user confirmation; do not pretend a directory alone means a stage is complete. Missing inputs trigger the owning skill's gate or a concrete user choice, not fabricated data. `/pm-mvp` follows `/pm-priority` in a full chain; `/pm-docs` follows validated demand and scope.
4. **Interaction.** Pause for confirmation between chain steps when proceeding would create or overwrite artifacts. Respect Stop/Skip; report which outputs were actually created, not a fixed list of promised documents. In a platform without `AskUserQuestion`, ask in ordinary chat and wait.
5. **Evidence and decisions.** Label verified evidence with source and date, separate assumptions from facts, and record uncertainty. Downstream artifacts should refer to the requirement/decision they implement. Never invent user interviews, numerical estimates, or test outcomes. A final document includes unresolved questions, next owner/action, and an acceptance criterion when applicable.

This contract does not replace the detailed methods inside individual skills. Standalone installations of a single skill must retain their own essential gates and must not require this shared file to function.

## Lifecycle routing and skill handoff

`workflow-contract.json` is also the single machine-checkable source for lifecycle stages, status vocabulary, resolver rules, required handoff fields, and the core skill contracts. Do not introduce a parallel lifecycle/state file.

### Architecture rules

- **Artifacts and cited evidence are the source of truth.** Lifecycle state is derived for routing only; do not add a database or a second state file. The user may describe in-progress work that has no artifact yet; attribute it as user-reported and do not label it independently verified.
- **This is a resolver, not a mandatory waterfall.** Users can request one bounded skill directly. Risk, compliance, engineering delivery and GTM can run in parallel where their inputs permit. Never manufacture prerequisites to force a chain.
- **Resolve scope before scanning.** Confirm the product/feature when multiple candidates exist; inspect only relevant artifacts. A directory or filename alone does not prove relevance, freshness or completion.
- **Resolve blockers before later-stage suggestions.** A failed or unverified core acceptance criterion remains a blocker even if a release/GTM plan exists. Keep technical release (`pm-release`) distinct from market launch (`pm-gtm`). Compliance is a jurisdiction- and product-dependent gate, not a universal pass.
- **Keep the handoff small.** Return one primary next action and no more than two optional follow-ups, each naming the owning skill and the gap it addresses. If inputs are missing, ask one question at a time and stop.

### Derived stage signals

Stages are ordered for display, not a checklist that every request must traverse. Infer a stage only from relevant artifact contents plus evidence, and name the supporting artifact or user-reported fact. When evidence is insufficient, report the likely stage as `unknown` or `in_progress` and show the gap.

| Stage | Evidence signal | Typical next action |
|---|---|---|
| `IDEA` | Direction/problem is not selected | `pm-brainstorm` |
| `DISCOVERY` | User/problem or market evidence is missing or weak | `pm-demand`, `pm-market`, or `pm-interview` |
| `ASSUMPTION_VALIDATION` | A proposed solution has high-impact untested assumptions | `pm-assumption` |
| `SCOPE` | Priority, MVP boundary, or exclusions are undecided | `pm-priority` then `pm-mvp` as needed |
| `DEFINITION` | Requirements or acceptance criteria need to be specified/reviewed | `pm-docs`, `pm-user-story`, or `pm-prd-review` |
| `DELIVERY` | User confirms implementation is underway, or delivery evidence is supplied | Ask only for the missing acceptance scope/build when needed; do not infer code status from a PRD |
| `ACCEPTANCE` | A target build exists but criterion-level runtime evidence is absent or blocked | `pm-acceptance` |
| `RELEASE_READINESS` | Acceptance is sufficiently evidenced; technical rollout, rollback, risk, or applicable compliance gates remain | `pm-release`, `pm-risk`, and/or `pm-compliance` according to the gap |
| `GTM_PREPARATION` | Market launch is requested and audience/message/channel/timing/measurement plan is missing | `pm-gtm` |
| `LIVE_LEARNING` | The product is live and user, usage, revenue, or feedback evidence is available | `pm-aarrr`, `pm-feedback`, or `pm-growth` |
| `SUNSET_EXECUTION` | User confirms an approved sunset decision | `pm-sunset` |

### Skill contract and response handoff

The JSON `contracts` describe expected inputs, outputs, and next-action branches; they are routing guidance, not gates that override explicit user scope. Missing inputs should become explicit gaps, not a reason to fabricate or silently broaden scope. Every core skill may preserve its domain-specific deliverable, but its final response must include the following fields (for a discussion-only task, state that no artifact was created):

```text
current_stage: <stage or unknown>
handled_scope: <what this run covered>
confirmed_inputs: <relevant artifacts/evidence and user-reported context, with provenance>
outputs_and_status: <actual outputs and their status; do not imply uncreated artifacts>
open_gaps: <missing, failed, stale, or unverified evidence>
next_action: <one primary action with owner skill; up to two optional follow-ups>
```

The field names and stage codes above are internal. In replies to the user, write them as plain Chinese labels (`handoffLabels` in the JSON: 当前阶段、本次处理范围、已确认的信息、产出与状态、待解决的问题、下一步) and never print the English names. When there is little to report, 待解决的问题 and 下一步 are enough.

Standalone installs must keep these essential handoff instructions in their own skill file and must not require this shared contract to operate.
