# 评审版原型骨架（原型 + 需求标注）

给评审会、研发和测试看：左边是能点的原型，右边是当前页面的需求说明，可以随时收起或展开。给真实用户做测试时**不要用这一版**，标注会提示答案，请用 `html-prototype.md` 的测试版。

单个自包含文件：CSS 与 JS 全部内联，不加载外部资源，不发送任何请求。

````html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>[产品名] 评审版原型 · [流程名]</title>
<style>
  :root { --bg: #f4f5f7; --fg: #1d1d1f; --muted: #6e6e73; --accent: #2f6fed; --line: #e3e3e6; --pin: #d9480f; }
  * { box-sizing: border-box; }
  [hidden] { display: none !important; }
  body { margin: 0; font: 15px/1.5 -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif; background: var(--bg); color: var(--fg); }
  .bar { position: sticky; top: 0; z-index: 10; display: flex; flex-wrap: wrap; gap: 8px 12px; align-items: center; padding: 8px 16px; background: #1d1d1f; color: #fff; font-size: 13px; }
  .bar strong { margin-right: auto; }
  .bar select, .bar button { font: inherit; padding: 5px 10px; border: 1px solid #55555a; border-radius: 6px; background: #2c2c2e; color: #fff; cursor: pointer; }
  .layout { display: flex; gap: 24px; justify-content: center; align-items: flex-start; padding: 24px 16px; }
  .frame { position: relative; flex: 0 1 420px; min-height: 600px; background: #fff; border: 1px solid var(--line); border-radius: 16px; }
  .screen { display: none; padding: 20px; }
  .screen.active { display: block; }
  .screen button { width: 100%; padding: 12px; margin-top: 12px; border: 0; border-radius: 10px; background: var(--accent); color: #fff; font: inherit; cursor: pointer; }
  .screen button.secondary { background: #eef1f6; color: var(--fg); }
  .card { padding: 12px; margin-top: 10px; border: 1px solid var(--line); border-radius: 10px; }
  .sample { color: var(--muted); font-size: 12px; }
  .msg { margin-top: 12px; padding: 10px; border-radius: 8px; background: #fdecea; color: #a61b1b; font-size: 14px; }
  .pin { position: absolute; z-index: 5; width: 24px; height: 24px; padding: 0; border: 2px solid #fff; border-radius: 50%; background: var(--pin); color: #fff; font-size: 12px; line-height: 1; cursor: pointer; box-shadow: 0 1px 4px rgba(0,0,0,.3); }
  .notes { flex: 0 1 380px; background: #fff; border: 1px solid var(--line); border-radius: 12px; padding: 16px; }
  .notes h2 { margin: 0 0 8px; font-size: 16px; }
  .note { padding: 12px 0; border-top: 1px solid var(--line); }
  .note.on { background: #fff7ed; box-shadow: 0 0 0 6px #fff7ed; }
  .note-head { padding: 0; border: 0; background: none; font: inherit; font-weight: 600; text-align: left; cursor: pointer; color: var(--fg); }
  .tag { font-size: 12px; color: var(--muted); }
  .tag.todo { color: #b45309; font-weight: 600; }
  .note textarea, .copybox textarea { width: 100%; margin-top: 6px; padding: 8px; border: 1px solid var(--line); border-radius: 6px; font: inherit; font-size: 13px; }
  .flash { outline: 3px solid var(--pin); outline-offset: 3px; }
  .copybox { max-width: 824px; margin: 0 auto 24px; padding: 0 16px; }
  @media (max-width: 860px) { .layout { flex-direction: column; align-items: center; } .frame, .notes { flex: none; width: 100%; max-width: 420px; } }
</style>
</head>
<body>

<!-- 控制条在原型外面：状态切换不混进产品界面 -->
<header class="bar">
  <strong>原型，仅供评审 · 数据为示例</strong>
  <label>状态 <select id="state"></select></label>
  <button id="btn-pins" type="button">隐藏编号</button>
  <button id="btn-notes" type="button" aria-expanded="true" aria-controls="notes">收起需求说明</button>
  <button id="btn-copy" type="button">复制批注</button>
</header>

<main class="layout">
  <div class="frame" id="frame">

    <!-- data-note 填 NOTES 里的编号，编号圆点会自动贴到这个元素上；同一元素有多条标注时用空格隔开，如 data-note="1 5" -->
    <section class="screen active" id="detail" data-name="详情页">
      <h2>内容详情</h2>
      <p class="sample">示例数据</p>
      <div class="card">示例内容 A</div>
      <button type="button" data-note="1 5" onclick="submitDemo()">收藏</button>
      <button type="button" class="secondary" data-note="2" onclick="go('list')">我的收藏</button>
      <div class="msg" id="fail" data-note="3" hidden>收藏失败：网络异常</div>
    </section>

    <section class="screen" id="list" data-name="收藏列表">
      <h2>我的收藏</h2>
      <div class="card" id="items">示例内容 A</div>
      <div class="card" id="empty" data-note="4" hidden>还没有收藏</div>
      <button type="button" class="secondary" onclick="go('detail')">返回</button>
    </section>

  </div>

  <aside class="notes" id="notes">
    <h2>需求说明 · <span id="page-name"></span></h2>
    <p class="tag" id="note-count"></p>
    <div id="note-list"></div>
  </aside>
</main>

<div class="copybox" id="copybox" hidden>
  <p id="copy-tip"></p>
  <textarea id="copy-text" rows="8" readonly></textarea>
</div>

<script>
  // 评审要覆盖的状态。PRD 没写的状态也列出来，名称后加“待确认”。screen 是切换后跳到的页面
  const STATES = [
    { id: 'default', name: '默认', screen: 'detail' },
    { id: 'empty', name: '空列表（待确认）', screen: 'list' },
    { id: 'error', name: '网络异常', screen: 'detail' }
  ];
  // status 只有两种：已确认（来自 PRD 或用户）/ 待确认（PRD 没写）。states 不填表示所有状态都显示
  const NOTES = [
    { id: '1', screen: 'detail', req: 'AC-2', rule: '点击后变为已收藏，再点一次取消。', source: 'PRD AC-2', status: '已确认' },
    { id: '2', screen: 'detail', req: 'AC-5', rule: '进入收藏列表，按收藏时间倒序。', source: 'PRD AC-5', status: '已确认' },
    { id: '3', screen: 'detail', req: 'AC-4', rule: '失败时提示具体原因。', source: 'PRD AC-4', status: '已确认', states: ['error'] },
    { id: '4', screen: 'list', req: '无编号', rule: 'PRD 未写空列表怎么显示，这里先放最简文案。', source: 'PRD 未写', status: '待确认', states: ['empty'] },
    { id: '5', screen: 'detail', req: '无编号', rule: '连续快速点击是否要防重复提交。', source: 'PRD 未写', status: '待确认' }
  ];

  const $ = id => document.getElementById(id);
  const comments = {};
  let screen = 'detail', state = 'default', pinsOn = true, dirty = false;

  // ===== 原型自己的逻辑：按 state 改变界面 =====
  function applyState() {
    $('fail').hidden = state !== 'error';
    $('empty').hidden = state !== 'empty';
    $('items').hidden = state === 'empty';
  }
  function submitDemo() { if (state !== 'error') go('list'); }

  // ===== 评审外壳：一般不用改 =====
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
  const visibleNotes = () => NOTES.filter(n => n.screen === screen && (!n.states || n.states.includes(state)));
  const targetOf = id => document.querySelector('#' + screen + ' [data-note~="' + id + '"]');

  function go(id) { screen = id; render(); window.scrollTo(0, 0); }

  function render() {
    document.querySelectorAll('.screen').forEach(s => s.classList.toggle('active', s.id === screen));
    applyState();
    $('page-name').textContent = $(screen).dataset.name;
    const list = $('note-list');
    list.replaceChildren();
    visibleNotes().forEach(n => {
      const box = el('div', 'note'); box.id = 'note-' + n.id;
      const head = el('button', 'note-head', n.id + '. ' + n.req); head.type = 'button'; head.onclick = () => focusNote(n.id, true);
      const input = el('textarea'); input.rows = 2; input.placeholder = '写下评审意见'; input.value = comments[n.id] || '';
      input.setAttribute('aria-label', '对标注 ' + n.id + ' 的意见');
      input.oninput = () => { comments[n.id] = input.value; dirty = true; };
      box.append(head, el('div', '', n.rule), el('span', 'tag' + (n.status === '待确认' ? ' todo' : ''), n.status + ' · 来源：' + n.source), input);
      list.append(box);
    });
    const shown = visibleNotes().length;
    $('note-count').textContent = '当前显示 ' + shown + ' 条，共 ' + NOTES.length + ' 条' + (shown < NOTES.length ? '；其余在其他页面或状态下出现' : '');
    if (!shown) list.append(el('p', 'tag', '当前页面在这个状态下没有标注。'));
    drawPins();
  }

  function drawPins() {
    document.querySelectorAll('.pin').forEach(p => p.remove());
    if (!pinsOn) return;
    const base = $('frame').getBoundingClientRect(), placed = [];
    visibleNotes().forEach(n => {
      const t = targetOf(n.id);
      if (!t || !t.offsetParent) return;
      const r = t.getBoundingClientRect();
      const pin = el('button', 'pin', n.id); pin.type = 'button'; pin.setAttribute('aria-label', '查看标注 ' + n.id);
      let x = r.right - base.left - 14; const y = r.top - base.top - 12;
      // 位置重合时向左错开，避免后画的编号盖住前面的
      while (placed.some(q => Math.abs(q.x - x) < 26 && Math.abs(q.y - y) < 26)) x -= 28;
      placed.push({ x, y });
      pin.style.left = x + 'px'; pin.style.top = y + 'px';
      pin.onclick = () => focusNote(n.id, false);
      $('frame').append(pin);
    });
  }

  function focusNote(id, fromList) {
    if (!fromList) showNotes(true);
    document.querySelectorAll('.note').forEach(x => x.classList.toggle('on', x.id === 'note-' + id));
    if (!fromList) $('note-' + id).scrollIntoView({ block: 'nearest' });
    const t = targetOf(id);
    if (t) { t.classList.add('flash'); setTimeout(() => t.classList.remove('flash'), 1200); }
  }

  function showNotes(open) {
    $('notes').hidden = !open;
    $('btn-notes').textContent = open ? '收起需求说明' : '展开需求说明';
    $('btn-notes').setAttribute('aria-expanded', String(open));
    drawPins();
  }

  function copyComments() {
    const rows = NOTES.filter(n => (comments[n.id] || '').trim())
      .map(n => '- 标注 ' + n.id + '｜' + n.req + '｜' + $(n.screen).dataset.name + '｜意见：' + comments[n.id].trim());
    const text = rows.length ? ['【原型评审批注】' + document.title, ...rows].join('\n') : '';
    $('copybox').hidden = false;
    $('copy-text').hidden = !text;
    if (!text) { $('copy-tip').textContent = '还没有填写任何意见。'; return; }
    $('copy-text').value = text; $('copy-text').select();
    const fallback = '已生成批注，请手动复制下面的文字，再粘贴回对话。';
    const done = () => { dirty = false; $('copy-tip').textContent = '已复制，粘贴回对话即可修改原型。'; };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, () => { $('copy-tip').textContent = fallback; });
    else $('copy-tip').textContent = fallback;
  }

  STATES.forEach(s => { const o = el('option', '', s.name); o.value = s.id; $('state').append(o); });
  $('state').onchange = e => { state = e.target.value; go(STATES.find(s => s.id === state).screen); };
  $('btn-pins').onclick = () => { pinsOn = !pinsOn; $('btn-pins').textContent = pinsOn ? '隐藏编号' : '显示编号'; drawPins(); };
  $('btn-notes').onclick = () => showNotes($('notes').hidden);
  $('btn-copy').onclick = copyComments;
  window.addEventListener('resize', drawPins);
  // 意见只存在当前页面里，关闭前提醒先复制
  window.addEventListener('beforeunload', e => { if (dirty) e.preventDefault(); });
  document.addEventListener('submit', e => e.preventDefault());
  render();
</script>
</body>
</html>
````

## 编写要点

- **每条标注只写界面上看不出来的东西**：触发条件、权限、上限、失败处理、数据口径。“这是一个按钮”这类说明不写。
- **标注编号对应 PRD 需求编号**，`source` 写明出自 PRD 哪一条或“用户在对话中确认”。PRD 没写的一律标“待确认”，不替用户定规则。
- **状态放在顶部控制条**，不要在原型界面里加演示开关。切换状态时跳到该状态所在的页面，并在 `applyState()` 里改变界面；先把原型恢复到初始值再进入新状态，避免上一个状态残留。
- **标注贴在它说明的那个元素上**，例如防重复点击贴在按钮上，不要贴在标题上。每个 `data-note` 在 `NOTES` 里都要有对应条目，反过来也一样；只在某个状态出现的元素，给标注写上 `states`。
- 文字一律用 `textContent` 写入，不用 `innerHTML` 拼接。
- 用户把批注粘贴回来后，按标注编号逐条修改，并说明每条改了什么；与 PRD 冲突的意见先指出，由用户决定改原型还是改需求（改需求走 `/pm-change`）。
- 交付时说明：文件路径、页面与状态清单、“待确认”清单，并提醒有些标注要切换到对应状态才会出现。
