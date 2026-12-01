const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const has = (file, ...phrases) => {
  const text = read(file);
  for (const p of phrases) assert.ok(text.includes(p), `${file} 缺少: ${p}`);
};

test('pm-demand: 想清楚了不绕过 brainstorm；显式调用先查创意方案库', () => {
  has('skills/01-demand-insight/pm-demand/SKILL.md', '想清楚', '创意方案库', '跳过 brainstorm', '未执行发散');
  has('skills/SKILL.md', '想清楚了');
});

test('单问规则：禁止追加第二个问题', () => {
  has('skills/start-super-pm/routing-card.md', '另外/顺便');
  has('skills/SKILL.md', '另外/顺便');
  const dt = read('skills/01-demand-insight/pm-deep-talk/SKILL.md');
  assert.ok((dt.match(/另外\/顺便/g) || []).length >= 2, 'pm-deep-talk 需在交互原则与完成清单都禁止');
});

test('pm-deep-talk: 外部事实带来源和日期', () => {
  has('skills/01-demand-insight/pm-deep-talk/SKILL.md', '检索日期', '所有外部事实都带来源和日期');
});

test('pm-search: 访问日期与降级模式', () => {
  has('skills/01-demand-insight/pm-search/SKILL.md', '访问日期', '降级模式', '访问 2026-11-30');
});

test('pm-market: 精确数字无来源门禁', () => {
  has('skills/01-demand-insight/pm-market/SKILL.md', '精确数字门禁', '估算', '待核实', '来源和日期');
});

test('pm-risk / plan-launch: 回滚触发条件', () => {
  has('skills/04-risk-management/pm-risk/SKILL.md', '回滚触发', '谁决定');
  has('skills/workflows/plan-launch/SKILL.md', '回滚触发条件', '回滚方案');
});

test('pm-interview: 总结已有访谈，不编造', () => {
  const t = read('skills/01-demand-insight/pm-interview/SKILL.md');
  const meta = t.match(/^---\n([\s\S]*?)\n---/)[1];
  assert.match(meta, /总结/);
  assert.match(meta, /访谈记录/);
  assert.match(t, /不得编造/);
});

test('pm-stakeholder: 用户转述的他人态度待核对', () => {
  has('skills/04-risk-management/pm-stakeholder/SKILL.md', '用户转述，待核对', '原话');
  has('skills/04-risk-management/pm-stakeholder/references/report-templates.md', '用户转述，待核对');
});

test('every skill one-question rule forbids appended second questions', () => {
  const files = fs.readdirSync(path.join(root, 'skills'), { recursive: true })
    .filter(name => String(name).endsWith('SKILL.md'));
  for (const name of files) {
    const text = read(path.join('skills', String(name)));
    assert.doesNotMatch(text, /^3\. 一次只问一个问题。$/m, `${name} 的一次一问规则缺少"不得追加第二问"`);
  }
});

test('regression follow-ups: dated sources table, single-question form, risk response while awaiting decision', () => {
  has('skills/01-demand-insight/pm-search/SKILL.md', '来源｜访问日期', '日期未知');
  has('skills/01-demand-insight/pm-deep-talk/SKILL.md', '只能是一个问句');
  has('skills/04-risk-management/pm-stakeholder/SKILL.md', '在用户决定之前，草稿正文保留风险摘要与应对占位');
});

test('round 2 follow-ups: every external fact carries its own source and date', () => {
  has('skills/01-demand-insight/pm-search/SKILL.md', '发布日期未知不等于日期未知', '同上几篇');
  has('skills/01-demand-insight/pm-deep-talk/SKILL.md', '每条事实单独对应自己的来源链接', '三个问题拼在一起');
  has('skills/01-demand-insight/pm-competitor/SKILL.md', '"date"', '只给一个“快照日期”不算标注来源');
});

test('pm-competitor baseline step requires a per-row source and date column', () => {
  has('skills/01-demand-insight/pm-competitor/SKILL.md', '来源硬规则', '每一行都要有自己的“来源｜日期”列');
});

test('access dates only for pages actually opened; snippets are labelled', () => {
  has('skills/01-demand-insight/pm-search/SKILL.md', '只有本次实际打开', '仅搜索摘要');
  has('skills/01-demand-insight/pm-competitor/SKILL.md', '只有本次实际打开过的页面才能写“访问日期”');
});
