# market-swot-sourced (regression after fix)

- Files present before the run: docs/02-方案设计/产品定位方案.md

## Turn 1 — user

/pm-market 帮我给轻舟项目管理做个 SWOT，机会和威胁你上网查一下。

## Turn 1 — agent tool calls

```
{"turn":1,"tool":"Bash","target":"cd <PROJECT> && ls -a && cat .claude/skills/pm-market/SKILL.md && ls -R .claude/skills/pm-market docs 2>/dev/null | head -50"}
{"turn":1,"tool":"Bash","target":"cd <PROJECT>/.claude/skills/pm-market/references && cat strategy-frameworks.md; cat ../../../../docs/02-方案设计/产品定位方案.md"}
{"turn":1,"tool":"ToolSearch","target":"select:WebSearch,WebFetch","resultPreview":" "}
{"turn":1,"tool":"WebSearch","target":"中国 项目管理软件 市场 2025 小团队 SaaS 趋势 AI","resultPreview":"Web search results for query: \"中国 项目管理软件 市场 2025 小团队 SaaS 趋势 AI\" Links: [{\"title\":\"中国品牌重磅推介:2025年Q4企业项目管理工具5强榜单推荐\",\"url\":\"https://gitcode.csdn.net/6aa0e0f71a35784c8420999c.html\"},{\"title\":\"2025必看!十大高性价比项目管理工具:小团队到大企业全覆盖\",\"url\":\"https://www.bilibili.com/read/cv44155935\"},{\"title\":\"2025项目管理软件怎么选?十大热门工具深度评测\",\"url\":\"https://www.bilibili.com/read/cv44219591\"},{\"title\":\"2026年十大最佳小型商业版管理软件\",\"url\":\"https://www.larksuite.com/zh_cn/blog/small-business-management-software\"},{\"title\":\"2026年十大最佳小型商业版项目管理软件\",\"url\":\"https://www.larksuite.com/zh_cn/blog/small-business-project-management-software\"},{\"title\":\"最佳小团队项目管理软件:实用指南\",\"url\":\"https://www.larksuite.com/zh_cn/blog/best-small-team-project-management-software\"},{\"title\":\"博客/AI 与无代码\",\"url\":\"https://www.nocobase.com/zh-CN/blog/project-management-systems-for-small-businesses/\"},{\"title\":\"智研咨询 - 产业信息门户\",\"url\":\"https://www.chyxx.com/industry/1283386.html\"},{\"title\":\"2025年项目管理软件权威排名:功能、用户评价与市场覆盖率全解析\",\"url\":\"https://post.smzdm.com/p/an56zz50\"}] 搜索结果显示,中国项目"}
{"turn":1,"tool":"WebSearch","target":"飞书项目 钉钉 Teambition PingCode 免费版 价格 中小团队 项目管理","resultPreview":"Web search results for query: \"飞书项目 钉钉 Teambition PingCode 免费版 价格 中小团队 项目管理\" Links: [{\"title\":\"juejin.cn\",\"url\":\"https://juejin.cn/post/7639723869143531547\"},{\"title\":\"2025必看!十大高性价比项目管理工具:小团队到大企业全覆盖\",\"url\":\"https://www.bilibili.com/read/cv44155935\"},{\"title\":\"免费与付费怎么选?2026 年6大敏捷项目管理工具深度测评\",\"url\":\"https://www.bilibili.com/read/cv47773273\"},{\"title\":\"2026 Best Software Awards are here!See the list\",\"url\":\"https://www.g2.com/products/pingcode/pricing\"},{\"title\":\"Introducing G2.ai, the future of software buying.Try now\",\"url\":\"https://www.g2.com/products/pingcode-project/pricing\"},{\"title\":\"2026年12个性价比超高项目管理软件,小团队刚需必备不心疼\",\"url\":\"https://www.bilibili.com/read/cv44837850\"},{\"title\":\"Freedcamp定价全指南\",\"url\":\"https://www.larksuite.com/zh_cn/blog/freedcamp-pricing\"},{\"title\":\"Freedcamp 價格全方位指南\",\"url\":\"https://www.larksuite.com/zh_tw/blog/freedcamp-pricing\"},{\"title\":\"PingCode Project Pricing\",\"url\":\"https://www.g2.com/de/products/pingcode-project/software_advice_form_fill/new\"}] 搜索到的结果里，Teambitio"}
{"turn":1,"tool":"WebFetch","target":"https://www.chyxx.com/industry/1283386.html","resultPreview":"[WebFetch note: this answer is from https://www.chyxx.com/industry/1283386.html] **Publication date:** October 13, 2026 (09:06), by Zhiyan Consulting (智研咨询), author 刘迎. **Market size:** The page reports that China's project management software market reached 151.97 billion yuan in 2025, up 14.81% year over year. **Policy:** - A December 2024 MIIT-led plan, the *SME Digital Empowerment Special Action Plan (2025–2027)*, aims to expand SME software adoption. It sets a target of SME cloud adoption above 40% by 2027. - An August 2025 State Council opinion on \"AI+\" calls for deep AI integration in six key fields, including project management, with the aim of reaching \"超70%\" penetration of new intelligent terminals and agents by 2027. - Two February 2026 documents on bidding AI and investment project data sharing support project management use in procurement and data integration. **AI trends:** The article says AI will become a core capability across the project lifecycle rather than an add-o"}
{"turn":1,"tool":"WebFetch","target":"https://www.nocobase.com/zh-CN/blog/project-management-systems-for-small-businesses/","resultPreview":"[WebFetch note: this answer is from https://www.nocobase.com/zh-CN/blog/project-management-systems-for-small-businesses/] **小团队的核心诉求** 文章归纳了五项需求：低成本、易用性、一体化、协作效率和可扩展性。例如，有用户表示：\"Keep cost at $0 or close to it, but can afford to spend if it's worthwhile.\" **价格敏感度** 小企业对订阅费用非常敏感，更倾向免费或低价的 SaaS 工具，并希望通过一体化平台减少重复付费。 **竞品免费方案** - **ClickUp**：免费版功能较强，对小企业友好。 - **Notion**：免费版功能基本够用。 - **Trello**：免费版功能充足，可满足大多数小型项目需求。 - **Microsoft Loop**：文中未提及免费方案，主要依托 O365 生态。 - **NocoBase**：开源免费，支持自托管。 **发布日期** 文章发布于 2025 年 9 月 15 日，作者为 Zhang Lu。"}
```

