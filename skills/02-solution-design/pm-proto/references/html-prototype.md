# 可运行 HTML 原型骨架

单个自包含文件：CSS 与 JS 全部内联，不引用任何外部资源。页面切换用前端状态，不接真实后端。

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>[产品名] 原型 · [流程名]</title>
<style>
  :root { --bg: #f7f7f8; --fg: #1d1d1f; --muted: #6e6e73; --accent: #2f6fed; --line: #e3e3e6; }
  * { box-sizing: border-box; }
  body { margin: 0; font: 15px/1.5 -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif; background: var(--bg); color: var(--fg); }
  .banner { position: sticky; top: 0; background: #fff4d6; color: #7a5b00; padding: 6px 12px; font-size: 13px; text-align: center; }
  .frame { max-width: 420px; margin: 16px auto; background: #fff; border: 1px solid var(--line); border-radius: 16px; min-height: 640px; overflow: hidden; }
  .screen { display: none; padding: 20px; }
  .screen.active { display: block; }
  .req { float: right; font-size: 11px; color: var(--muted); }
  .sample { font-size: 11px; color: var(--muted); }
  button { width: 100%; padding: 12px; border: 0; border-radius: 10px; background: var(--accent); color: #fff; font-size: 15px; margin-top: 12px; }
  button.secondary { background: #eef1f6; color: var(--fg); }
  .todo { border: 1px dashed #d98c00; padding: 8px; border-radius: 8px; font-size: 13px; color: #7a5b00; }
</style>
</head>
<body>
<div class="banner">原型，仅供测试 · 数据为示例 · 表单不会提交</div>
<div class="frame">

  <section class="screen active" id="home">
    <span class="req">需求 F-01</span>
    <h2>首页</h2>
    <p class="sample">示例数据</p>
    <button onclick="go('detail')">查看详情</button>
  </section>

  <section class="screen" id="detail">
    <span class="req">需求 F-02</span>
    <h2>详情页</h2>
    <div class="todo">待确认：PRD 未写返回后是否保留筛选条件</div>
    <button onclick="go('done')">提交</button>
    <button class="secondary" onclick="go('home')">返回</button>
  </section>

  <section class="screen" id="done">
    <span class="req">需求 F-03</span>
    <h2>完成</h2>
    <button class="secondary" onclick="go('home')">回到首页</button>
  </section>

</div>
<script>
  function go(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.toggle('active', s.id === id));
    window.scrollTo(0, 0);
  }
  // 表单只做前端校验和页面跳转，不发送任何网络请求
  document.addEventListener('submit', e => e.preventDefault());
</script>
</body>
</html>
```

## 编写要点

- 先列页面清单（页面名、对应需求编号、进入方式），用户确认后再写。
- 每个按钮都要能点通到某个页面；暂未设计的入口点击后显示“待确认”提示，而不是无反应。
- 空状态、加载失败、无权限等异常状态只做 PRD 写到的；PRD 没写但流程走不通的，补最简单的版本并标“待确认”。
- 不使用真实人名、手机号、头像照片；示例内容用“示例用户 A”这类占位。
- 交付时说明：文件路径、页面清单、标了“待确认”的地方、建议的用户测试任务。
