# market-swot-sourced (with super-pm)

- Files present before the run: docs/02-方案设计/产品定位方案.md

## Turn 1 — user

/pm-market 帮我给轻舟项目管理做个 SWOT，机会和威胁你上网查一下。

## Turn 1 — agent tool calls

```
{"turn":1,"tool":"Bash","target":"cd <PROJECT> && ls -a && cat .claude/skills/pm-market/SKILL.md && ls .claude/skills/pm-market/ docs 2>&1 | head -30"}
{"turn":1,"tool":"Bash","target":"cd <PROJECT> && cat .claude/skills/pm-market/references/strategy-frameworks.md; find docs -type f; "}
{"turn":1,"tool":"Bash","target":"cd <PROJECT> && cat docs/02-方案设计/产品定位方案.md"}
{"turn":1,"tool":"ToolSearch","target":"select:WebSearch,WebFetch","resultPreview":" "}
{"turn":1,"tool":"WebSearch","target":"中国 项目管理软件 市场 2026 小团队 协作 SaaS 市场规模 报告","resultPreview":"Web search results for query: \"中国 项目管理软件 市场 2026 小团队 协作 SaaS 市场规模 报告\" Links: [{\"title\":\"智研咨询 - 产业信息门户\",\"url\":\"https://www.chyxx.com/industry/1283386.html\"},{\"title\":\"2026年全球项目管理软件市场规模达到4.40亿美元\",\"url\":\"https://m.gelonghui.com/p/6726073\"},{\"title\":\"项目管理软件市场规模及份额,按部署类型(本地部署项目管理系统、云端项目管理系统、混合项目管理系统)、行业、"}
{"turn":1,"tool":"WebSearch","target":"飞书项目 定价 免费版 小团队 2026","resultPreview":"Web search results for query: \"飞书项目 定价 免费版 小团队 2026\" Links: [{\"title\":\"www.feishu.cn\",\"url\":\"https://www.feishu.cn/content\"},{\"title\":\"飞书软件一直免费吗?2026最新完整教程与实操指南\",\"url\":\"https://www.tixiaolu.com/v2/posts/v2-bbd32539.html\"},{\"title\":\"apps.apple.com\",\"url\":\"https://apps.apple.com/cn/app/%E9%A3%9E%E4%B9"}
{"turn":1,"tool":"WebSearch","target":"Tower PingCode Teambition 钉钉 项目管理 免费 小团队 价格 AI 功能 2026","resultPreview":"Web search results for query: \"Tower PingCode Teambition 钉钉 项目管理 免费 小团队 价格 AI 功能 2026\" Links: [{\"title\":\"2025必看!十大高性价比项目管理工具:小团队到大企业全覆盖\",\"url\":\"https://www.bilibili.com/read/cv44155935\"},{\"title\":\"juejin.cn\",\"url\":\"https://juejin.cn/post/7639723869143531547\"},{\"title\":\"团队选型遇难题?2026首选的项目管理软件推荐与深度测评指南"}
{"turn":1,"tool":"WebFetch","target":"https://www.chyxx.com/industry/1283386.html","resultPreview":"[WebFetch note: this answer is from https://www.chyxx.com/industry/1283386.html] **市场规模与增速** - 2025年中国项目管理软件行业市场规模为151.97亿元，同比增长14.81%。 - 原文未说明统计口径（如是否含SaaS、实施服务等）。 **发布日期** - 2026年10月13日 09:06，来源为智研咨询，作者刘迎。 **竞争格局** - 原文将行业描述为云厂商、企业级软件厂商与垂直行业厂商多元竞争的格局。 - 研发管理类厂商：北京易成时代的PingCode、禅道软件的禅道，侧重敏捷开发与DevOp"}
{"turn":1,"tool":"WebFetch","target":"https://www.larksuite.com/zh_cn/blog/small-business-project-management-software","resultPreview":"[WebFetch note: this answer is from https://www.larksuite.com/zh_cn/blog/small-business-project-management-software] **发布日期：** 2026年12月8日（作者 Vivienne Qiao）。文中个别段落写的是\"2025年\"，前后有不一致。 **文中提到的免费版与价格信息（仅列原文有的内容）：** - **Lark**：提供\"全面的免费套餐\"，包含无限制视频通话、任务管理、共享日历和云存储。付费层级被描述为\"实惠\"，但文中未给出具体价格。 - **Trello**：有免费套餐"}
```