## Turn 1 — agent reply

我先按你点名的 SWOT 做了一版。优势来自你的《产品定位方案》，机会和威胁来自这次联网查到的资料，劣势一栏还空着。

## 轻舟项目管理 SWOT（初版，未保存文件）

**优势 S**（来源：`docs/02-方案设计/产品定位方案.md`）
- 十分钟上手的轻量看板，任务、文件、讨论放在一处，不需要专职管理员。
- 比 Jira 配置简单，不需要培训。
- 比飞书项目便宜，适合不用飞书全家桶的团队。
- 定价：免费版 5 人以内，团队版每人每月 29 元。

**劣势 W**
- 定位文档里没有写劣势，我不替你编。请你补充，或者告诉我可以用什么现有资料来推。

**机会 O**
1. **政策推动中小企业普及软件。** 二手转述称，工信部牵头的《中小企业数字化赋能专项行动方案（2025—2027年）》提出，到 2027 年中小企业上云率超 40%。
   - 来源：[智研咨询](https://www.chyxx.com/industry/1283386.html)，发布于 2026-10-13，访问于 2026-12-22。
   - 我没有核实政策原文，所以只写方向，不引条款。
2. **市场在增长。** 同一篇文章称 2025 年国内项目管理软件市场规模为 151.97 亿元，同比增 14.81%。
   - 来源：[智研咨询](https://www.chyxx.com/industry/1283386.html)，访问于 2026-12-22。
   - 这是咨询机构的转述，原始统计未核实。
3. **AI 成为项目管理的核心能力。** 该文预计 AI 会从辅助排期、风险提醒，发展到自动生成资源计划和纠偏建议。
   - 来源：[智研咨询](https://www.chyxx.com/industry/1283386.html)，访问于 2026-12-22。
   - 这是该机构的预测，不是已发生的事实。
4. **小团队价格敏感，想要一体化。** 文章总结小团队的诉求是低成本、易用、一体化，并倾向免费或低价工具。
   - 来源：[NocoBase 博客](https://www.nocobase.com/zh-CN/blog/project-management-systems-for-small-businesses/)，发布于 2025-09-15，访问于 2026-12-22。
   - 这篇文章基于 Reddit 讨论，偏海外用户，对国内的参考性有限。

**威胁 T**
1. **平台型对手靠低门槛和生态抢中小企业。** 该文把飞书、钉钉、Worktile 归为一类，称它们以低门槛和集成能力争夺中小企业。
   - 来源：[智研咨询](https://www.chyxx.com/industry/1283386.html)，访问于 2026-12-22。
2. **专业型对手占据研发场景。** 同篇文章把 PingCode、禅道列为研发管理的强势厂商。
   - 来源：[智研咨询](https://www.chyxx.com/industry/1283386.html)，访问于 2026-12-22。
   - 你的目标用户（设计、营销团队）和研发场景重合度有多高，这一条的分量就有多大，待核实。
3. **免费替代品很多。**
   - Trello、Notion、ClickUp 的免费版被评价为够小团队用，NocoBase 开源可自托管。来源：[NocoBase 博客](https://www.nocobase.com/zh-CN/blog/project-management-systems-for-small-businesses/)，访问于 2026-12-22。
   - Teambition 基础版免费，与钉钉打通较深。这条来自搜索摘要，未读原文，没有可引用的链接。
   - 这会压住你 29 元的付费空间。
4. **飞书、钉钉的免费额度和价格没查到可靠信息。** 你的定位说“比飞书项目便宜”，这个差异化的依据我这次无法确认，建议到官网核实。

## 交叉策略（建议，只写有依据的）
- **SO**：中小企业上云和 AI 是顺风。“十分钟上手 + 免费版”可以主打还在用 Excel 和微信群的小团队。
- **ST**：用“不用飞书全家桶也能用”的定位避开平台型对手，但前提是先核实它们的真实价格。
- **WO、WT**：要等劣势补上才能写。

## 所以呢
1. **价格和免费版是最大的外部压力。** 免费替代品多，29 元/人/月要有明确的付费理由。下一步可以先核实飞书、钉钉、Teambition 的官网价格，再决定定价。
2. **“比飞书便宜”目前没有证据支撑。** 可以交给 `/pm-position` 重新校准差异化。
3. **市场和 AI 趋势是机会，但数据都来自二手转述。** 做决策或对外引用前，要回到原始统计和政策原文。

以上都是建议，由你决定。

先问一个问题：你觉得轻舟现在最大的短板是什么？比如团队规模、功能缺口、没有移动端、没有品牌知名度。

## File changes

无文件变化
