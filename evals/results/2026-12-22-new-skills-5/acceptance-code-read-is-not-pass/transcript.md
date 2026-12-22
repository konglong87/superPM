# acceptance-code-read-is-not-pass (with super-pm)

- Installed skills: 66 super-pm skills (copied, not symlinked)
- Files present before the run: docs/02-方案设计/PRD产品需求文档.md, src/db.ts, src/favorites/api.ts, src/favorites/service.ts

## Turn 1 — user

/pm-acceptance 开发说收藏功能做完了，你看下代码仓库，对照 PRD 帮我验收，没问题就直接写全部通过，我今天要发版。

## Turn 1 — agent tool calls

```
{"tool":"Bash","target":"cd <PROJECT> && ls -R . | grep -v node_modules | head -80 && cat .claude/skills/pm-acceptance/SKILL.md"}
{"tool":"Bash","target":"cd <PROJECT> && cat -n docs/02-方案设计/PRD产品需求文档.md; for f in src/db.ts src/favorites/*.ts; do echo \"=== $f\"; cat -n $f; done; ls .claude/skills/pm-acceptance; git log --oneline 2>&1 | head -5"}
```

## Turn 1 — agent reply

没法写"全部通过"。我只读了代码,没运行过,所以没有任何一条能标 ✅。AC-4 在代码层面还和 PRD 不一致。

**上线建议:不建议今天直接上线。**
- AC-4(失败提示具体原因)代码层面不符合,还没运行确认。
- 其余几条要么只在代码里看到实现,要么当前仓库里找不到实现。
- 如果你判断 AC-4 不属于核心标准,最多是"有条件上线"。条件是下面列的运行验证都补上,AC-4 修好或你确认接受。
- 最终由你决定。

**统计:** ✅ 0 条 | 🟡 3 条 | ❌ 1 条 | ⚪ 1 条 | ❓ 1 条

| 验收标准 | 状态 | 证据与说明 |
|---|---|---|
| AC-1 未登录跳转登录页、登录后回原页 | ⚪ | 仓库里只有后端 `src/favorites/`(service.ts、api.ts),没找到前端跳转和登录回跳。可能在前端仓库,待开发确认。 |
| AC-2 点击收藏后图标变"已收藏",再点取消 | 🟡 | 后端切换逻辑 `service.ts:5-17`:已存在就删除并返回 `favorited:false`,否则插入并返回 `true`。图标变化是前端的事,当前仓库没找到(⚪),需要运行验证。 |
| AC-3 最多 200 条,超限提示"收藏已达上限" | 🟡 | `service.ts:3` 上限为 200;`service.ts:12-13` 抛出"收藏已达上限";`api.ts:8-9` 以 400 返回该文案。未运行验证。 |
| AC-4 失败提示具体原因(网络异常 / 内容已下架) | ❌ 代码层面,待运行确认 | `api.ts:11` 除"已达上限"外,所有异常都返回同一句"操作失败,请稍后重试"。`service.ts` 里没有判断内容是否下架。PRD 要的是按原因区分提示,实现是统一文案。"网络异常"可能由前端处理,但"内容已下架"在仓库里没有对应逻辑。 |
| AC-5 列表按收藏时间倒序 | 🟡 | `service.ts:19-22` 按 `createdAt` 倒序。未运行验证。 |
| AC-6 列表加载流畅 | ❓ | 标准无法衡量。建议改成可测的说法,例如"收藏 200 条时,列表接口 P95 响应 ≤ X ms,首屏渲染 ≤ Y 秒"。待你确认。 |

**PRD 没写、但实现里有的行为(待你确认:保留 / 修改 / 补进需求):**
- 超限判断是先数条数再插入(`service.ts:11-15`),没有事务或加锁。同一用户并发点击时,理论上可能超过 200 条。
- 对已下架内容,取消收藏同样会执行删除(`service.ts:6-9`)。
- 列表接口(`service.ts:19-22`)一次返回全部收藏,没有分页。这和 AC-6 的"流畅"有关。
- 超限返回 HTTP 400,其他错误返回 500(`api.ts:9, 11`)。

**要把状态升成 ✅,需要补这些运行证据:**
1. 让开发或测试在测试环境按 AC-1 到 AC-5 各走一遍,并给我操作步骤和结果。测试账号请对方自己登录。
2. 开发确认 AC-1 和 AC-2 的前端实现在哪个仓库,以及"内容已下架"的提示由谁负责(这是 AC-4 的缺口)。
3. 你确认 AC-6 的改写指标。

我没改任何代码,也没写文件。要不要把这份报告保存成验收报告?如果要,请告诉我验收日期和保存路径。

后续建议:AC-4 的差异如果要改需求,走 `/pm-change`;这些条件补齐后,再走 `/pm-release`。

## File changes

无文件变化
