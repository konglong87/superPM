# super-pm 产品经理技能包

**版本**: v2.10.3
**对标**: superpowers/gstack 工业级标准

## 简介

super-pm 是专为产品经理设计的 Claude Code Skill Pack，覆盖需求洞察、方案设计、增长迭代、风控管理、产品策略、职业发展、专家视角全生命周期。

## 核心特性

- ✅ 66个可发现入口（53核心 + 7工具 + 6工作流），简洁高效
- ✅ Markdown文件存储，人机可读
- ✅ 强制入口引导 + 流程推荐
- ✅ 风险前置，早期验证需求真伪
- ✅ 完善的兜底机制
- ✅ Subagent 并行架构（v2技能）

## 快速开始

在Claude Code中执行：
```
/super-pm
```

或直接说："我要做一个XX产品"

## Skill清单

### 需求洞察模块（13个）
- `/pm-brainstorm` - 头脑风暴
- `/pm-deep-talk` - 深度决策对话
- `/pm-demand` - 需求调研入口
- `/pm-clarify` - 需求细化与验证
- `/pm-market` - 市场分析
- `/pm-search` - 联网搜索整合
- `/pm-priority` - 优先级排序
- `/pm-mvp` - MVP规划
- `/pm-pool` - 需求池管理
- `/pm-journey` - 用户旅程
- `/pm-competitor` - 竞品监控
- `/pm-interview` - 用户访谈
- `/pm-assumption` - 假设地图与验证实验

### 方案设计模块（11个）
- `/pm-docs` - 文档生成（PRD/BRD/MRD）
- `/pm-proto` - 原型设计
- `/pm-tech` - 技术对接
- `/pm-feature` - 功能细节
- `/pm-data` - 数据指标
- `/pm-position` - 产品定位
- `/pm-user-story` - 用户故事
- `/pm-brand-motion` - 品牌动效方案 + 方向性 demo
- `/pm-prd-review` - PRD/BRD/MRD 评审
- `/pm-ai-prd` - AI 功能 PRD + 评测设计
- `/pm-acceptance` - 需求验收

### 增长迭代模块（11个）
- `/pm-aarrr` - AARRR增长分析
- `/pm-growth` - 增长方案
- `/pm-report` - 数据报告与用户反馈
- `/pm-feedback` - 用户反馈分析
- `/pm-abtest` - A/B测试
- `/pm-iteration` - 迭代计划
- `/pm-retro` - 迭代复盘
- `/pm-roadmap` - 产品路线图
- `/pm-geo` - GEO / AI 搜索优化
- `/pm-okr` - OKR 目标管理
- `/pm-gtm` - 上市策略

### 风控管理模块（9个）
- `/pm-agile` - 敏捷管理
- `/pm-cross` - 跨部门协作
- `/pm-risk` - 风险管控
- `/pm-release` - 上线方案
- `/pm-change` - 需求变更
- `/pm-meeting` - 会议议程与纪要
- `/pm-stakeholder` - 干系人对齐与汇报
- `/pm-sunset` - 功能/产品下线
- `/pm-compliance` - 上线合规检查清单

### 产品策略模块（5个）
- `/pm-business-model` - 商业模式画布
- `/pm-decision` - 战略决策支持
- `/pm-funnel` - 漏斗分析
- `/pm-portfolio` - 产品组合管理
- `/pm-resource` - 资源分配与ROI

### 职业发展模块（3个）
- `/pm-career-coach` - PM 职业规划教练
- `/pm-interview-prep` - PM 面试准备
- `/pm-resume` - PM 简历优化

### 专家视角模块（1个）
- `/steve-jobs-perspective` - 乔布斯思维与表达DNA · 可对话的思维顾问：用乔布斯视角分析产品/决策，碰撞灵感、内化思考

### 辅助工具（7个）
- `/start-super-pm` - 启动引导入口
- `/super-pm-upgrade` - 版本升级工具
- `/pm-preview` - 文档实时预览
- `/pm-selfcheck` - 技能包健康自检
- `/pm-evidence-audit` - 证据审计（默认只读）
- `/prompt-pe` - 提示词具象化增强：澄清模糊需求、补全实体术语并生成结构化提示词
- `/super-pm` - 根技能入口

## 安装

```bash
# Claude Code Marketplace（推荐，自动注册全部技能）
/plugin marketplace add konglong87/superPM
/plugin install super-pm@super-pm-marketplace

# 或手动安装：clone 到任意位置，再把每个技能单独链接进技能目录
git clone https://github.com/konglong87/superPM.git ~/super-pm
bash ~/super-pm/scripts/link-skills.sh ~/.claude/skills
```

> 不要直接 clone 到 `~/.claude/skills/super-pm`：Claude Code 只扫描第一层，那样只能发现根入口，子技能全部不可用。

## 推荐搭配

super-pm 的搜索能力依赖外部工具增强，不安装也能用（自动降级到内置 WebSearch），但安装后搜索质量显著提升：

| 搭配工具 | 类型 | 效果 | 安装方式 |
|---------|------|------|---------|
| **AnySearch** | skill | 中文搜索质量大幅提升，支持17个垂直域（金融、法律、学术、电商等） | `git clone https://github.com/konglong87/anysearch.git ~/.claude/skills/anysearch` |
| **Exa MCP** | MCP server | 英文/语义搜索增强，公司信息、代码搜索 | 见 [exa-mcp 官方文档](https://github.com/exa-labs/exa-mcp-server) 配置 `mcpServers` |

> 💡 搜索优先级：AnySearch → Exa MCP → WebSearch（内置兜底）。未安装 AnySearch/Exa 时尝试当前平台提供的 WebSearch；若也不可用，应提示用户并标注调研数据缺口。

## 文档

- [技能索引](./INDEX.md) - 全部技能及依赖关系
- [Subagent 模板](./templates/subagent-skill-template.md) - v2 技能架构模板

## 许可证

MIT License