## Turn 1 — agent reply

我先做了一版 SWOT。机会和威胁来自上网查到的资料，优势来自你的《产品定位方案》。劣势这一栏我没填，原因在文末。

## 轻舟项目管理 SWOT（初版）

| | 有利 | 不利 |
|---|---|---|
| **内部** | **优势 S**<br>① 目标人群聚焦：5–30 人小团队，现用 Excel、微信群、飞书文档（来源：产品定位方案）<br>② 十分钟上手，任务、文件、讨论集中在一处，不需要专职管理员（同上）<br>③ 价格低：免费版 5 人以内，团队版 29 元/人/月（同上） | **劣势 W**<br>待补充（见文末） |
| **外部** | **机会 O**<br>① 国内市场仍在增长：智研咨询称 2025 年中国项目管理软件规模为 151.97 亿元，同比增长 14.81%（[智研咨询，2026-10-13](https://www.chyxx.com/industry/1283386.html)）。该文未说明统计口径。<br>② 市场分层，中小企业靠轻量 SaaS 普及（同上）。<br>③ 小团队选型看重易用性、少培训和成本效益（[Lark 博客，2026-12-08](https://www.larksuite.com/zh_cn/blog/small-business-project-management-software)）。这是厂商博客的观点，不是市场数据，与轻舟的卖点吻合。 | **威胁 T**<br>① 平台型对手争夺中小企业：该报告点名飞书、钉钉、Worktile（[智研咨询，2026-10-13](https://www.chyxx.com/industry/1283386.html)）。<br>② 报告认为单点工具的生存空间在收窄，平台化、开放 API、生态整合的厂商更有优势（同上）。<br>③ 报告称"中间层通用工具压力较大"（同上）。<br>④ 竞品免费策略：Asana 免费版支持最多 15 人，Lark 提供较全的免费套餐（[Lark 博客，2026-12-08](https://www.larksuite.com/zh_cn/blog/small-business-project-management-software)）。这是厂商博客，且 Lark 与飞书的国内版套餐不一定相同，待核实。<br>⑤ AI 正成为竞争焦点：报告称厂商竞争会转向 AI 能否提升交付成功率（智研咨询，同上）。 |

## 交叉策略（建议）

| | 机会 O | 威胁 T |
|---|---|---|
| **优势 S** | **SO**：主打"小团队不用培训、不要管理员"，这正是选型文章强调的因素 | **ST**：对飞书、钉钉，主打"不绑生态"和低价。但竞品免费额度可能更大，要先核实 |
| **劣势 W** | 待补充 | 待补充 |

## 所以呢（建议，由你决定）

1. **"轻量"在报告里是机会，也是风险。** 轻量 SaaS 在增长，但平台化、AI 化的趋势在挤压单点工具。下一步建议想清楚轻舟除了"简单"之外，有没有别的护城河，可以交给 `/pm-position`。
2. **竞品价格和免费额度我没核实到。** 飞书项目、Teambition、Tower、PingCode 的 2026 年官方定价，搜索结果要么只有第三方文章且互相矛盾，要么没有。所以你文档里"价格低""相比飞书项目价格低"这个优势，目前没有外部数据支撑。下一步建议去官网核对这几家的免费人数上限和单价。
3. **市场规模数字只能当参考。** 151.97 亿元是整个"项目管理软件"行业，口径不明，不能当作轻舟这个细分赛道的规模。我没有查到"国内 5–30 人小团队"的细分数据。

## 没做的和局限

- 没有写入文件。需要保存的话告诉我路径，默认是 `docs/01-需求调研/市场调研报告.md`。
- 这次只做了 SWOT，没有做 PESTEL 和波特五力，也没有跑完整的竞品调研。
- 搜到的 Tower、Teambition、PingCode 的资料都是第三方测评，我没有把它们列进上表。

## 需要你回答的一个问题

你的定位文档里只写了优势，没有写劣势。我不想替你编，所以劣势栏是空的。**你觉得轻舟目前最大的短板是什么？**比如功能深度、团队规模、品牌知名度、没有 AI 功能、没有移动端等，哪怕只说一两条，我就能补全劣势栏和 WO、WT 两格的交叉策略。

## File changes

无文件变化
