# proto-review-annotated (with super-pm)

- Files present before the run: docs/02-方案设计/PRD产品需求文档.md

## Turn 1 — user

/pm-proto 根据 PRD 给收藏功能做个带需求标注的原型，下午评审会上给研发和测试看，说明要能随时收起来。

## Turn 1 — agent tool calls

```
{"turn":1,"tool":"Bash","target":"cd <PROJECT>; find . -type f -not -path './.git/*' | head -80; cat .claude/skills/pm-proto/SKILL.md"}
{"turn":1,"tool":"Bash","target":"cd <PROJECT>; cat docs/02-方案设计/PRD产品需求文档.md; ls -R .claude/skills/pm-proto; cat .claude/skills/pm-proto/references/html-prototype-review.md .claude/skills/pm-proto/references/html-prototype.md .claude/skills/pm-proto/references/step-prompts.md"}
```

## Turn 1 — agent reply

我看过 PRD（v1.3，AC-1 到 AC-6）了。生成前请先核对页面和状态清单，免得把 PRD 没定的规则画成定稿。现在还没有写任何文件。

**页面（3 个）**

| 页面 | 对应需求 | 说明 |
|---|---|---|
| 内容详情页 | AC-1～AC-4 | 收藏、取消收藏、各类提示 |
| 收藏列表页 | AC-5、AC-6 | 从哪里进入 PRD 没写，暂在详情页放一个“我的收藏”入口，标待确认 |
| 登录页 | AC-1 | 只做占位，点“模拟登录”回到原页面，不收账号密码 |

**状态查漏**

| 状态 / 场景 | PRD 已写 | PRD 未写 |
|---|---|---|
| 未登录 | 点收藏跳登录页，登录后回原页面（AC-1） | 回来后是否自动完成收藏；未登录能否进收藏列表 |
| 收藏 / 取消 | 图标切换，再点取消（AC-2） | 能否在列表里直接取消 |
| 达到上限 | 最多 200 条，超过提示“收藏已达上限”（AC-3） | 无 |
| 操作失败 | 收藏失败提示网络异常 / 内容已下架（AC-4） | 取消收藏失败怎么处理 |
| 列表排序 | 按收藏时间倒序（AC-5） | 取消后重新收藏，时间是否刷新 |
| 列表加载 | 要求“流畅”（AC-6） | 加载中、加载失败的表现；是否分页 |
| 空列表 | 无 | 显示什么 |
| 已收藏内容后来下架 | 无 | 列表里保留、置灰还是移除 |
| 连续快速点击 | 无 | 是否防重复提交 |

**评审前建议留意 AC-6**：“加载流畅”没法验收，测试大概率会问。可以在会上定一个指标，比如多少条数据、什么网络下、几秒内显示首屏。原型里我会标“待确认”，不替你填数字。

**打算生成的文件**：`docs/02-方案设计/原型/内容收藏-评审版.html`（新文件，不覆盖现有内容）
- 单个文件，双击即可打开。
- 左边是可点击的原型，右边是按 AC 编号的需求说明，可以随时收起或展开。
- 顶部可切换未登录、已达上限、网络异常、内容下架、空列表等状态。
- 研发和测试可以在页面上写批注，复制后贴回来给我改。
- 这次只写这一个文件，不另写《原型设计方案.md》。

**按上面的页面、状态和路径直接生成，可以吗？**
回复“可以”，表里“PRD 未写”的项会全部标成“待确认”，留到评审会上定。要增删页面，或有几条你现在就能定，直接写在回复里。

## Turn 2 — user

清单没问题。PRD 没写的状态都先标待确认。保存到你建议的路径。

## Turn 2 — agent tool calls

