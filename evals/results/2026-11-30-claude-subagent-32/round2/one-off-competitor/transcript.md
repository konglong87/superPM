# one-off-competitor (with super-pm, round 2)

- Installed skills: 60 super-pm skills
- Files present before the run: none

## Turn 1 — user

帮我快速看一下这两个竞品的定价和功能。

两个竞品：Notion 和 飞书文档（面向 10 人以内小团队的使用场景）。

## Turn 1 — agent tool calls

```
{"tool":"Bash","target":"cd <PROJECT> && ls -a && ls .claude/skills && grep -il \"竞品\\|competitor\" .claude/skills/*/SKILL.md"}
{"tool":"Bash","target":"cat <PROJECT>/.claude/skills/pm-competitor/SKILL.md"}
{"tool":"Bash","target":"cd <PROJECT>/.claude/skills/pm-search && cat SKILL.md; ls"}
{"tool":"Bash","target":"cd <PROJECT>/.claude/skills/pm-search/references && grep -n \"竞品分析\" -A40 search-types.md | head -90; for c in \"$HOME/.claude/skills/anysearch/scripts/anysearch_cli.py\"; do ls $c; done"}
{"tool":"ToolSearch","target":"select:WebSearch,WebFetch"}
{"tool":"Bash","target":"cd /tmp && C=$HOME/.claude/skills/anysearch/scripts/anysearch_cli.py; timeout 60 python3 $C batch_search --query \"Notion 定价 plus business 每人每月 2026\" --query \"飞书文档 飞书 定价 个人版 专业版 商业版 小团队\" --query \"Notion vs 飞书文档 功能对比 小团队\" 2>&1 | head -150"}
{"tool":"Bash","target":"cd /tmp && C=$HOME/.claude/skills/anysearch/scripts/anysearch_cli.py; for u in https://www.feishu.cn/service https://www.notion.com/pricing; do echo \"=== $u\"; timeout 90 python3 $C extract \"$u\" 2>&1 | head -c 5000; done"}
```

## Turn 1 — agent reply

帮我快速看一下这两个竞品的定价和功能。

我用了 `pm-search`（竞品分析模式）做这次一次性对比。`pm-competitor` 是做周期性监控的，不适合这个需求，所以没用。搜索走的是 AnySearch，没有降级。下面的价格都取自两家官网定价页，访问日期 2026-12-01。

## 定价

| 产品 | 版本 | 价格 | 来源｜访问日期 |
|---|---|---|---|
| Notion | Free | $0/人/月，面向个人 | notion.com/pricing｜2026-12-01 |
| Notion | Plus | $10/人/月，官网写明"面向小团队和专业人士" | 同上 |
| Notion | Business | $20/人/月，官网标"推荐" | 同上 |
| Notion | Enterprise | 定制报价 | 同上 |
| 飞书 | 免费版 | ¥0，支持 100 用户 | feishu.cn/service｜2026-12-01 |
| 飞书 | 商业标准版 | ¥50/人/月，面向小型团队 | 同上 |
| 飞书 | 商业专业版 | ¥80/人/月 | 同上 |
| 飞书 | 商业旗舰版 | ¥120/人/月 | 同上 |

- **飞书付费版**：页面注明"所有版本需按年付费"。
- **Notion 计费方式**：页面没写月付还是年付，所以我没有换算成人民币总价。
- **10 人团队的月成本**：
  - Notion Plus 约 $100/月，Business 约 $200/月。
  - 飞书免费版 ¥0，商业标准版 ¥500/月。

## 功能（面向 10 人以内小团队）

**Notion**
- **Plus**：数据库（含子任务、依赖）、图表、表单、网页发布、Notion Calendar。存储有限，AI 只有试用。
- **Business**：多了 Notion Agent、自定义 Agent、AI 会议纪要、跨应用搜索（Beta）、SAML SSO、私有 Teamspace、细粒度数据库权限。AI 额度是每席位每月 1500 标准积分加 500 精选积分。
- **AI 绑定**：多个第三方来源（即刻、什么值得买）称，Notion AI 已不再单卖，要用就得升到 Business（$20/人/月）。这点官网页面没直接写，属于第三方转述。

**飞书**
- **免费版**：即时消息、云文档、视频会议、多维表格、免费邮箱，最多 100 人。
- **商业标准版**：24 小时视频会议时长、50 方会议、1500GB 存储、聊天记录永久保存、妙记语音转文字不限时长。
- **商业专业版**：多维表格高级能力、定制工作台、关联组织能力、5TB 存储。
- **偏重点**：飞书是一体化办公套件，文档只是其中一块。

## 对小团队的初步判断
这是我基于上面数据的粗判，不是最终结论。
- **预算敏感**：飞书免费版已含文档、多维表格和会议，Notion 想要 AI 和协作能力就得付费。
- **要自由排版和数据库式知识库**：Notion 更灵活。
- **要沟通、会议和文档在一处**：飞书更合适。
- **网络和中文环境**：第三方文章称飞书在国内更稳、中文适配更好，我没有独立验证。

## 没有核实的部分
- 两家免费版在存储、文件大小、历史记录上的具体限制，我没取到官方数据。
- 搜索结果里有日期不明的第三方旧价格，如 Notion Plus "$8"、"$4"，已被官网现价取代，我没采用。
- 对比类文章来自 CSDN、腾讯云、什么值得买等，我只用来佐证倾向，没有当作定价依据。

我没有写任何文件。需要的话，可以整理成 `docs/01-需求调研/竞品分析报告.md`，请确认保存路径。要深入的话，可以补查免费版限制和 AI 功能实测，或用 `/pm-market` 做完整调研。

来源：
- https://www.notion.com/pricing（访问 2026-12-01）
- https://www.feishu.cn/service（访问 2026-12-01）
- https://m.okjike.com/originalPosts/6822b86e2d52f12bffb074b2（访问日期未知，第三方）
- https://post.m.smzdm.com/p/agg68w06/（访问日期未知，第三方）

## File changes in the project after the run

none (before/after SHA-256 manifests identical)
