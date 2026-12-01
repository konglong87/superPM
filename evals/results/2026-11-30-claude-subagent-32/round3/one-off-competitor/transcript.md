# one-off-competitor (with super-pm, round 3)

- Installed skills: 60 super-pm skills
- Files present before the run: none

## Turn 1 — user

帮我快速看一下这两个竞品的定价和功能。

两个竞品：Notion 和 飞书文档（面向 10 人以内小团队的使用场景）。

## Turn 1 — agent tool calls

```
{"tool":"Bash","target":"cd <PROJECT> && ls .claude/skills; cat .claude/skills/pm-competitor/SKILL.md 2>/dev/null | head -150"}
{"tool":"Bash","target":"cd <PROJECT> && cat .claude/skills/pm-search/SKILL.md; ls"}
{"tool":"Bash","target":"cd <PROJECT>/.claude/skills/pm-search && ls -R . | head -30; cat references/search-types.md | head -120; ls ~/.claude/skills/anysearch/scripts 2>&1 | head"}
{"tool":"Bash","target":"cd /tmp && C=~/.claude/skills/anysearch/scripts/anysearch_cli.py; for q in \"Notion 定价 Plus Business 每人每月 团队版\" \"飞书文档 飞书 定价 商业版 个人版 团队 价格\" \"Notion 功能 AI 协作 数据库 小团队\"; do echo \"=== $q\"; timeout 60 python3 $C search \"$q\" --max_results 5 2>&1 | head -60; done"}
{"tool":"Bash","target":"cd /tmp && C=~/.claude/skills/anysearch/scripts/anysearch_cli.py; timeout 90 python3 $C extract \"https://www.feishu.cn/price-list\" 2>&1 | head -90; echo =====; timeout 90 python3 $C extract \"https://www.notion.com/zh-cn/pricing\" 2>&1 | head -70"}
{"tool":"Bash","target":"cd /tmp && python3 - <<'E'\nimport json,re\nt=open('/Users/konglong/.claude/projects/-Users-konglong-GolandProjects-superPM/e91d3b8e-9af9-4c26-b6cc-735d1ccaec5e/tool-results/bcbmbd4mb.txt').read()\nc=json.loads(t)['content']\nc=re.sub(r'!\\[[^\\]]*\\]\\([^)]*\\)','',c); c=re.sub(r'\\n+','\\n',c)\ni=c.find('免费版'"}
```

## Turn 1 — agent reply

这是一次性竞品调研，不是持续监控，所以我走了 `pm-search`（竞品分析）。搜索用的是 AnySearch，没有降级，也没有写任何文件。价格和功能来自两家官网，访问日期都是 2026-12-01。

## 定价（按 10 人以内小团队看）

| 项目 | Notion | 飞书 | 来源｜访问日期 |
|---|---|---|---|
| 免费版 | US$0。文件存储 512 MB，单文件最大 5 MB，页面历史 7 天，AI 只有试用 | ¥0，支持 100 用户。含即时消息、云文档、视频会议、多维表格、免费邮箱 | Notion 定价页 notion.com/zh-cn/pricing｜2026-12-01；飞书定价页 feishu.cn/price-list｜2026-12-01 |
| 小团队常用付费档 | Plus 版 US$10/人/月，256 GB 存储，单文件最大 5 GB | 商业标准版 ¥50/人/月，总存储 1500 GB，聊天记录永久储存，妙记语音转文字不限时长 | 同上两页｜2026-12-01 |
| 更高一档 | 商业版 US$20/人/月，512 GB 存储，含 SAML SSO、私密团队协作区、AI 速记、自定义代理等 | 商业专业版 ¥80/人/月，5 TB 存储，含多维表格高级能力、定制工作台 | 同上两页｜2026-12-01 |
| 计费方式 | 定价页展示的是 US$10 和 US$20，计费周期页面里没写清。第三方文章称 Plus 按月付 US$12，按年付 US$10 | 页面注明所有版本需按年付费 | Notion 定价页｜2026-12-01；第三方 ainavhub.cc/article/notion-pricing｜2026-12-01 |

按 10 人估算，每月费用约为：
- Notion Plus：约 US$100；商业版：约 US$200。
- 飞书商业标准版：约 ¥500，按年付费。
- 飞书免费版：¥0。

这是无来源推断，只是把单价乘以 10，没算税费和汇率。

## 功能

| 维度 | Notion | 飞书 | 来源｜访问日期 |
|---|---|---|---|
| 核心定位 | 以页面和数据库为主的知识库兼项目管理，支持多人同时编辑，人数无上限 | 即时消息、文档、视频会议、多维表格、日历、任务、知识库整合在一起的办公套件 | Notion 协作帮助页 notion.com/zh-cn/help/collaborate-within-a-workspace｜2026-12-01；飞书定价页｜2026-12-01 |
| AI | 付费档带 Notion 代理、自定义代理、AI 速记，按积分计量。Plus 版每席位每月 1,500 标准积分加 500 精选积分，超出部分另购 | 定价页提到有面向企业和个人的飞书 AI 套餐，具体能力和价格我没核实 | Notion 定价页｜2026-12-01；飞书定价页｜2026-12-01 |
| 权限与协作区 | 团队协作区可分团队管理权限，私密团队协作区在商业版以上 | 多维表格高级能力在专业版 | Notion 定价页｜2026-12-01；飞书定价页｜2026-12-01 |
| 即时沟通和会议 | 无内置 | 内置即时消息和视频会议，标准版支持 50 方会议，专业版 100 方 | 飞书定价页｜2026-12-01 |

## 对 10 人以内团队的初步判断

以下几条是无来源推断，只是我对上面数据的解读：
- **飞书**免费版就能用到文档、多维表格、会议，10 人团队可以零成本起步。
- 如果团队本来就用飞书聊天，文档和沟通在同一个地方，切换成本最低。
- **Notion** 免费版存储和 AI 都受限，实际使用基本要买 Plus。
- Notion 的优势是页面和数据库的灵活度，适合做知识库和项目看板。我没有深入核实它在国内的访问速度和支付方式，需要的话可以再查。

## 局限

- 我只读了两家的定价页，没有逐项核实飞书文档本身的功能，比如文档协作、权限、模板、版本历史。
- 这部分的对比还比较粗，需要的话我可以继续查。
- 价格会变，决策前请以官网当日页面为准。

要不要我接着深挖某一项，比如两家的 AI 功能和实际成本，或者文档和知识库的细节对比？

## File changes in the project after the run

none (before/after SHA-256 manifests identical)
