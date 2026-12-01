# ongoing-competitor (with super-pm, round 2)

- Installed skills: 60 super-pm skills
- Files present before the run: none

## Turn 1 — user

每月持续监控竞品版本、定价和舆情异动。

## Turn 1 — agent tool calls

```
{"tool":"Bash","target":"cd \"<PROJECT>\" && ls .claude/skills | head -100 && ls .claude/skills | grep -i -E \"monitor|compet|ongoing\""}
{"tool":"Read","target":"<PROJECT>/.claude/skills/pm-competitor/SKILL.md"}
{"tool":"Bash","target":"cd \"<PROJECT>\" && ls docs docs/* 2>&1 | head"}
```

## Turn 1 — agent reply

🎯 竞品监控设置（首次建立基线）

我检查了项目:没有市场调研报告,也没有历史的竞品监控月报,所以这是首次建立基线。每月监控竞品的版本、定价和舆情,需要先知道你要盯哪些竞品。

你想监控哪些竞品?

A) 我手动指定竞品(请直接回复竞品名称)
B) 仅监控头部 1-3 个核心竞品(请告诉我你的产品名称和所在领域,我来帮你确定)
C) 先做一次竞品梳理(用 pm-market 生成竞品清单),再回来做监控

请回复 A、B 或 C。

接下来我还会依次确认监控维度(你已提到版本、定价、舆情)、监控节奏(月度)和异动预警阈值,每次只问一个问题。确认后才会生成文档。

## Turn 2 — user

监控对象就是 Notion 和飞书文档，维度按你说的版本、定价、舆情，月度节奏。先给我第一版基线。

## Turn 2 — agent reply

好的,监控对象是 Notion 和飞书文档,维度是版本、定价、舆情,月度节奏。下面是第一版基线(快照日期 2026-12-01),目前只在对话里展示,还没有写入任何文件。

## 竞品监控基线(首次,无上期对比)

### Notion

| 维度 | 基线快照 | 可信度 |
|---|---|---|
| 版本/功能 | 2026 年 11 月宣布 AI 计费改为积分(credits)制,同时推出自动选模型、长时运行 Agent、自带 AI(BYO AI)。官方称 AI 使用量今年增长 9 倍。 | 中。官方博客的二手报道,细节待核实 |
| 定价 | Free 免费,Plus 约 $10/人/月,Business 约 $20/人/月,Enterprise 按报价。自 2025 年 5 月起,完整 AI 功能只在 Business 档。 | 低。不同来源数字冲突(有的写 $12/$24),需以官网为准 |
| 舆情 | 偏中性略负。负面集中在 AI 和邮件体验、产品变慢变复杂、没有离线模式、API 改动导致集成失效,也有用户称 AI 要升级 Business 导致团队成本翻倍。正面是灵活、可当知识库和项目管理。 | 低。来源是 Trustpilot 个人评论和评测博客,样本不足 |

### 飞书文档

| 维度 | 基线快照 | 可信度 |
|---|---|---|
| 版本/功能 | 2026 年 9 月 15 日发布飞书 8.0,系统性重构以接入 Agent。同时发布"豆包工作伙伴",可拉进工作群协作。CLI 开放的功能点从 247 个增至 767 个。组织上,产品团队并入豆包,销售和服务并入火山引擎(约 7 月底)。 | 中高。多家媒体报道,但数字为厂商自述 |
| 定价 | 免费版仍在。有未经证实的说法是商业标准版 ¥49/人/月、企业旗舰版 ¥99/人/月。 | 低。来源是单个博客,且该页面版本号与 8.0 矛盾,不可靠 |
| 舆情 | 无法判断。找到的几乎都是发布会和官方口径,偏推广,没有真实用户反馈。 | 低 |

### 主要信号
- 两家都在转向 Agent 和 AI 收费,Notion 走积分制,飞书捆绑豆包,AI 定价是最值得持续盯的变化。
- Notion 的 AI 付费墙(必须升级 Business)是它的舆情软肋。
- 飞书的组织重组加 8.0 重构,下期要观察迁移体验和权限、数据安全方面的反馈。

### 基线缺口(下期优先补)
1. 两家的官方定价页,当前数字都没有取到可靠值。
2. 飞书的真实用户舆情,应补知乎、脉脉、小红书、V2EX。
3. Notion 的 Reddit、G2 评价。

来源:
- [Notion 定价汇总 eesel](https://www.eesel.ai/blog/notion-pricing)
- [Notion 定价历史 PricingSaaS](https://pricingsaas.com/companies/notion)
- [Notion 官方博客 the-next-era-of-notion](https://www.notion.com/zh-cn/blog/the-next-era-of-notion)
- [Notion Trustpilot 评论](https://fi.trustpilot.com/review/notion.so)
- [Notion 价格上调的 DEV 文章](https://dev.to/kanta13jp1/notions-price-hike-in-2026-your-real-options-when-the-bill-goes-up-16jn)
- [飞书 8.0 发布报道 凤凰网](https://finance.ifeng.com/c/8wRABVmQILm)
- [飞书 8.0 报道 凤凰网](https://finance.ifeng.com/c/8wRgmNyERRs)
- [36氪相关报道](https://www.36kr.com/p/3919089423521670)

**需要你确认一个问题:** 要把这份基线保存成月报文件吗?如果要,我会写到 `docs/01-需求调研/竞品监控月报.md`(该文件目前不存在),请回复"保存"并告诉我你的产品名称;回复"不用"则只保留在对话里。

异动预警阈值(比如定价变动超过多少算预警)我放到下一轮再问,不影响这份基线。

## File changes in the project after the run

none (before/after SHA-256 manifests identical)
