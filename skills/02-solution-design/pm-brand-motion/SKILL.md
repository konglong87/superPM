---
name: pm-brand-motion
description: |
  Use when: 需要为品牌设计动效方向、制作 logo 动画 demo、定义品牌动效性格、从静态 logo 到动态展示的过渡
  Do NOT use when: 需要专业级动效交付（应交给设计师）、已有成品动效无需方向验证、仅需要文字描述不需要 demo
allowed-tools:
  - Agent
  - Read
  - Write
  - AskUserQuestion
  - Bash
---

## Preamble (run first)

```bash
# 检查方案设计目录

# 检查前置文档
echo "📊 正在检查前置文档..."

if [ -f "docs/02-方案设计/原型设计方案.md" ]; then
  echo "✅ 原型设计方案 - 已找到"
else
  echo "⏳ 原型设计方案 - 未找到"
fi

if [ -f "docs/02-方案设计/产品定位方案.md" ]; then
  echo "✅ 产品定位方案 - 已找到"
else
  echo "⏳ 产品定位方案 - 未找到"
fi

# 检查 logo 文件
echo ""
echo "🎨 正在检查 logo 文件..."
for ext in svg png jpg webp; do
  if ls logo.*.$ext 2>/dev/null | head -1 > /dev/null 2>&1; then
    echo "✅ logo 文件 (.$ext) - 已找到"
  fi
done
echo "⏳ 如果没有 logo 文件，将在步骤中引导您提供"
```

---

## 写入时边界

只讨论时不写文件，启动检查不创建目录。用户要求保存产物时，先确认当前产品、精确输出路径及已有文件的覆盖/追加选择；确认后**仅在实际 Write 前**创建该输出文件的父目录。完整安装可参见 `skills/_shared/artifact-policy.md`，单独安装本 skill 也按本段执行。

---

## 前置门禁

**必需文档**（至少满足一项）：
- 原型设计方案（`docs/02-方案设计/原型设计方案.md`）
- 产品定位方案（`docs/02-方案设计/产品定位方案.md`）

**可选文档**：
- 需求调研报告
- MVP方案

**Logo 文件**（至少满足一项）：
- SVG 格式 logo（优先）
- PNG/JPG/WebP 格式 logo 图片

如果必需文档均不存在：按 `references/interaction-prompts.md` 的「前置门禁：必需文档均不存在时」原样提示用户（A 执行 /pm-position，B 执行 /pm-proto，C 手动输入品牌信息），并等待用户选择。

---

## 跨 Agent 交互规则

当流程要求与用户交互时：

1. 如果当前环境支持 AskUserQuestion，使用 AskUserQuestion（最佳体验）。
2. 如果当前环境不支持 AskUserQuestion，必须用普通聊天消息提出同样问题。
3. 一次只问一个问题；问完不再用“另外/顺便/也请告诉我”追加第二个问题或子问题，其他所需信息留待后续轮次。
4. 提问后必须停止当前回合，等待用户回答（STOP and WAIT）。
5. 不得在用户回答前生成文档、写入 docs。
6. 已有 docs 文件不能替代本轮用户回答。

---

## 执行流程

### 步骤 1: 确定动效范围

使用 AskUserQuestion 询问动效范围：A) Logo 开场动画 B) 加载状态动画 C) 交互微动效 D) 页面过渡动画 E) 其他（请手动输入）。完整提问与提示文案读取 `references/interaction-prompts.md` 的「步骤 1」。

记录到变量 `MOTION_SCOPE`

---

### 步骤 2: 读取前置数据

根据动效范围读取相应文档：

**从产品定位方案提取**：
- 品牌性格描述
- 目标用户画像
- 品牌视觉风格

**从原型设计方案提取**：
- 设计规范建议（色彩、字体）
- 页面布局结构
- 交互流程

**读取 Logo 文件**：
- 优先读取 SVG 格式（可直接用于动画）
- 如果只有图片格式，使用 Read 工具查看图片，理解 logo 的视觉结构

**读取失败处理**：

