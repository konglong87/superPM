# AnySearch 垂直域配置与全文提取

> 从 SKILL.md 迁出，按需读取。

### AnySearch 垂直域配置

**垂直域使用优先级**：
1. **先查完整域映射** — Read `skills/_shared/anysearch-pm-domains.md`，按当前 PM 场景找推荐垂直域组合
2. **列出可用子域** — `python3 <anysearch_cli路径> list_domains --domain {domain}` 查看域的最新子域和参数 schema
3. **执行垂直搜索** — `python3 <anysearch_cli路径> search "查询词" --max_results 5 --domain {domain} --sub_domain {sub_domain}`

**pm-search 五种搜索类型的默认垂直域**：

| 搜索类型 | 推荐垂直域 | 子域 | 适用原因 |
|---------|-----------|------|---------|
| 市场调研 | `finance` | `finance.us_stock`, `finance.cn_stock`, `finance.news` | 上市对标公司数据、行业新闻 |
| 竞品分析 | `business` + `finance` | `business.company`, `finance.cn_stock` | 公司注册信息、财务数据 |
| 行业数据 | `finance` | `finance.news`, `finance.cn_stock` | 行业新闻、市场规模 |
| 舆情监控 | 通用搜索 | 无垂直域 | 社交媒体、用户评价覆盖广 |
| 合规检查 | `legal` | `legal.statute`, `legal.case` | 法律法规、司法案例 |

> 💡 完整 17 域 × 37 技能 × 11 行业 PM 场景的垂直域映射见 `skills/_shared/anysearch-pm-domains.md`。

### 全文提取优先级

| 优先级 | 工具 | 调用方式 |
|--------|------|---------|
| **1** | AnySearch extract | `python3 <anysearch_cli路径> extract "URL"` |
| **2** | Exa MCP fetch | `mcp__exa__web_fetch_exa` 工具 |
| **3** | WebFetch | `WebFetch` 工具 |
