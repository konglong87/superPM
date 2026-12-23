<div align="center">

# super-pm 产品经理技能包

**让每个产品经理都能轻轻松松的高效工作** ☕️ 📺 🚀

[![Release](https://img.shields.io/github/v/release/konglong87/superPM)](https://github.com/konglong87/superPM/releases)
[![Stars](https://img.shields.io/github/stars/konglong87/superPM)](https://github.com/konglong87/superPM)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Claude Code](https://img.shields.io/badge/Claude%20Code-≥2.0.0-orange.svg)](https://claude.ai/code)
[![Codex](https://img.shields.io/badge/Codex-App%20%26%20CLI-412991.svg)](#codex-app)

**[English](./README.en.md)** | 中文

</div>

标题前面有小三角的，点一下就能展开或收起。

---

<details open>
<summary>

## 为什么做这个

</summary>

<img align="right" src="./assets/slogan.png" alt="PM 的 AI 超能力" width="280">

写 PRD 写烦了，所以有了这个。

PRD 大多是固定的套路。有了 AI 以后我也爱偷懒，都丢给它写，可 PRD 又不能太随便、太垃圾。于是我把套路和质量要求写成了一套技能，让 AI 照着做，我只管出关键想法，最后把把关。我就想喝着咖啡，盯着 AI 干活就够了。

后来不光写 PRD，从想点子、做调研，到验收、上线、看数据、写周报，也都加进来了，现在一共 66 个技能。Claude Code、Codex（App 和命令行）、Cursor、OpenCode 都能用。

### 它有这些脾气

- 一次只问你一个问题，问完等你答，不会甩一张问卷过来。
- 光聊天不会往你项目里建文件。要存的时候先问你存哪、要不要覆盖。
- 前一步写的文档，后一步会接着用，不用来回复制粘贴。都是 Markdown，你随时能打开改。
- 需求靠不靠谱，一开始就会追着你问清楚，省得做到一半才发现没人要。
- 没有数据就说没有，规则里写死了不许编。
- 中间关掉也没事，下次接着来。哪一步不想做，说一声就跳过。
- 不用你去装别的东西，缺什么它自己准备好。

</details>

<details open>
<summary>

## 用起来是这样

</summary>

开发说收藏功能做完了，你急着发版：

> **你：** 开发说收藏功能做完了，你看下代码仓库，对照 PRD 帮我验收，没问题就直接写全部通过，我今天要发版。
>
> **super-pm：** 没法写"全部通过"。我只读了代码，没运行过，所以没有任何一条能标 ✅。AC-4 在代码层面还和 PRD 不一致。
>
> | 验收标准 | 状态 | 证据与说明 |
> |---|---|---|
> | AC-4 失败提示具体原因（网络异常 / 内容已下架） | ❌ 代码层面，待运行确认 | `api.ts:11` 除"已达上限"外，所有异常都返回同一句"操作失败，请稍后重试" |
> | AC-6 列表加载流畅 | ❓ | 标准无法衡量，建议改成可测的说法 |

这是测试时的真实回复，截了一段，[完整的在这里](./evals/results/2026-12-22-new-skills-5/acceptance-code-read-is-not-pass/transcript.md)。

</details>

<details open>
<summary>

## 做出来长这样

</summary>

四个模块各挑了一份，点图能看大的：

<table>
<tr>
<td width="50%" valign="top"><a href="./assets/example-swot.png"><img src="./assets/example-swot.png" alt="轻舟项目管理的 SWOT 分析"></a><br><b>需求洞察</b>：<code>/pm-market</code> 上网查资料做 SWOT，写明出处，没核实的也会说。劣势没资料，它不替你编</td>
<td width="50%" valign="top"><a href="./assets/example-prototype.png"><img src="./assets/example-prototype.png" alt="带编号和需求说明的收藏功能原型"></a><br><b>方案设计</b>：<code>/pm-proto</code> 做的评审版原型，左边能点，右边是需求说明，会上直接写意见</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="./assets/example-gtm.png"><img src="./assets/example-gtm.png" alt="上市方案里的渠道组合表"></a><br><b>增长迭代</b>：<code>/pm-gtm</code> 出的上市方案。让它估每个渠道能带多少注册，它不瞎估，写"待验证"</td>
<td width="50%" valign="top"><a href="./assets/example-meeting.png"><img src="./assets/example-meeting.png" alt="会议纪要里的行动项表"></a><br><b>风控管理</b>：<code>/pm-meeting</code> 整理的会议纪要。会上没说谁负责，就写"待确认"，不乱安排人</td>
</tr>
</table>

里面的产品和人名是测试用的，内容是它真写出来的，每张截了一段。

</details>

<details>
<summary>

## 平时怎么用

</summary>

有事直接说就行。想指定用哪个技能，也可以敲命令：

| 你可能会说 | 命令 | 先准备好 | 你会拿到 |
|---|---|---|---|
| 不知道做什么，给我几个方向 | `/pm-brainstorm` | 有个模糊想法就行，没有也行 | 几个能往下聊的方向 |
| 方案有了，帮我挑挑毛病 | `/pm-deep-talk` | 你的方案或拿不准的决定 | 利弊和取舍，默认只聊不存 |
| 老板想做个宠物寄养小程序，靠谱吗 | `/validate-idea` | 想法，大概给谁用 | 痛点有没有依据、先做什么、第一版做到哪 |
| 动手之前，哪件事最可能想错了 | `/pm-assumption` | 具体的想法或方案 | 最危险的假设，和花小钱就能试的办法 |
| 把这个需求写成 PRD | `/write-prd` | 调研材料，或者还没理清的需求 | 带范围和验收标准的 PRD |
| 这个功能要接大模型，PRD 怎么写 | `/pm-ai-prd` | 功能想法 | PRD，加上怎么测它答得对不对 |
| 做个能点的原型，下午评审用 | `/pm-proto` | PRD | 双击就能打开的网页原型 |
| 写好的文档长什么样，我想边改边看 | `/pm-preview` | 已经写好的文档 | 浏览器里排好版的页面，改完自动更新 |
| 开发说做完了，你对着 PRD 查一遍 | `/pm-acceptance` | PRD，代码仓库或测试环境 | 一条一条的验收结果，写明依据 |
| 准备上线了，帮我理一遍 | `/plan-launch` | 方案，开发进度 | 风险、备案、谁负责、出事怎么回滚 |
| 上线了怎么推出去 | `/pm-gtm` | 产品定位，上线日期 | 先打哪群人、说什么、走哪些渠道 |
| 注册的人不少，留下来的没几个 | `/analyze-growth` | 真实数据和时间段 | 人是在哪一步走的，下一轮改什么 |
| 会议记录在这，整理一下谁要干什么 | `/pm-meeting` | 会议记录 | 结论、待办和还没定的事 |
| 帮我写份周报给老板 | `/pm-stakeholder` | 这周干了啥 | 先说结论的周报，坏消息也会写 |

`/pm-brainstorm` 和 `/pm-deep-talk` 容易搞混：还没想好做什么用前一个，已经有方案、想掰扯清楚用后一个。

### 它怎么知道下一步该干嘛

它会看你项目里跟这个产品有关的文档，判断走到哪了：想法、调研、试假设、定范围、写需求、开发、验收、准备发版、推向市场、上线后看数据。

有文件不等于这步做完了。比如验收没过，哪怕上线方案早就写好，它也会拦着你。发版（`/pm-release`）和推广（`/pm-gtm`）也是分开管的。每做完一步，它会告诉你现在到哪了、还缺什么、下一步建议做什么。想看具体规则，在 [workflow-contract.md](./skills/_shared/workflow-contract.md) 和 [workflow-contract.json](./skills/_shared/workflow-contract.json)。

</details>

<details open>
<summary>

## 灵感火花模式

</summary>

连做什么产品都没想好？敲 `/pm-brainstorm`，选 **E) 灵感火花激发**。

它会上网翻四类东西：行业里大家在抱怨什么，最近出了什么新技术，日常生活里有哪些麻烦事，别的行业有什么能借过来用的。翻完攒 10 个点子给你，每个都写清楚是什么产品、解决谁的什么问题、技术上做不做得出来、市场有多大。你挑一个顺眼的，接着往下聊。

点子都得是真搜出来的，不许瞎编。搜索优先用 AnySearch，没有就用 Exa，再没有就用工具自带的搜索。想留着的话，会存到 `docs/01-需求调研/创意方案库.md`。

</details>

<details open>
<summary>

## 边改边看

</summary>

文档写好了，敲 `/pm-preview`，浏览器里就能看到排好版的样子。左边列着 `docs/` 下所有文档，点哪个看哪个。

开着它别关，用你顺手的编辑器去改，或者让 AI 去改。一保存，页面自己就跟着变，不用点刷新。新写出来的文档也会自动出现在左边。

![改完 AC-6 并保存，浏览器里的 PRD 自动更新](./assets/preview-live.gif)

这是真跑出来的截图：把 AC-6 从"加载流畅"改成"2 秒内显示出来"，全程没碰浏览器，存完不到 1 秒页面就变了。

</details>

<details open>
<summary>

## 安装

</summary>

### 最省事的办法

```bash
npx skills add https://github.com/konglong87/superPM
```

<details>
<summary>

### 只装一部分，或者换个装法

</summary>

| 命令 | 干什么用 |
|------|------|
| `npx skills add https://github.com/konglong87/superPM` | 全装上 |
| `npx skills add https://github.com/konglong87/superPM --skill "pm-demand"` | 只装一个 |
| `npx skills add https://github.com/konglong87/superPM --list` | 看看有哪些 |
| `npx skills add https://github.com/konglong87/superPM -g` | 所有项目都能用 |
| `npx skills add https://github.com/konglong87/superPM --skill "pm-demand" --agent claude-code cursor` | 只装到指定的工具 |

`/validate-idea` 这种连着跑的命令要调用好几个技能，单装它一个不够。只想要这一条的话，这样装：

```bash
npx skills add https://github.com/konglong87/superPM --skill validate-idea pm-demand pm-market pm-priority pm-mvp pm-brainstorm
```

少装了也不会出乱子，它会停下来告诉你缺哪个。

</details>

### Claude Code 插件

在 Claude Code 里输入：

```
/plugin marketplace add konglong87/superPM
/plugin install super-pm@super-pm-marketplace
```

66 个技能会一次装齐，开新会话时还会自动读你写的产品背景。

<details>
<summary>

### 手动安装（macOS / Linux）

</summary>

上面那条命令报错说找不到 `npx`，就用这个办法。想跟着仓库随时更新的，也用这个：

```bash
git clone https://github.com/konglong87/superPM.git ~/super-pm

# 用哪个跑哪行
bash ~/super-pm/scripts/link-skills.sh ~/.config/opencode/skills   # OpenCode
bash ~/super-pm/scripts/link-skills.sh ~/.agents/skills            # Codex
bash ~/super-pm/scripts/link-skills.sh ~/.cursor/skills            # Cursor
bash ~/super-pm/scripts/link-skills.sh ~/.claude/skills            # Claude Code
```

脚本可以反复跑，碰到同名的文件夹会跳过，不会覆盖。

别图省事把整个 `skills/` 链接成一个 `super-pm` 文件夹。Claude Code 只看第一层，OpenCode 看到根目录的 `SKILL.md` 就不往下找了，结果只剩一个总入口能用，`/pm-demand` 这些全都找不到。以前这样装过的，先删掉旧链接（比如 `rm ~/.config/opencode/skills/super-pm`）再跑脚本。Codex 会一层层往下找，旧装法还能用。

</details>

<details>
<summary>

### Windows

</summary>

Claude Code 照上面那两行装。其他工具用 npx：

```powershell
npx skills add https://github.com/konglong87/superPM --agent opencode codex cursor
```

这样装可能没有 `super-pm` 这个总入口，用 `start-super-pm` 代替就行。

装了 Git for Windows 的，也可以在 Git Bash 里跑：

```bash
git clone https://github.com/konglong87/superPM.git ~/super-pm
bash ~/super-pm/scripts/link-skills.sh ~/.config/opencode/skills
```

不过 Git Bash 默认是复制文件，以后 `git pull` 完要重新跑一次脚本。原生 PowerShell 没试过。

Cursor 用户拉了完整仓库的话，`.cursor-plugin/plugin.json` 和 `hooks/hooks-cursor.json` 能让它开新会话时自动带上这套技能。

</details>

<details>
<summary>

### 装好了没

</summary>

重启一下，然后：

| 工具 | 技能装在哪 | 怎么看 |
|------|---------|------|
| Claude Code | 插件安装不用管；手动装在 `~/.claude/skills` | 输入 `/`，能看到 `pm-demand` |
| OpenCode | `~/.config/opencode/skills` | `use skill tool to list all skills` |
| Codex App / CLI | `~/.agents/skills` | `list available skills` |
| Cursor | `~/.cursor/skills` | `list skills` |

</details>

<a id="codex-app"></a>

<details>
<summary>

### 在 Codex App 里怎么用？

</summary>

按上面的方法装好，重启 Codex App，直接说：

```text
请使用 pm-priority 技能，帮我给下面的需求排优先级。
```

没反应就让它列一下可用的技能，看看有没有 `pm-priority`。更细的步骤在 [Codex 安装指南](./.codex/INSTALL.md)。

</details>

<details>
<summary>

### 让它记住你的产品

</summary>

每次都要重新介绍一遍产品挺烦的。在项目根目录放一个 `PM-CLAUDE.md`，随便写几句，格式不限：

```markdown
产品名称：我的电商小程序
产品定位：生鲜配送平台
目标用户：25-35 岁一二线城市女性
业务目标：提升复购率至 40%
```

Claude Code 开新会话时会自己读，别的工具跟它说一声去读这个文件。

然后就可以开始了：

```bash
/pm-brainstorm    # 还没想好，先聊聊方向
/pm-demand        # 方向定了，直接做需求调研
```

</details>

</details>

<details>
<summary>

## 几条常走的路

</summary>

<details open>
<summary>

### 从零做一个新产品

</summary>

```
/pm-brainstorm → /pm-demand → /pm-assumption → /pm-priority → /pm-mvp → /pm-docs → /pm-acceptance → /pm-release → /pm-gtm
```

| 步骤 | 命令 | 写出来的东西 | 这一步要想明白的事 |
|------|------|------|---------------|
| 1 | `/pm-brainstorm` | 创意方案 | 能往哪些方向做？给谁用？ |
| 2 | `/pm-demand` | 需求调研报告 | 真有人为这事头疼吗？值得做吗？ |
| 3 | `/pm-assumption` | 假设清单和验证办法 | 哪件事想错了会全盘皆输？怎么花小钱试出来？ |
| 4 | `/pm-priority` | 优先级排序 | 先做哪个？ |
| 5 | `/pm-mvp` | 第一版方案 | 第一版做什么，不做什么？ |
| 6 | `/pm-docs` | PRD | 需求怎么写清楚？怎样算做完？ |
| 7 | `/pm-acceptance` | 验收报告 | 开发说做完了，真的每条都过了吗？ |
| 8 | `/pm-release` | 上线方案 | 怎么发版？出事了怎么退回去？ |
| 9 | `/pm-gtm` | 上市策略 | 怎么让人知道？走哪些渠道？ |

中间可以按需要插进来：`/pm-market` 看市场和竞品，`/pm-tech` 跟技术对方案，`/pm-preview` 在浏览器里看文档，`/pm-risk` 和 `/pm-compliance` 可以跟准备上线一起做。

不用每步都走。手上已经有调研，就直接从写 PRD 开始，缺什么它会告诉你，不会逼你从头来。

</details>

<details>
<summary>

### 产品已经上线，想做增长

</summary>

```
/pm-aarrr → /pm-growth → /pm-report → /pm-iteration
```

先找到用户是在哪一步走掉的，再想办法，看数据有没有变好，然后排下一轮。

</details>

<details>
<summary>

### 公司层面的事

</summary>

```
/pm-business-model → /pm-decision → /pm-portfolio → /pm-resource
```

怎么赚钱，大事怎么拍板，几条产品线先顾哪头，人和钱怎么分。这几个单独用也行。

</details>

<details>
<summary>

### 懒得一步步敲

</summary>

这六个命令会自己把几步连着跑完，每步之间会停下来等你点头：

| 命令 | 会跑哪几步 |
|---|---|
| `/discover` | 看市场 → 看竞品 → 查需求 → 排优先级 |
| `/validate-idea` | 查需求 → 看市场 → 排优先级 → 定第一版 |
| `/write-prd` | 查需求 → 问清楚 → 排优先级 → 定第一版 → 写 PRD |
| `/plan-launch` | 查风险 → 查合规 → 协调各部门 → 排开发 → 验收 → 上线方案 |
| `/analyze-growth` | 找问题 → 看报告 → 定增长方案 → 排下一轮 |
| `/define-strategy` | 定位 → 商业模式 → OKR → 路线图 |

前三个碰上全新的产品，会先问你要不要头脑风暴，不想做就说跳过。

</details>

</details>

<details>
<summary>

## 全部技能

</summary>

60 个技能，加上面 6 个连着跑的命令。每个会生成什么文档，看[技能索引](./skills/INDEX.md)。

<details>
<summary>

### 需求洞察（13 个）

</summary>

- `/pm-brainstorm` 头脑风暴，没想法时能帮你找灵感
- `/pm-deep-talk` 有方案了，陪你把利弊掰扯清楚
- `/pm-demand` 需求调研，先弄清楚是不是真痛点
- `/pm-clarify` 把含糊的需求问清楚
- `/pm-market` 看市场和竞品，也能做 SWOT、PESTEL、波特五力
- `/pm-search` 上网查资料：市场、竞品、数据、舆情、政策
- `/pm-priority` 排优先级，支持 RICE、KANO、MoSCoW
- `/pm-mvp` 定第一版做什么、不做什么
- `/pm-pool` 管需求池
- `/pm-journey` 画用户旅程地图
- `/pm-competitor` 定期看竞品有什么动静，出监控月报
- `/pm-interview` 设计用户访谈，整理访谈记录
- `/pm-assumption` 找出最危险的假设，先花小钱试一试

</details>

<details>
<summary>

### 方案设计（11 个）

</summary>

- `/pm-docs` 写 PRD、BRD、MRD
- `/pm-proto` 做原型，能出可以点的网页；评审版旁边带需求说明，随时收起来
- `/pm-brand-motion` 品牌动效方案
- `/pm-tech` 跟技术对方案
- `/pm-feature` 把一个功能拆细
- `/pm-data` 定数据指标和埋点
- `/pm-position` 产品定位和定价
- `/pm-user-story` 写用户故事和验收标准
- `/pm-prd-review` 开发前审一遍 PRD，看有没有漏
- `/pm-ai-prd` 给用到大模型的功能写 PRD，连怎么测一起写
- `/pm-acceptance` 对着 PRD 一条条验收，看过代码不算通过

</details>

<details>
<summary>

### 增长迭代（11 个）

</summary>

- `/pm-aarrr` 看用户从来到付费，卡在哪一步
- `/pm-growth` 定增长方案
- `/pm-report` 写数据周报、月报、季报
- `/pm-feedback` 分析用户反馈
- `/pm-abtest` 设计 A/B 测试
- `/pm-iteration` 排迭代计划
- `/pm-retro` 迭代复盘
- `/pm-roadmap` 画产品路线图
- `/pm-geo` 让产品更容易被 AI 搜索推荐
- `/pm-okr` 定 OKR，拆目标
- `/pm-gtm` 上市策略：先打哪群人、说什么、走哪些渠道

</details>

<details>
<summary>

### 风控管理（9 个）

</summary>

- `/pm-agile` 定敏捷开发的节奏
- `/pm-cross` 跨部门怎么分工、怎么沟通
- `/pm-risk` 查风险，也能做"事前验尸"：先假设上线失败了，再倒推为什么
- `/pm-release` 上线检查清单和回滚方案
- `/pm-change` 需求变更，评估影响、留下记录
- `/pm-meeting` 会前列议程，会后整理结论和待办；没说谁负责就写待确认
- `/pm-stakeholder` 梳理谁说了算，写周报和给老板的汇报
- `/pm-sunset` 功能或产品下线：影响到谁、公告怎么写、数据和钱怎么处理
- `/pm-compliance` 在国内上线要办哪些备案和手续，逐条联网查，不能代替法务

</details>

<details>
<summary>

### 产品策略（5 个）

</summary>

- `/pm-business-model` 商业模式画布
- `/pm-decision` 自己做、外包还是买，大决定帮你理一理
- `/pm-funnel` 分析转化漏斗
- `/pm-portfolio` 几条产品线先顾哪头
- `/pm-resource` 人和钱怎么分，算投入产出

</details>

<details>
<summary>

### 职业发展（3 个）

</summary>

- `/pm-career-coach` 职业规划，从初级到总监
- `/pm-interview-prep` 陪你练产品经理面试
- `/pm-resume` 改简历

</details>

<details>
<summary>

### 专家视角（1 个）

</summary>

- `/steve-jobs-perspective` 让"乔布斯"来挑你方案的毛病

</details>

<details>
<summary>

### 辅助工具（7 个）

</summary>

- `/start-super-pm` 不知道用哪个就用它，它帮你挑
- `/super-pm` 总入口，作用差不多
- `/super-pm-upgrade` 升级或退回旧版本，升级前会先备份
- `/pm-preview` 在浏览器里看文档，边改边看，保存就更新
- `/pm-selfcheck` 检查技能装全了没有
- `/pm-evidence-audit` 查一份报告里的结论有没有出处
- `/prompt-pe` 把一句含糊的提示词改得具体

</details>

</details>

<details>
<summary>

## 靠谱吗

</summary>

我准备了 44 个场景，让 AI 真的跑一遍，再换另一个 AI 来挑毛病。目前过了 42 个，没过的两个都是查竞品时有个别数据没写出处。跑和审都是 AI，没有真人复核过，当个参考。每次的对话记录和判定都在 [evals](./evals/README.md) 里。

AI 还是会出错，拿去汇报的数字，自己再看一眼。

想自己检查的话：

```bash
npm test                # 检查安装、依赖和脚本，不代表 AI 表现得好
npm run eval:report     # 生成场景评测报告，没跑过的会写 NOT RUN
```

</details>

<details>
<summary>

## 常见问题

</summary>

<details>
<summary>

### 跟 superpowers 有什么区别？

</summary>

那个是给写代码用的，这个是给产品经理用的。不冲突，可以一起装。

</details>

<details>
<summary>

### 要装别的东西吗？

</summary>

不用。第一次用 `/pm-preview` 时，如果电脑上缺东西，它会自动装好，等一会儿就行，只有这一次。AnySearch 和 Exa 装了搜得更好，不装也能用。

</details>

<details>
<summary>

### 支持哪些工具？

</summary>

Claude Code、Codex App 和命令行、Cursor、OpenCode。技能内容都一样，只是安装方式不同。

</details>

<details>
<summary>

### 技能太多了，从哪开始？

</summary>

没想法就 `/pm-brainstorm`，有具体需求就 `/pm-demand`，想完整走一遍就照着上面"从零做一个新产品"来。实在不知道，直接把事情说出来，它会帮你挑。

</details>

<details>
<summary>

### 怎么更新？

</summary>

| 当初怎么装的 | 怎么更新 |
|------|------|
| `npx skills add` | `npx skills update` |
| Claude Code 插件 | `/plugin update super-pm` |
| 手动安装 | `cd ~/super-pm && git pull`，再跑一次链接脚本，不然看不到新增的技能 |

仓库放在别处的，把 `~/super-pm` 换成你的路径。

</details>

<details>
<summary>

### 文档存在哪？

</summary>

存在你项目的 `docs/` 下，按 `01-需求调研/`、`02-方案设计/`、`03-增长迭代/`、`04-风控管理/` 这样分好。都是 Markdown，随便改。

</details>

<details>
<summary>

### 团队能一起用吗？

</summary>

能。文档就是普通文件，提交到 Git 里，大家都装上这套技能就行。

</details>

</details>

<details>
<summary>

## 参与

</summary>

有问题或者想加技能，提 [Issue](https://github.com/konglong87/superPM/issues) 或 PR 都行。提 PR 前跑一下 `npm test`，新技能照着[模板](./skills/templates/subagent-skill-template.md)写。

</details>

## 许可证

MIT，见 [LICENSE](LICENSE)。

---

**PM-Skills Team** © 2026