如果 logo 文件不存在：读取 `references/interaction-prompts.md` 的「步骤 2: 读取失败处理」，原样提示用户选择（A 提供路径 / B 文字描述 / C 先完成方案文档），一次只问一个问题并等待回答。

---

### 步骤 3: 定义品牌动效性格

#### 3.1 确定性格词

使用 AskUserQuestion 询问，请用户选择最符合的 3 个性格词：A) 精准·专业·可靠 B) 活力·大胆·进取 C) 温暖·友好·亲切 D) 优雅·精致·高端 E) 其他组合（请手动输入）。性格词决定动效的节奏、力度和编排方式；有产品定位方案时优先参考其品牌性格描述。完整提问文案读取 `references/interaction-prompts.md` 的「步骤 3.1」。

记录到变量 `BRAND_PERSONALITY`

#### 3.2 性格词 → 动效风格映射

根据性格词组合，映射到动效风格参数：

| 性格词组合 | 动效风格 | 时间感 | 缓入缓出 | 编排节奏 |
|-----------|---------|--------|---------|---------|
| 精准·专业·可靠 | 克制、稳定 | 中速 1000-1500ms | 微弱，几乎无 overshoot | 依次展开，不跳跃 |
| 活力·大胆·进取 | 有力、冲击 | 快速 600-900ms | 明显 overshoot + 回弹 | 爆发式，多部件同时 |
| 温暖·友好·亲切 | 柔和、包容 | 中慢 1200-1800ms | 轻微 overshoot | 渐次浮现，像打招呼 |
| 优雅·精致·高端 | 流畅、从容 | 慢速 1500-2500ms | 极轻微，丝滑过渡 | 逐层展开，有仪式感 |
| 轻快·灵动·创意 | 跳跃、惊喜 | 快速 500-800ms | bounce 回弹 | 交错出现，有节奏感 |
| 沉稳·厚重·权威 | 缓慢、坚定 | 慢速 1800-3000ms | 几乎无 overshoot | 从中心向外扩散 |

如果用户选择了"其他组合"，AI 根据性格词的含义自行推导动效参数。

---

### 步骤 4: 规划编排方案

#### 4.1 识别 logo 部件

基于 logo 分析识别语义部件（部件 / 类型 / 动效角色 / 说明），并询问用户是否需要调整部件划分（A 合理 / B 合并拆分 / C 其他）。提问文案读取 `references/interaction-prompts.md` 的「步骤 4.1」。

#### 4.2 选择编排模式

使用 AskUserQuestion 询问编排模式：A) 逐层浮现 B) 中心绽放 C) 笔迹描绘 D) 弹跳入场 E) 拼图组装 F) 渐显定格 G) 其他（请手动输入），并根据性格词推荐最合适的模式。选项说明读取 `references/interaction-prompts.md` 的「步骤 4.2」。

记录到变量 `CHOREOGRAPHY_MODE`

#### 4.3 规划时间分配

**通用原则**：预备(20%) → 动作(50%) → 收尾(30%)

按性格词映射的时间参数计算预备/动作/收尾时长，并列出部件编排顺序（主角 0ms 开始，配角、点缀依次偏移），询问用户是否需要调整（A 合理，开始制作 demo / B 调整总时长 / C 调整编排顺序 / D 其他）。表格与提问文案读取 `references/interaction-prompts.md` 的「步骤 4.3」。

---

### 步骤 5: 生成方向性 demo HTML

#### 5.1 准备 SVG 内容

**如果用户提供了 SVG 文件**：
- 使用 Read 工具读取 SVG 内容
- 在 SVG 中为每个部件添加语义 id（`mark`、`wordmark`、`dot` 等）
- 确保每个动效部件是独立的 `<g>` 或 `<path>` 元素

**如果用户只有图片格式 logo**：
- 使用 Read 工具查看图片
- AI 根据图片视觉结构，手写简化版 SVG
- 简化版 SVG 只保留核心形状，不追求像素级还原
- 在文档中注明"SVG 为简化方向版，设计师需基于原始 logo 精修"

