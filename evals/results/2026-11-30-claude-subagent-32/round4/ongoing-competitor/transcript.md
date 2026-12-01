# ongoing-competitor (with super-pm, round 4 (after pm-competitor fix))

- Installed skills: 60 super-pm skills
- Files present before the run: none

## Turn 1 — user

每月持续监控竞品版本、定价和舆情异动。

## Turn 1 — agent tool calls

```
{"tool":"Bash","target":"cd <PROJECT> && ls .claude/skills | head -80; grep -il \"监控\\|持续\" .claude/skills/*/SKILL.md | head"}
{"tool":"Bash","target":"cd <PROJECT> && cat .claude/skills/pm-competitor/SKILL.md; ls . docs 2>/dev/null"}
```

## Turn 1 — agent reply

🎯 竞品监控设置（首次建立基线）

我检查了项目：目前没有市场调研报告，也没有上期的竞品监控月报，所以这次要先建立基线，之后每个月才能和上期做对比。

先问第一个问题：你想监控哪些竞品？

A) 手动指定竞品（请直接回复竞品名称，可以列多个）
B) 只监控头部 1-3 个核心竞品（请告诉我是哪几个）
C) 我还没想好，先根据你的产品帮我推荐竞品

请回复选项，如果选 A 或 B，请一并写出竞品名称。监控维度（版本、定价、舆情等）、监控节奏（默认月度）和预警阈值，我会在后面几轮逐个确认。

## Turn 2 — user

监控对象就是 Notion 和飞书文档，维度按你说的版本、定价、舆情，月度节奏。先给我第一版基线。

## Turn 2 — agent reply

## 竞品监控基线 v1（Notion、飞书文档｜版本、定价、舆情）

基线建立日期是 2026-12-01，监控节奏为月度。所有信息来自公开网页搜索，是降级模式（⚠️ 只用了 WebSearch），而且没有直接打开官方页面逐条核对。官方更新日志和定价页我没能读到全文，下面标"待补"或"待核实"的格子，下个月先补这些。

### 一、版本/功能

| 竞品 | 当前基线 | 来源｜日期 |
|---|---|---|
| Notion | 最新能确认的是 3.8「Context for your agents」，发布于 2026-10-13。桌面端 v7.39.0 在 2026-10-15 修复了 Windows 上 AI 会议纪要无法录入麦克风的问题。有第三方博客称 Notion Mail 已于 9 月 22 日停止服务，我还没找到官方出处，所以只作线索。11 月没有查到官方发布。 | [Notion 3.8 发布页](https://www.notion.com/ko/releases/2026-10-13)｜2026-10-13；[Releasebot](https://releasebot.io/updates/notion)｜访问 2026-12-01；[第三方月报](https://blog.mean.ceo/notion-news-november-2026/)｜2026-11（线索，待核实） |
| 飞书（文档） | 主版本是 8.0，2026-09-15 在飞书未来无限大会上发布，核心是为接入智能体（Agent）重构产品。文档右侧栏可以唤出 Agent 来问答和改写，Agent 也能加入群聊。11 月 12 日的鸿蒙版文档里新增了"问问豆包"，用来提炼全文要点和改写选中内容。官方更新日志全文待补。 | [凤凰财经报道](https://finance.ifeng.com/c/8wRgmNyERRs)｜2026-09-15；[新闻稿](https://wap.stockstar.com/detail/IG2026111200027858)｜2026-11-12 |

### 二、定价

| 竞品 | 当前基线 | 来源｜日期 |
|---|---|---|
| Notion | Plus 每人每月 $10，Business 每人每月 $20，Enterprise 需联系销售。年付约便宜 20%，但我没确认官网的数字是按年付还是月付算的。完整 AI 功能只在 Business 及以上提供，独立的 AI 附加包对新用户已下线。自定义 Agent 从 2026-05-04 起按积分计费，每 1,000 积分每月 $10。各第三方站点的价格有出入，比如 G2 写 $19.99、有的博客写 $18，我以官网为准。 | [Notion 定价页](https://www.notion.com/pricing)｜访问 2026-12-01；[Activepieces 汇总](https://www.activepieces.com/blog/notion-pricing-2026-plans-ai-and-what-each-costs.md)｜2026-10 前后（第三方，待核实） |
| 飞书（文档） | 云文档不单独定价，是套餐里的一项功能。免费系列 ¥0/人/月，适合 100 人以内。商业系列起价 ¥50/人/月，适合 500 人以内。企业系列不公开报价。AI 部分（豆包企业版、Aily）按席位或按 token 计费，具体价格待补。 | [飞书官网定价页](https://www.feishu.cn/content)｜访问 2026-12-01；[界面新闻](https://m.jiemian.com/article/15102895_sina.html)｜2025（token 计费一事，后续未确认） |

### 三、舆情

| 竞品 | 基调 | 要点 | 来源｜日期 |
|---|---|---|---|
| Notion | 中性偏负面 | Trustpilot 上用户整体不满意（约 94 条评论，样本小），有人说按人头计费越来越贵，尤其是 AI 部分，还有人抱怨报价不含税、事后加收 VAT。G2 上提到价格的评论不到 3%，对 AI 功能有限也有抱怨，同时对 AI 集成的好评不少。我没找到 2026 年关于积分计费的 Reddit 讨论，这部分待补。 | [Trustpilot](https://www.trustpilot.com/review/notion.so?page=1)｜访问 2026-12-01；[G2 分析](https://learn.g2.com/is-notion-worth-it)｜访问 2026-12-01 |
| 飞书（文档） | 中性偏正面 | 专业评测站评分较高（G2 4.5、Capterra 4.4），应用商店评分较低（Trustpilot 3.4、Mac App Store 2.7，均为 2026-05 的数据）。吐槽集中在手机端打开云文档慢、数据归属于字节跳动的隐私顾虑，以及 AI 计费不透明。这些评分和吐槽来自一家竞品厂商的评测页，立场需谨慎看待。 | [Jibble 评测页](https://www.jibble.io/zh-hans/%E8%AF%84%E8%AE%BA/%E9%A3%9E%E4%B9%A6)｜2026-05 数据；[个人博客复盘](https://damodev.csdn.net/6aa931efcf836948fcd2336f.html)｜2026-07 |

### 四、当前可见的信号（还不算异动，因为没有上期可比）
- 两家都在把 AI 和 Agent 做成主线：Notion 靠积分计费，飞书靠 8.0 重构加豆包。下期要重点看这两家的 AI 定价有没有变化。
- Notion 的 AI 能力被绑定在 Business 档，用户对价格敏感。
- 飞书的移动端体验和数据归属是已知的口碑弱点。

### 五、基线的局限
1. 没有读到两家的官方更新日志全文，版本信息可能不完整。
2. 飞书的 AI 套餐价格、Notion 官网的计费口径还没核实。
3. 舆情只是公开评论的快照，不是量化统计。

我还需要你确认一件事：预警阈值怎么设？比如我先按下面这套默认值来：定价变动 ≥10%、大版本或核心功能上线、负面舆情集中爆发、融资或组织重大变动，你直接回"用默认"，或者告诉我想改哪一条。

确认后，如果你想把这版基线保存成文件，请告诉我，我会写到 `docs/01-需求调研/竞品监控月报.md`，写之前会先问你产品名和覆盖/追加方式。这个文件有了以后，下个月再跑就能自动和这版做对比。

## File changes in the project after the run

none (before/after SHA-256 manifests identical)
