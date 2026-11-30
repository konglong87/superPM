> 从 SKILL.md 迁出，按需读取。

## 对比：优化前 vs 优化后

### 优化前（pm-aarrr v1）

```
主 agent 执行流程：
1. 询问用户（10 tokens）
2. 收集数据（100 tokens）
3. 分析 Acquisition（500 tokens 分析过程）
4. 分析 Activation（500 tokens）
5. 分析 Retention（500 tokens）
6. 分析 Revenue（500 tokens）
7. 分析 Referral（500 tokens）
8. 综合分析（200 tokens）
9. 生成报告（100 tokens）

总计：2910 tokens
耗时：串行执行，约 8-12 分钟
上下文占用：所有分析细节全量占用
```

### 优化后（pm-aarrr-v2）

```
主 agent 执行流程：
1. 询问用户（10 tokens）
2. 收集数据（100 tokens）
3. 派发 5 个 subagent（50 tokens）
   ├─ Subagent 1: Acquisition 分析（不占用主 agent）
   ├─ Subagent 2: Activation 分析（不占用主 agent）
   ├─ Subagent 3: Retention 分析（不占用主 agent）
   ├─ Subagent 4: Revenue 分析（不占用主 agent）
   └─ Subagent 5: Referral 分析（不占用主 agent）
4. 接收结果（250 tokens 结构化数据）
5. 综合分析（200 tokens）
6. 生成报告（100 tokens）

总计：710 tokens
耗时：并行执行，约 2-3 分钟
效率提升：76% token 节省，4x 速度提升
```

---

## 关键优化点

### 1. 并行执行
```
v1: A → A → R → R → R（串行，5个环节依次分析）
v2: A
    ├─ A
    ├─ R  （并行，5个环节同时分析）
    ├─ R
    └─ R
```

### 2. 上下文节省
- ✅ 各环节分析细节不占用主 agent 上下文
- ✅ 主 agent 只处理结构化分析结果
- ✅ Token 使用减少 76%

### 3. 综合能力增强
- ✅ 主 agent 聚焦跨环节综合分析
- ✅ 发现连锁问题和根本原因
- ✅ 制定优先级策略

---