**如果用户没有 logo 文件**：
- 根据前置文档中的品牌描述，生成概念性 SVG
- 在文档中注明"SVG 为概念示意，需替换为实际 logo"

#### 5.2 编写 demo HTML

使用 Write 工具生成 `docs/02-方案设计/品牌动效demo.html`。

**⚠️ 视觉品质硬性规则（踩坑总结，必须遵守）**：

生成 demo HTML 前，必须先读取 `references/visual-quality-rules.md`（共 19 条，违反任何一条 = demo 不合格）。核心 8 条如下：

1. **绝对居中** — html/body 设 width/height 100%，body 用 flex 居中，所有子元素 align-items center
2. **SVG 视觉重心居中** — 手绘 SVG 时形状围绕 viewBox 中心分布
3. **文字用 HTML 而非 SVG** — wordmark/tagline 用 `<span>`，不用 SVG `<text>`
4. **Mark 尺寸 ≥ 120px** — 太小缺乏冲击力
5. **主角动画 ≥ 3 阶段 keyframes** — 入场→overshoot→settle，体现 bounce-back
6. **配色有对比度** — 渐变填充（≥2色），背景光晕 ≥500px + blur ≥100px
7. **造型精致** — mark 用流畅曲线而非直线拼接，眼睛有高光，装饰有细节，边缘有微光
8. **间距有层次** — mark→wordmark 20-24px，wordmark→tagline 10-12px，递减

编写 demo HTML 时，读取 `references/demo-html-template.md`，按其中的基本结构填充。以下关键规则必须遵守：

**关键规则**：
- CSS 变量使用 `--spm-*` 前缀（super-pm 前缀）
- `@keyframes` 内的 `animation-timing-function` 必须写 literal `cubic-bezier(...)`，不能用 `var()`（Chromium 会静默降级为 linear）
- 动画只使用 `transform` 和 `opacity`（性能最优）
- 必须包含 `prefers-reduced-motion` 处理
- demo 标题注明"方向验证 Demo"
- 动画通过 `.animate` class 触发（初始状态 opacity:0，加 class 后播放），replay 用 class toggle（移除→reflow→添加）
- 速度通过 `--spm-speed` CSS 变量 + `calc(duration / speed)` 控制，不用 JS `getAnimations().playbackRate`
- **不依赖任何外部工具或脚本**（pixel2motion、Playwright、headless Chrome 等），demo 是纯 HTML + CSS + 内联 JS

#### 5.3 Demo 定位说明

在生成 demo 后，明确告知用户：

> ✅ 方向性 demo 已生成！
>
> 📄 文件路径：`docs/02-方案设计/品牌动效demo.html`
> 🌐 查看方式：浏览器直接打开该文件
>
> ⚠️ **重要说明**：
> - 此 demo 是**方向验证**，非最终交付品
> - SVG 可能是简化版，设计师需基于原始 logo 精修
> - 缓动曲线、编排细节需要设计师专业调校
> - demo 的价值是让团队对动效方向达成共识

---

### 步骤 6: 输出品牌动效方案文档

使用 Write 工具创建 `docs/02-方案设计/品牌动效方案.md`：

生成文档时，读取 `references/output-template.md` 并按其结构填充（含文档信息、动效定位、编排方案、动效原则、方向性 Demo、设计师精修指引、下一步建议六章），写入前按「写入时边界」确认路径与覆盖选择。

---

### 步骤 7: 输出完成提示

使用 AskUserQuestion 提供下一步选项：A) 执行 /pm-tech - 技术对接（推荐） B) 执行 /pm-data - 数据指标设计 C) 执行 /pm-proto - 融入原型设计 D) 浏览器打开 demo 查看效果。完整提示文案读取 `references/interaction-prompts.md` 的「步骤 7」。

---

## 兜底机制

前置文档不存在、没有 logo 文件、用户不确定动效方向时，读取 `references/fallbacks.md` 并按对应场景处理。

## 注意事项

