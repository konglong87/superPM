const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const frontmatter = text => text.match(/^---\n([\s\S]*?)\n---/)?.[1] || '';

test('pm-risk adds a pre-mortem mode that never invents probabilities', () => {
  const text = read('skills/04-risk-management/pm-risk/SKILL.md');
  assert.match(frontmatter(text), /事前验尸|pre-mortem/);
  assert.match(text, /### 模式 B：事前验尸（pre-mortem）/);
  assert.match(text, /不编造概率、损失金额、事故率/);
  assert.match(text, /候选原因（待确认）/);
  assert.match(text, /纸老虎”必须写出为什么不用太担心的依据/);
  assert.match(text, /不点名指责个人/);
  assert.match(text, /大象的描述只陈述用户说过或素材写明的事实；你的推断[^\n]*必须标“推断，待确认”/);
  assert.match(text, /真问题（Tigers）[\s\S]*纸老虎（Paper Tigers）[\s\S]*大象（Elephants）/);
  assert.ok(fs.existsSync(path.join(root, 'skills/04-risk-management/pm-risk/references/output-template.md')));
});

test('pm-market offers SWOT, PESTEL and Five Forces with sourced external factors', () => {
  const text = read('skills/01-demand-insight/pm-market/SKILL.md');
  for (const k of ['SWOT', 'PESTEL', '波特五力']) assert.match(frontmatter(text), new RegExp(k));
  assert.match(text, /F\) 战略框架分析/);
  assert.match(text, /没有来源的写“推断，待核实”/);
  assert.match(text, /优势、劣势只来自用户提供的信息或已有产物/);
  assert.match(text, /所以呢/);
  assert.match(text, /文章发布日期另写“发布于”，不能代替访问日期；不得写“同上”/);
  const ref = read('skills/01-demand-insight/pm-market/references/strategy-frameworks.md');
  for (const k of ['## 一、SWOT', '## 二、PESTEL', '## 三、波特五力']) assert.ok(ref.includes(k), k);
  assert.match(text, /精确数字门禁/, 'existing precise-number gate must stay inline');
});

test('pm-proto can produce a self-contained, clearly labelled HTML prototype', () => {
  const text = read('skills/02-solution-design/pm-proto/SKILL.md');
  assert.match(frontmatter(text), /HTML 原型/);
  assert.match(text, /### 步骤 6b（可选）：可运行 HTML 原型/);
  assert.match(text, /不引用 CDN、外部字体、外部图片或任何网络请求/);
  assert.match(text, /原型，仅供测试/);
  assert.match(text, /不收集真实账号、手机号或支付信息/);
  assert.match(text, /示例数据标明“示例”/);
  const ref = read('skills/02-solution-design/pm-proto/references/html-prototype.md');
  assert.doesNotMatch(ref, /<script[^>]+src=|<link[^>]+href=["']https?:|@import|https?:\/\//, 'skeleton must not load external resources');
});

test('the three new modes are routed', () => {
  for (const f of ['skills/start-super-pm/SKILL.md', 'skills/start-super-pm/routing-card.md']) {
    const t = read(f);
    assert.match(t, /事前验尸[\s\S]*pm-risk|pm-risk[\s\S]*事前验尸/, `${f} pre-mortem`);
    assert.match(t, /SWOT/, `${f} SWOT`);
    assert.match(t, /HTML 原型/, `${f} HTML prototype`);
  }
});

test('plan-launch gates release on compliance and acceptance', () => {
  const contract = JSON.parse(read('skills/_shared/workflow-contract.json'));
  assert.deepEqual(contract.commands['plan-launch'], ['pm-risk', 'pm-compliance', 'pm-cross', 'pm-agile', 'pm-acceptance', 'pm-release']);
  const text = read('skills/workflows/plan-launch/SKILL.md');
  assert.match(text, /不适用时说明理由后跳过/);
  assert.match(text, /尚未完成时不假装验收/);
  assert.match(text, /未通过或未验证的核心验收标准是上线阻塞项/);
  assert.match(text, /\/pm-gtm/);
});

test('selfcheck flags skills over the 300-line budget and every skill meets it', () => {
  assert.match(read('skills/00-tools/pm-selfcheck/scripts/selfcheck.sh'), /lines > 300/);
  const over = [];
  (function walk(d) {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const f = path.join(d, e.name);
      if (e.isDirectory()) walk(f);
      else if (e.name === 'SKILL.md' && fs.readFileSync(f, 'utf8').split('\n').length > 301) over.push(path.relative(root, f));
    }
  })(path.join(root, 'skills'));
  assert.deepEqual(over, []);
});

test('every references/ path mentioned in a SKILL.md exists', () => {
  const missing = [];
  (function walk(d) {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const f = path.join(d, e.name);
      if (e.isDirectory()) walk(f);
      else if (e.name === 'SKILL.md') {
        for (const m of fs.readFileSync(f, 'utf8').matchAll(/references\/([\w.-]+\.md)/g)) {
          if (!fs.existsSync(path.join(path.dirname(f), 'references', m[1]))) missing.push(`${path.relative(root, f)} → ${m[1]}`);
        }
      }
    }
  })(path.join(root, 'skills'));
  assert.deepEqual(missing, []);
});
