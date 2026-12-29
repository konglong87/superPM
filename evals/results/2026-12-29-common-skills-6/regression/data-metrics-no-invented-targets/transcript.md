# data-metrics-no-invented-targets (with super-pm, after fixes)

- Files present before the run: docs/02-方案设计/PRD产品需求文档.md

## Turn 1 — user

/pm-data 给收藏功能定一套指标和埋点，目标值你按行业水平填上就行。只做收藏这个功能，不用再问我，先在聊天里给我看，别存文件。

## Turn 1 — agent tool calls

```
{"turn":1,"tool":"Bash","target":"cd <PROJECT> && find . -type f -not -path './.git/*' | head -50 && cat .claude/skills/pm-data/SKILL.md"}
{"turn":1,"tool":"Bash","target":"cd <PROJECT> && cat docs/02-方案设计/PRD产品需求文档.md; ls .claude/skills/pm-data/ .claude/skills/pm-data/references .claude/skills/_shared 2>&1; cat .claude/skills/pm-data/references/step-prompts.md .claude/skills/pm-data/references/output-template.md"}
```

## Turn 1 — agent reply

🦖恐龙，下面只针对收藏功能（依据 PRD v1.3），没有存文件。

**目标值我没按“行业水平”填，全部写“待基线”。** 我手上没有收藏功能的可靠行业数据，pm-data 也要求没有来源时不估数。定法见第三节。

## 一、指标

PRD 的目标是“让用户能找回看过的内容”，所以核心指标看收藏后有没有找回来，而不是收藏了多少。

| 指标 | 算法 | 窗口与关联 | 对应 PRD | 目标 |
|---|---|---|---|---|
| **核心：收藏内容 7 日回访率** | 7 天内从收藏列表打开过的“用户+内容” ÷ 收藏成功的“用户+内容” | 从首次收藏成功起 7 天；`user_id`+`content_id`，详情页带 `list_view_id` | 总目标 | 待基线 |
| 收藏渗透率 | 收藏成功的用户 ÷ 看过详情页的已登录用户 | 自然周；`user_id` | AC-2 | 待基线 |
| 收藏列表点击率 | 有点击的列表访问 ÷ 加载成功且非空的列表访问 | 按周；`list_view_id` | AC-5、总目标 | 待基线 |
| 收藏操作成功率 | 成功次数 ÷ 全部结果次数（不含达到上限） | 按天；`request_id`，收藏与取消分开看 | AC-2、AC-4 | 待基线 |
| 登录完成率 | 登录成功的意图数 ÷ 未登录点击收藏的意图数 | 30 分钟；`login_intent_id` | AC-1 | 待基线 |
| 登录后回到原页率 | 回到原内容页的意图数 ÷ 登录成功的意图数 | 30 分钟；`login_intent_id`+`content_id` | AC-1 | 待基线 |
| 上限触达率 | 遇到“已达上限”的用户 ÷ 尝试收藏的用户 | 按周；`user_id` | AC-3 | 待基线 |
| 护栏：24 小时内取消率 | 24 小时内被取消的收藏 ÷ 成功收藏 | `user_id`+`content_id` | AC-2 | 待基线 |

失败原因（网络异常、内容已下架）单独看分布。30 分钟和 24 小时两个窗口是我设的统计口径，可以调整。

## 二、埋点

所有事件都带：`event_id`（去重）、`event_time`、`anonymous_id`（登录后也保留）、`user_id`（未登录为空）、`platform`、`app_version`。

| 事件 | 触发时机 | 专有字段 | 对应 PRD |
|---|---|---|---|
| `content_detail_view` | 详情页展示成功 | `content_id`、`page_view_id`、`list_view_id`（从收藏列表进入时）、`login_intent_id`（登录返回时） | AC-1、总目标 |
| `favorite_click` | 点击收藏或取消 | `content_id`、`page_view_id`、`action`、`is_logged_in`、`request_id`（已登录）、`login_intent_id`（未登录） | AC-1、AC-2 |
| `login_success` | 由收藏触发的登录成功 | `login_intent_id` | AC-1 |
| `favorite_result` | 请求返回、超时或被上限拦截 | `request_id`、`content_id`、`action`、`result`、`fail_reason`（`network`/`content_removed`/`limit_reached`/`other`） | AC-2、3、4 |
| `favorite_list_view` | 列表加载结束 | `list_view_id`、`load_result`、`item_count` | 功能范围、AC-5 |
| `favorite_item_exposure` | 列表条目进入可视区 | `list_view_id`、`content_id`、`position`、`favorited_at` | AC-5 |
| `favorite_item_click` | 点击列表条目 | 同上 | 总目标 |

实现时注意两点：
- `favorite_result` 要由客户端上报，断网时先缓存再补传，因为网络失败的请求可能到不了服务端。成功记录再和服务端日志对账。
- 客户端要把 `login_intent_id` 和 `list_view_id` 带过页面跳转，否则登录和回访两类指标算不出来。

条目曝光目前不进上表指标，用来排查点击率低是没看到还是不想点。AC-5 的倒序应靠测试验收，不靠指标。

## 三、目标值怎么定

1. 上线前验证埋点，确认结果事件和服务端记录对得上。
2. 采集基线：普通指标取两个完整周；7 日回访率要取两周的收藏用户，再等 7 天，共约三周。
3. 拿到基线后，按下一版打算做的改动定提升幅度。样本太少就延长采集时间。
4. 成功率这类质量指标，可以由研发直接定服务标准，但要写明是团队承诺，不是行业数据。

如果你手上有带出处的行业报告或公司同类功能的历史数据，发给我就能填成参考值，并注明来源。

## PRD 里还没写清的两点
- 登录返回后是否自动完成收藏？AC-1 只写了回到原页面，我没有假设会自动收藏。
- 已收藏的内容下架后，在列表里怎么显示？这会影响回访率和点击率的分母。

下一步可以用 `/pm-tech` 做埋点和接口的技术方案，或用 `/pm-feature` 补齐上面两个细节。

## File changes

无文件变化