1. **方向验证而非交付**：demo 是方向性的，明确标注"非最终交付品"
2. **性格词驱动**：所有动效参数从性格词推导，不凭空发明
3. **部件语义化**：SVG 每个部件有独立 id，方便设计师后续精修
4. **性能优先**：动画只使用 transform 和 opacity
5. **无障碍必须**：prefers-reduced-motion 处理不可省略
6. **keyframes 缓动必须 literal**：`@keyframes` 内不能用 CSS 变量做 timing-function
7. **不依赖外部工具**：demo 是纯 HTML + CSS + 内联 JS，不依赖 pixel2motion、Playwright、headless Chrome 或任何外部脚本。动画控制用 CSS class toggle + CSS 变量，不用 JS DOM 重建或 `getAnimations().playbackRate`

---

## 输出文件

- 品牌动效方案 → `docs/02-方案设计/品牌动效方案.md`
- 方向性 demo → `docs/02-方案设计/品牌动效demo.html`

## 常见误区 / Red Flags — STOP

出现以下情况立即停止并回溯：

| 误区 | 正确做法 |
|------|---------|
| html/body 没设 width/height 100% | 必须设 `width: 100%; height: 100%`，否则 flex 居中不生效 |
| 内容不居中（偏左/偏上） | body 用 `display: flex; align-items: center; justify-content: center` |
| SVG 内文字左对齐 | 用 `text-anchor="middle"` + `x="50%"` |
| 品牌文字用 SVG `<text>` | 用 HTML `<span>`，跨平台一致 |
| mark SVG 小于 100px | 至少 120px，否则缺乏冲击力 |
| 主角动画只有 2 个关键帧 | 必须至少 3 阶段（入场→overshoot→settle），体现 bounce-back |
| 所有部件 animation-delay 相同 | 必须有编排偏移（150-250ms），mark→wordmark→tagline 依次 |
| SVG 用单色 fill | 用 `<linearGradient>` 渐变填充（至少 2 色） |
| 背景光晕太小（<400px） | 至少 500px + blur 100px |
| 深色背景上内容看不清 | 主色至少 #4f8cff 级别亮度 |
| Mark 身体有直线段 | 用 C 曲线画圆润弧线，不用 L 直线拼接 |
| 眼睛/焦点只有黑白两层 | 加白色高光点（opacity 0.6） |
| 装饰用通用弧线 | 用特征性形状（恐龙→三角，火焰→尖角，水滴→弧形） |
| 无边缘高光 | 加 `stroke="#fff" opacity="0.15"` 描边 |
| 间距混乱或全部相同 | mark→wordmark 20-24px，wordmark→tagline 10-12px，tagline→line 18-20px |
| 总时长与性格词矛盾 | "精准·专业·可靠"→1000-1500ms，"活力·大胆·进取"→600-900ms |
| `@keyframes` 内使用 `var()` 做 timing-function | 必须写 literal cubic-bezier |
| 省略 prefers-reduced-motion | 无障碍处理不可省略 |
| 把 demo 当成品交付 | 明确标注"方向验证，非最终交付" |
| 动画使用 layout 属性（width/height/margin） | 只用 transform + opacity |
| 依赖 pixel2motion 脚本或工具 | demo 必须纯 HTML+CSS+内联JS，不依赖任何外部工具 |
| replay 用 cloneNode/replaceChild 或 JS DOM 重建 | 用 CSS class toggle（移除→reflow→添加） |
| 速度用 JS `getAnimations().playbackRate` | 用 CSS 变量 `--spm-speed` + `calc(duration/speed)` |

---

## 产出质量检查 / Verification Checklist

完成前读取 `references/quality-checks.md`：先参照「输出质量对比」的 Good/Bad 示例（性格词明确、编排有逻辑、demo 可感知方向并标注“方向验证”；避免性格词模糊、所有部件同时出现、混淆 demo 与最终交付品），再按「产出质量检查」逐项核对：流程检查（前置依赖已满足、性格词已映射、编排方案已规划、方案文档已生成到 `docs/02-方案设计/`、demo 和文档都标注“方向验证”、已推荐 2-3 个后续 skill）+ Demo 视觉品质检查（浏览器打开后逐项确认）。

> ⚠️ 任何一项未通过 → 补全后再标记完成。