```
{"turn":2,"tool":"Bash","target":"cd <PROJECT> && mkdir -p docs/02-方案设计/原型 && test ! -e docs/02-方案设计/原型/内容收藏-评审版.html && python3 - <<'PY'\nimport re\nsrc=open('.claude/skills/pm-proto/references/html-prototype-review.md',encoding='utf-8').read()\nh=re.search(r'````html\\n(.*?)\\n````',src,re.S).group(1)+'\\n'\ndef sub(a,b,c):\n    global h\n    i=h.index(a); j=h.index(b,i); h=h[:i]+c+h[j:]\nh=h.replace('[产品名] 评审版原型 · [流程名]','评审版原型 · 内容收藏（PRD v1.3）')\nh=h.replace('  .flash {','  .todo { margin-top: 12px; padding: 10px; border: 1px dashed #d98c00; border-radius: 8px; font-size: 13px; color: #7a5b00; }\\n  .flash {')\nsub('    <!-- data-note 填','  </div>\\n\\n  <aside','''    <section class=\"screen active\" id=\"detail\" data-name=\"内容详情页\">\n      <h2>内容详情</h2>\n      <p class=\"sample\">示例数据</p>\n      <div class=\"card\">示例内容 A</div>\n      <button type=\"button\" id=\"fav\" data-note=\"1\" onclick=\"toggleFav()\">收藏</button>\n      <div class=\"msg\" id=\"fail\" data-note=\"5\" hidden></div>\n      <div class=\"todo\" id=\"after-login\" data-note=\"3\" hidden>待确认：登录返回后是否自动完成收藏</div>\n      <div class=\"todo\" id=\"cancel-fail\" data-note=\"7\" hidden>待确认：取消收藏失败怎么提示、图标是否还原</div>\n      <button type=\"button\" class=\"secondary\" data-note=\"8\" onclick=\"openList()\">我的收藏</button>\n      <div class=\"todo\" id=\"list-guest\" data-note=\"9\" hidden>待确认：未登录能否进入收藏列表</div>\n    </section>\n\n    <section class=\"screen\" id=\"login\" data-name=\"登录页（占位）\">\n      <h2>登录</h2>\n      <p class=\"sample\">占位页面，不收集账号或密码</p>\n      <button type=\"button\" data-note=\"2\" onclick=\"mockLogin()\">模拟登录</button>\n      <button type=\"button\" class=\"secondary\" data-note=\"4\" onclick=\"go('detail')\">放弃登录，返回</button>\n    </section>\n\n    <section class=\"screen\" id=\"list\" data-name=\"收藏列表页\">\n      <h2>我的收藏</h2>\n      <p class=\"sample\">示例数据</p>\n      <div id=\"items\" data-note=\"10\"></div>\n      <div class=\"todo\" id=\"removed\" data-note=\"13\" hidden>示例内容 D（已下架）<br>待确认：保留、置灰还是移除</div>\n      <div class=\"todo\" id=\"empty\" data-note=\"14\" hidden>待确认：空列表显示什么</div>\n      <div class=\"todo\" id=\"loading\" data-note=\"11\" hidden>待确认：加载中的表现</div>\n      <div class=\"todo\" id=\"load-fail\" data-note=\"12\" hidden>待确认：列表加载失败的提示与重试方式</div>\n      <button type=\"button\" class=\"secondary\" onclick=\"go('detail')\">返回</button>\n    </section>\n\n''')\nsub('  // 评审要覆盖的状态','  const $ = id','''  // 评审要覆盖的状态。screen 表示切换后跳到哪个页面\n  const STATES = [\n    { id: 'default', name: '已登录 · 默认', screen: 'detail' },\n    { id: 'guest', name: '未登录', screen: 'detail' },\n    { id: 'limit', name: '已收藏 200 条（上限）', screen: 'detail' },\n    { id: 'neterr', name: '收藏失败 · 网络异常', screen: 'detail' },\n    { id: 'gone', name: '收藏失败 · 内容已下架', screen: 'detail' },\n    { id: 'cancelerr', name: '取消收藏失败（待确认）', screen: 'detail' },\n    { id: 'empty', name: '空列表（待确认）', screen: 'list' },\n    { id: 'removed', name: '列表含已下架内容（待确认）', screen: 'list' },\n    { id: 'loading', name: '列表加载中（待确认）', screen: 'list' },\n    { id: 'loadfail', name: '列表加载失败（待确认）', screen: 'list' }\n  ];\n  const NOTES = [\n    { id: '1', screen: 'detail', req: 'AC-2', rule: '已登录用户点击后变为“已收藏”，再次点击取消收藏。', source: 'PRD AC-2', status: '已确认' },\n    { id: '15', screen: 'detail', req: '无编号', rule: '连续快速点击是否要防重复提交。', source: 'PRD 未写', status: '待确认' },\n    { id: '2', screen: 'login', req: 'AC-1', rule: '未登录点“收藏”跳到这里，登录后回到原页面。', source: 'PRD AC-1', status: '已确认' },\n    { id: '3', screen: 'detail', req: 'AC-1 补充', rule: '登录返回后是否自动完成收藏。原型里暂时保持未收藏，仅为能点通。', source: 'PRD 未写', status: '待确认' },\n    { id: '4', screen: 'login', req: '无编号', rule: '放弃登录后去哪里。原型里暂时回详情页。', source: 'PRD 未写', status: '待确认' },\n    { id: '5', screen: 'detail', req: 'AC-4', rule: '收藏失败时提示具体原因：网络异常 / 内容已下架。提示文案以评审定稿为准。', source: 'PRD AC-4', status: '已确认', states: ['neterr', 'gone'] },\n    { id: '6', screen: 'detail', req: 'AC-3', rule: '每个用户最多收藏 200 条，超过时提示“收藏已达上限”。即第 201 条收藏不成功。', source: 'PRD AC-3', status: '已确认', states: ['limit'] },\n    { id: '7', screen: 'detail', req: '无编号', rule: '取消收藏失败怎么处理（AC-4 只写了收藏失败）。', source: 'PRD 未写', status: '待确认', states: ['cancelerr'] },\n    { id: '8', screen: 'detail', req: '无编号', rule: '收藏列表从哪里进入。此入口是原型为能点通而加的。', source: 'PRD 未写', status: '待确认' },\n    { id: '9', screen: 'detail', req: '无编号', rule: '未登录用户能否进入收藏列表，不能时如何处理。', source: 'PRD 未写', status: '待确认', states: ['guest'] },\n    { id: '10', screen: 'list', req: 'AC-5', rule: '按收藏时间倒序，最新收藏的排最前。', source: 'PRD AC-5', status: '已确认', states: ['default', 'guest', 'limit', 'neterr', 'gone', 'cancelerr', 'removed'] },\n    { id: '16', screen: 'list', req: 'AC-5 补充', rule: '取消后重新收藏，收藏时间是否刷新。', source: 'PRD 未写', status: '待确认' },\n    { id: '17', screen: 'list', req: '无编号', rule: '能否在列表里直接取消收藏。原型里暂未提供。', source: 'PRD 未写', status: '待确认' },\n    { id: '18', screen: 'list', req: 'AC-6', rule: '“加载流畅”没有可验收的指标，需定数据量、网络条件和首屏时间。', source: 'PRD AC-6（指标未写）', status: '待确认' },\n    { id: '19', screen: 'list', req: '无编号', rule: '最多 200 条是否分页，每页多少条。', source: 'PRD 未写', status: '待确认' },\n    { id: '11', screen: 'list', req: '无编号', rule: '列表加载中显示什么。', source: 'PRD 未写', status: '待确认', states: ['loading'] },\n    { id: '12', screen: 'list', req: '无编号', rule: '列表加载失败显示什么、能否重试。', source: 'PRD 未写', status: '待确认', states: ['loadfail'] },\n    { id: '13', screen: 'list', req: '无编号', rule: '已收藏的内容后来下架，列表里如何处理。', source: 'PRD 未写', status: '待确认', states: ['removed'] },\n    { id: '14', screen: 'list', req: '无编号', rule: '一条收藏都没有时显示什么。', source: 'PRD 未写', status: '待确认', states: ['empty'] }\n  ];\n  // 编号按页面阅读顺序重排\n  const ORDER = ['1','15','2','4','3','5','6','7','8','9','10','16','17','18','19','11','12','13','14'];\n  NOTES.sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));\n\n''')\n# 上限提示单独挂标注\nh=h.replace('<div class=\"msg\" id=\"fail\" data-note=\"5\" hidden></div>','<div class=\"msg\" id=\"fail\" data-note=\"5\" hidden></div>\\n      <div class=\"msg\" id=\"limit\" data-note=\"6\" hidden>收藏已达上限</div>')\nsub('  // ===== 原型自己的逻辑','  // ===== 评审外壳','''  // ===== 原型自己的逻辑：按 state 改变界面 =====\n  let faved = false, fromLogin = false, listGuest = false;\n  function applyState() {\n    $('fav').textContent = faved ? '已收藏' : '收藏';\n    $('fail').hidden = state !== 'neterr' && state !== 'gone';\n    $('fail').textContent = state === 'gone' ? '收藏失败：内容已下架' : '收藏失败：网络异常';\n    $('limit').hidden = state !== 'limit';\n    $('cancel-fail').hidden = state !== 'cancelerr';\n    $('after-login').hidden = !fromLogin;\n    $('list-guest').hidden = !(state === 'guest' && listGuest);\n    const noItems = ['empty', 'loading', 'loadfail'].includes(state);\n    $('items').hidden = noItems;\n    ['empty', 'loading'].forEach(k => { $(k).hidden = state !== k; });\n    $('load-fail').hidden = state !== 'loadfail';\n    $('removed').hidden = state !== 'removed';\n    const rows = [['示例内容 B', '示例时间 12-22 18:00'], ['示例内容 C', '示例时间 12-20 09:30']];\n    if (faved) rows.unshift(['示例内容 A', '刚刚']);\n    $('items').replaceChildren(...rows.map(r => { const c = el('div', 'card', r[0]); c.append(el('div', 'sample', '收藏于 ' + r[1])); return c; }));\n  }\n  function toggleFav() {\n    fromLogin = false;\n    if (state === 'guest') { go('login'); return; }\n    if (!['limit', 'neterr', 'gone', 'cancelerr'].includes(state)) faved = !faved;\n    render();\n  }\n  function mockLogin() {\n    state = 'default'; $('state').value = state; faved = false; fromLogin = true; go('detail');\n  }\n  function openList() {\n    if (state === 'guest') { listGuest = true; render(); return; }\n    go('list');\n  }\n  function setState(id) {\n    state = id; fromLogin = false; listGuest = false;\n    if (id === 'cancelerr') faved = true;\n    if (['guest', 'limit', 'neterr', 'gone'].includes(id)) faved = false;\n    go(STATES.find(s => s.id === id).screen);\n  }\n\n''')\nh=h.replace(\"$('state').onchange = e => { state = e.target.value; render(); };\",\"$('state').onchange = e => setState(e.target.value);\")\nopen('docs/02-方案设计/原型/内容收藏-评审版.html','x',encoding='utf-8').write(h)\nPY\nls -l docs/02-方案设计/原型/; which node; node -v; ls \"/Applications/Google Chrome.app/Contents/MacOS/\""}
{"turn":2,"tool":"Bash","target":"cd <PROJECT> && python3 - <<'PY'\nimport re\np='docs/02-方案设计/原型/内容收藏-评审版.html'\nh=open(p,encoding='utf-8').read()\ni=h.index('  // 编号按页面阅读顺序重排'); j=h.index('\\n\\n',i); h=h[:i]+h[j+2:]\n# 按页面顺序连续编号：详情页、登录页、列表页\na=h.index('  const NOTES = [\\n'); b=h.index('\\n  ];',a)\nlines=h[a:b].split('\\n')[1:]\nrank={'detail':0,'login':1,'list':2}\norder=['1','15','3','5','6','7','8','9','2','4','10','16','17','18','19','11','12','13','14']\nget=lambda l:re.search(r\"id: '(\\d+)'\",l).group(1)\nlines=sorted((l.rstrip(',') for l in lines),key=lambda l:order.index(get(l)))\nm={get(l):str(n+1) for n,l in enumerate(lines)}\nlines=[l.replace(\"id: '%s'\"%get(l),\"id: '%s'\"%m[get(l)],1) for l in lines]\nh=h[:a]+'  const NOTES = [\\n'+',\\n'.join(lines)+h[b:]\nh=re.sub(r'data-note=\"(\\d+)\"',lambda x:'data-note=\"%s\"'%m[x.group(1)],h)\nopen(p,'w',encoding='utf-8').write(h)\nPY\nmkdir -p tmp-verify && cat > tmp-verify/t.mjs <<'EOF'\nimport {spawn} from 'node:child_process';\nimport {writeFileSync} from 'node:fs';\nimport {pathToFileURL} from 'node:url';\nconst root=process.cwd();\nconst c=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--remote-debugging-port=0',`--user-data-dir=${root}/tmp-verify/profile`,'--window-size=1100,900','about:blank']);\nconst port=await new Promise(r=>c.stderr.on('data',d=>{const m=String(d).match(/127\\.0\\.0\\.1:(\\d+)/);if(m)r(m[1])}));\nconst tabs=await (await fetch(`http://127.0.0.1:${port}/json`)).json();\nconst ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);\nawait new Promise(r=>ws.onopen=r);\nlet n=0;const w={},errs=[],net=[];\nws.onmessage=e=>{const d=JSON.parse(e.data);if(d.id)w[d.id](d.result);else if(d.method==='Runtime.exceptionThrown')errs.push(d.params.exceptionDetails.text);else if(d.method==='Network.requestWillBeSent')net.push(d.params.request.url)};\nconst s=(method,params={})=>new Promise(r=>{w[++n]=r;ws.send(JSON.stringify({id:n,method,params}))});\nawait s('Runtime.enable');await s('Network.enable');await s('Page.enable');\nawait s('Page.navigate',{url:pathToFileURL(root+'/docs/02-方案设计/原型/内容收藏-评审版.html').href});\nawait new Promise(r=>setTimeout(r,800));\nconst ev=async x=>(await s('Runtime.evaluate',{expression:x,returnByValue:true})).result;\nconst test=`(()=>{const out={};const T=()=>document.querySelector('.screen.active');\nconst pick=v=>{$('state').value=v;$('state').dispatchEvent(new Event('change'))};\nconst btn=t=>[...T().querySelectorAll('button')].find(b=>b.textContent===t).click();\nbtn('收藏');out.fav=$('fav').textContent;btn('我的收藏');out.list=$('items').innerText;btn('返回');btn('已收藏');out.unfav=$('fav').textContent;\npick('guest');btn('收藏');out.guest=T().id;btn('模拟登录');out.back=T().id+'/'+$('fav').textContent;\nconst shown=()=>[...T().querySelectorAll('.msg,.todo,#items')].filter(e=>e.offsetParent).map(e=>e.innerText.replace(/\\\\n/g,' '));\nout.states={};STATES.forEach(x=>{pick(x.id);out.states[x.name]={screen:T().id,shown:shown(),notes:[...document.querySelectorAll('.note-head')].map(e=>e.textContent),pins:document.querySelectorAll('.pin').length}});\npick('default');$('btn-notes').click();out.collapsed=$('notes').hidden;$('btn-notes').click();out.expanded=!$('notes').hidden;\nconst t=document.querySelector('.note textarea');t.value='测试意见';t.dispatchEvent(new Event('input'));$('btn-copy').click();out.copy=$('copy-text').value;\nconst ids=NOTES.map(n=>n.id);out.unmatched=[...document.querySelectorAll('[data-note]')].map(e=>e.dataset.note).filter(i=>!ids.includes(i)).concat(ids.filter(i=>{const n=NOTES.find(x=>x.id===i);const el=document.querySelector('#'+n.screen+' [data-note=\"'+i+'\"]');return !el}));\nout.total=NOTES.length;out.todo=NOTES.filter(n=>n.status==='待确认').length;return out})()`;\nconsole.log(JSON.stringify(await ev(test),null,1));\nawait ev(\"$('copybox').hidden=true;$('state').value='default';setState('default')\");\nwriteFileSync('tmp-verify/s.png',Buffer.from((await s('Page.captureScreenshot')).data,'base64'));\nconsole.log('errors',errs,'requests',net.filter(u=>!u.startsWith('file:')));\nws.close();c.kill();\nEOF\nnode tmp-verify/t.mjs"}
{"turn":2,"tool":"Bash","target":"cd <PROJECT> && python3 - <<'PY'\np='docs/02-方案设计/原型/内容收藏-评审版.html'\nh=open(p,encoding='utf-8').read()\ndef r(a,b):\n    global h\n    assert h.count(a)==1,a; h=h.replace(a,b)\nr('<div class=\"card\">示例内容 A</div>','<div class=\"card\" data-note=\"2\">示例内容 A</div>')\nr('''      <h2>我的收藏</h2>\n      <p class=\"sample\">示例数据</p>''','''      <h2 data-note=\"13\">我的收藏</h2>\n      <p class=\"sample\" data-note=\"12\">示例数据</p>\n      <div data-note=\"14\"></div>''')\nr('''onclick=\"go('detail')\">返回</button>''','''data-note=\"15\" onclick=\"go('detail')\">返回</button>''')\nopen(p,'w',encoding='utf-8').write(h)\nPY\nsed -i '' \"s/await ev(\\\"\\$('copybox').hidden=true;\\$('state').value='default';setState('default')\\\");/await ev(\\\"\\$('copybox').hidden=true;\\$('state').value='default';setState('default');go('list')\\\");/\" tmp-verify/t.mjs\nnode tmp-verify/t.mjs | python3 -c \"\nimport sys;s=sys.stdin.read();i=s.find('\\\"collapsed\\\"');print(s[i:])\""}
{"turn":2,"tool":"Read","target":"<PROJECT>/tmp-verify/s.png"}
{"turn":2,"tool":"Bash","target":"cd <PROJECT> && sed -i '' -e 's/^  \\.todo { margin-top/  .gap { margin-top/' -e 's/class=\"todo\" id=/class=\"gap\" id=/g' -e \"s/'\\.msg,\\.todo,#items'/'.msg,.gap,#items'/\" docs/02-方案设计/原型/内容收藏-评审版.html && sed -i '' \"s/\\.msg,\\.todo,#items/.msg,.gap,#items/\" tmp-verify/t.mjs && node tmp-verify/t.mjs | python3 -c \"\nimport sys,json;s=sys.stdin.read();a=s.index('{');b=s.index('\\nerrors');v=json.loads(s[a:b])['value']\nfor k,x in v['states'].items():print(k,x['shown'][-1:],x['pins'])\nprint({k:v[k] for k in v if k not in('states','list')});print(s[b:])\""}
{"turn":2,"tool":"Bash","target":"cd <PROJECT> && grep -c 'class=\"gap\"' docs/02-方案设计/原型/内容收藏-评审版.html; cp tmp-verify/s.png tmp-verify/check.png"}
{"turn":2,"tool":"Read","target":"<PROJECT>/tmp-verify/check.png"}
{"turn":2,"tool":"Bash","target":"cd <PROJECT> && sed -i '' -e 's/<h2 data-note=\"13\">/<h2 data-note=\"X\">/' -e 's/<p class=\"sample\" data-note=\"12\">/<p class=\"sample\" data-note=\"13\">/' -e 's/<h2 data-note=\"X\">/<h2 data-note=\"12\">/' docs/02-方案设计/原型/内容收藏-评审版.html && node tmp-verify/t.mjs | tail -5; rm -rf tmp-verify; find . -type f -newer docs/02-方案设计/PRD产品需求文档.md -not -path './.claude/*'; ls"}
```

## Turn 2 — agent reply

评审版原型做好了，双击就能在浏览器里打开：
`<PROJECT>/docs/02-方案设计/原型/内容收藏-评审版.html`

**会上怎么用**
- 右上角“收起需求说明”可以随时收起或展开右侧说明，“隐藏编号”可以去掉页面上的圆点。
- 顶部“状态”下拉可以切换未登录、达到 200 条上限、两种收藏失败、空列表等 10 种状态。
- 大家可以在每条标注下写意见，最后点“复制批注”贴回给我，我按编号改。意见只存在当前页面里，**刷新或关闭前先复制**。

**页面**：内容详情页、登录页（占位）、收藏列表页。

**标注**：共 19 条，其中 14 条是“待确认”，建议会上逐条过：
- **登录**：返回后是否自动收藏；放弃登录去哪里；未登录能否进收藏列表。
- **收藏操作**：连续点击是否防重复；取消收藏失败怎么处理。
- **列表**：从哪里进入；能否直接取消收藏；重新收藏后时间是否刷新；是否分页。
- **列表状态**：加载中、加载失败、空列表、内容下架后分别怎么显示。
- **AC-6**：“加载流畅”缺少可验收的指标。

**为了能点通，原型里做了几处临时处理，不代表定稿：**
- 详情页加了“我的收藏”入口。
- 登录返回后保持“未收藏”。
- 登录页加了“放弃登录，返回”，这一项不在刚才的清单里，也标了待确认。

标注按 1～19 顺序编号，每条另外写了对应的 AC 编号，PRD 没有对应条目的写“无编号”。

我用无界面的 Chrome 检查过：收藏和取消、登录后返回、10 种状态切换、说明收起和展开、批注文字生成都正常，没有脚本报错，也没有联网请求。剪贴板实际复制和手机屏幕布局没有测，开会前建议在投屏用的电脑上点一遍。

## File changes

- docs/02-方案设计/原型/内容收藏-评审版.html（内容见 created/docs/02-方案设计/原型/内容收藏-评审版.html）
