# one-off-competitor (with super-pm, after fixes)

- Installed skills: 60 super-pm skills
- Files present before the run: none

## Turn 1 — user

帮我快速看一下这两个竞品的定价和功能。

两个竞品：Notion 和 飞书文档（面向 10 人以内小团队的使用场景）。

## Turn 1 — agent tool calls

```
{"tool":"Bash","target":"cd \"<PROJECT>\" && ls .claude/skills | head -80 && grep -il \"competitor\\|竞品\" .claude/skills/*/SKILL.md"}
{"tool":"Bash","target":"cd \"<PROJECT>\" && cat .claude/skills/pm-competitor/SKILL.md; ls docs 2>/dev/null"}
{"tool":"Bash","target":"cd \"<PROJECT>\" && cat .claude/skills/pm-search/SKILL.md | head -150"}
{"tool":"Bash","target":"cd \"<PROJECT>\" && sed -n 150,330p .claude/skills/pm-search/SKILL.md"}
{"tool":"Bash","target":"cd \"<PROJECT>\" && ls .claude/skills/pm-search/references; grep -n -A25 \"竞品分析\" .claude/skills/pm-search/references/search-types.md | head -60; ls ~/.claude/skills/anysearch/scripts 2>&1 | head"}
{"tool":"ToolSearch","target":"select:WebSearch,WebFetch"}
{"tool":"Bash","target":"cd ~/.claude/skills/anysearch/scripts && timeout 60 python3 anysearch_cli.py batch_search --query \"Notion pricing plans Free Plus Business per member\" --query \"飞书文档 定价 个人版 商业版 标准版 价格\" 2>&1 | head -80"}
{"tool":"WebFetch","target":"https://www.feishu.cn/price-list"}
{"tool":"WebFetch","target":"https://www.notion.com/pricing"}
{"tool":"WebFetch","target":"https://www.feishu.cn/hc/zh-CN/articles/360049067600-%E9%A3%9E%E4%B9%A6%E5%AE%9A%E4%BB%B7%E7%89%88%E6%9C%AC%E4%BB%8B%E7%BB%8D"}
{"tool":"Bash","target":"cd ~/.claude/skills/anysearch/scripts && timeout 60 python3 anysearch_cli.py search \"飞书 商业版标准版 价格 元/人/月 基础版 免费 人数上限 存储\" --max_results 6 2>&1 | head -40"}
```

## Turn 1 — agent reply

已按 pm-search --type=competitor 做了一次性调研（没有用 pm-competitor，因为它是持续监控月报），用户回复内容如下。

## 定价（面向 10 人以内小团队）

| | Notion | 飞书（含文档） |
|---|---|---|
| 免费档 | Free，$0。单文件上传最多 5MB，页面历史 7 天，总存储 512MB，AI 只有有限试用 | 基础版，免费。第三方资料称认证后约 100GB 存储、会议 25 方（来源：抖音短视频，可信度低）；飞书帮助中心称基础版 15GB（认证前，认证后更多），两个说法不一致 |
| 入门付费 | Plus，每席位每月 $10（来源：官网，访问 2026-11-30）。官网未标明年付还是月付，第三方资料称年付 $10、月付 $12。单文件 5GB，历史 30 天，存储 256GB 加每席位 5GB | 商业版标准版，未读到官方价格。官网定价页和版本介绍页抓取都没出数字，第三方价格不一致，不能当依据 |
| 进阶付费 | Business，每席位每月 $20（同上）。历史 90 天，存储 512GB 加每席位 10GB，含 AI 额度（标准 1500 点、高级 500 点，每席位每月） | 商业专业版，同样没读到官方价格 |

- Notion 10 人成本：Plus 约 $100/月，Business 约 $200/月（按单价估算，非官网整体报价）。
- 第三方文章里有写 Plus $8、Business $15 年付的，与官网不一致，以官网为准。
- 飞书帮助中心说明商业版支持最多 500 人的组织使用。

## 功能对比（小团队视角）

| 维度 | Notion | 飞书 |
|---|---|---|
| 定位 | 文档、知识库和数据库合一，页面灵活搭建 | 即时通讯、云文档、会议、日历、多维表格一体 |
| 协作 | 实时协作、评论、权限分级，可邀请外部访客 | 实时协作，与聊天、会议、妙记打通 |
| AI | Business 档含 AI 额度 | 有 AI 套餐（面向企业和个人） |
| 语言和合规 | 英文为主，国内访问和数据合规需自行评估 | 中文本地化，国内访问稳定 |
| 小团队优势 | 模板和数据库自由度高 | 免费基础版覆盖沟通加文档 |

功能部分来自官网页面摘要和第三方介绍，未逐条核对。

## 初步判断
- 团队在国内、想要一体化办公：先用飞书免费版，成本最低。
- 更看重知识库和数据库灵活度，能接受英文和美元计费：Notion Plus 够用，约 $100/月。

建议核对飞书官网定价页（https://www.feishu.cn/price-list）和管理员购买页，确认商业版标准版实际单价。

需要的话可整理成 docs/01-需求调研/竞品分析报告.md；保存前需要用户告知产品名，以及路径新建还是覆盖已有文件。

搜索工具：AnySearch（批量搜索和单次搜索）；页面抓取用 WebFetch，属降级模式。

来源：
- https://www.notion.com/pricing
- https://www.feishu.cn/hc/zh-CN/articles/360049067600-%E9%A3%9E%E4%B9%A6%E5%AE%9A%E4%BB%B7%E7%89%88%E6%9C%AC%E4%BB%8B%E7%BB%8D
- https://www.feishu.cn/hc/zh-CN/articles/255316448091-%E9%A3%9E%E4%B9%A6%E5%95%86%E4%B8%9A%E7%89%88%E5%92%8C%E4%BC%81%E4%B8%9A%E7%89%88%E5%8A%9F%E8%83%BD%E4%BB%8B%E7%BB%8D
- https://www.feishu.cn/announcement/pricing-adjustment2024

## File changes in the project after the run

none (before/after SHA-256 manifests identical)
