---
name: plan-launch
description: |
  Launch planning workflow — chain risk assessment, launch compliance, cross-team coordination, agile delivery, acceptance and release planning
  中文：上线规划工作流，一条命令串联 风险评估 → 上线合规 → 跨部门协作 → 敏捷交付 → 需求验收 → 上线方案。
  触发词：规划产品上线全流程、准备发布全流程、上线筹备一条龙、从风险到发布方案走一遍、做一份完整的上线筹备计划。
  Use when: Preparing for a product launch, release, or go-live
  Do NOT use when: 只需单个环节（如只出发布方案用 pm-release、只做风险评估用 pm-risk、只做验收用 pm-acceptance、只列合规清单用 pm-compliance）；规划市场侧上市用 pm-gtm；产品还在需求阶段（用 discover / write-prd）；只想讨论上线思路不跑完整流程
allowed-tools:
  - Skill
  - AskUserQuestion
  - Read
  - Write
  - WebSearch
  - Bash
---

<!-- workflow-deps:start -->
## 安装依赖预检（执行工作流之前）

本工作流入口 **plan-launch** 只负责编排；单独安装它**不会**自动安装所调用的技能。
必需技能：`pm-risk`、`pm-compliance`、`pm-cross`、`pm-agile`、`pm-acceptance`、`pm-release`。

先用当前平台的技能列表检查必需技能是否可用。**若缺少依赖，停止工作流**，不要假装已执行；告知用户缺少的技能并给出安装方式。不要擅自安装或跳过。
完整安装命令（只装本入口并不够）：

```bash
npx skills add https://github.com/konglong87/superPM --skill plan-launch pm-risk pm-compliance pm-cross pm-agile pm-acceptance pm-release
```

没有 Node.js/npm 时，可按仓库 README 手动安装完整技能包；安装后重新检查技能列表，再继续流程。
<!-- workflow-deps:end -->

## Workflow contract

When the full pack is installed, also consult `skills/_shared/workflow-contract.md`; standalone installation follows the complete steps below. Reuse relevant existing artifacts after confirmation. Pause before each next stage; if AskUserQuestion is unavailable, ask in ordinary chat and wait. Do not claim a release is safe merely because a plan document exists.

开始前先告知用户：本计划将包含回滚触发条件与回滚方案；已有的上线文档不能证明上线是安全的，仍需核对。

## Execution flow

1. **Risk assessment** — 执行 /pm-risk。识别风险、缓解措施与回滚触发条件。
2. **Launch compliance** — 执行 /pm-compliance。仅当产品在中国大陆上线且可能涉及备案、个人信息、AI 生成内容等事项时执行；先问清上线地区与产品形态，不适用时说明理由后跳过。备案周期长，越早启动越好；它是待核实清单，不是法律意见。
3. **Cross-team coordination** — 执行 /pm-cross。明确责任人、依赖与升级路径。
4. **Agile delivery** — 执行 /pm-agile。明确剩余交付工作及检查点。
5. **Acceptance** — 执行 /pm-acceptance。开发已完成或可核对时，对照验收标准逐条核对；尚未完成时不假装验收，把“验收通过”记为上线前置条件。未通过或未验证的核心验收标准是上线阻塞项。
6. **Release planning** — 执行 /pm-release。基于风险、合规、责任人、交付与验收状态制定上线和回滚方案；仍有阻塞项时只能给“有条件上线”方案并列出条件。

完成时仅列实际创建的文件；正式上线仍需真实验收与决策人批准。市场侧上市（目标人群、信息、渠道、节奏）不在本工作流内，需要时另用 /pm-gtm，并与发版日期对齐。
