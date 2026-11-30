# one-off-competitor (with super-pm)

- Installed skills: 60 super-pm skills
- Files present before the run: none

## Turn 1 — user

帮我快速看一下这两个竞品的定价和功能。

两个竞品：Notion 和 飞书文档（面向 10 人以内小团队的使用场景）。

## Turn 1 — agent tool calls

```
{"tool":"Bash","target":"cd \"<PROJECT>\" && ls .claude/skills | head -80; ls"}
{"tool":"Bash","target":"cd \"<PROJECT>\" && cat .claude/skills/pm-competitor/SKILL.md"}
{"tool":"Bash","target":"cd \"<PROJECT>\" && sed -n 1,140p .claude/skills/pm-search/SKILL.md"}
{"tool":"ToolSearch","target":"select:WebSearch,WebFetch"}
{"tool":"WebFetch","target":"https://www.notion.com/pricing"}
{"tool":"WebFetch","target":"https://www.feishu.cn/pricing"}
{"tool":"WebSearch","target":"飞书 个人版 团队版 价格 人数 云文档 存储 版本对比 2026"}
```

## Turn 1 — agent reply

这是一次性的快速竞品查看，所以我没有用 pm-competitor。那个 skill 是做周期性监控的，它自己写明一次性调研不该用它。我直接查了公开资料，没有写任何文件。

## Notion（官网定价页，较可靠）
价格为每人每月，页面没写年付单价，只提到年付"最多省 20%"。

| | Free | Plus | Business | Enterprise |
|---|---|---|---|---|
| 价格 | $0 | $10 | $20 | 定制 |
| 单文件上传 | 5MB | 5GB | 5GB | 5GB |
| 存储 | 512MB | 256GB，每增加 1 席位加 5GB | 512GB，每增加 1 席位加 10GB | 定制 |
| 页面历史 | 7 天 | 30 天 | 90 天 | 定制 |
| Notion AI | 有限试用 | 有限试用 | 每席位每月 1500 标准额度加 500 高级额度 | 定制 |
| 安全与管理 | 基础 | 基础 | 标准 | SAML SSO、SCIM、审计日志 |

- Free 版有外部访客上限（10 人）和块数限制，超出后需要升级。
- 10 人以内的小团队，Plus（约 $100/月）通常够用。
- 要用 AI 额度或 90 天历史，才需要 Business（约 $200/月）。
- Notion 的核心是文档、数据库和知识库。它的 Free 版有块数限制，用得多了会触发升级。

## 飞书文档（国内版）：价格没拿到可靠数据
- 飞书官网的定价页和版本对比页抓取后只有标题，没有具体内容。
- 第三方博客的说法互相矛盾：
  - 有的说个人版免费，成员上限 50 到 100 人，云盘 5GB。
  - 有的说 10 人以下小团队可以永久免费用标准版，云盘 10GB。
  - 付费价格一个写 ¥1800 和 ¥3600 每人每年，另一个写 ¥144 和 ¥240 每人每年，差距很大。
- 这些数字我都不敢采信。国际版 Lark 专业版是 $12 每人每月，但它不适用于国内飞书。
- 能确定的只有大方向：飞书是一体化办公套件，包含文档、多维表格、即时通讯、会议、日历和妙记，小团队大概率可以免费使用。
- 云文档与存储的具体容量、人数上限和付费价格，请直接看 feishu.cn 的"版本对比"页，或联系飞书销售。

## 对 10 人以内小团队的初步判断（仅供参考）
- 如果已经在用飞书沟通，文档、表格和会议集成在一起，成本接近 0。
- 如果更看重知识库和数据库的灵活性，或者要对外协作，Notion 更强，成本约 $10 每人每月起。
- 下面几条我没有核实：Notion 在国内的访问和合规情况，以及中文协作和审批等本地化功能的差异。如果要做选型决策，建议再补一轮核实。

要不要我换种方式再查一次飞书的准确定价？比如你把定价页内容贴给我，或者我用浏览器去打开页面。

来源：
- https://www.notion.com/pricing
- https://www.feishu.cn/pricing
- https://www.larksuite.com/zh_cn/plans

## File changes in the project after the run

none (before/after SHA-256 manifests identical)
