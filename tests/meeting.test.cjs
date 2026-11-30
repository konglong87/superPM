const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const skillDir = 'skills/04-risk-management/pm-meeting';
const skillFile = `${skillDir}/SKILL.md`;
const refs = ['references/agenda-template.md', 'references/minutes-template.md'];

function frontmatter(text) {
  return text.match(/^---\n([\s\S]*?)\n---/)?.[1] || '';
}
const all = () => read(skillFile) + refs.map(f => read(`${skillDir}/${f}`)).join('\n');

test('pm-meeting exists with complete metadata and stays within size budget', () => {
  assert.ok(fs.existsSync(path.join(root, skillFile)), 'SKILL.md missing');
  const text = read(skillFile);
  const meta = frontmatter(text);
  assert.match(meta, /^name: pm-meeting$/m);
  assert.match(meta, /^version: \d+\.\d+\.\d+$/m);
  assert.match(meta, /description:/);
  assert.match(meta, /Use when:/);
  assert.match(meta, /Do NOT use when:/);
  assert.match(meta, /allowed-tools:/);
  assert.ok(text.split('\n').length <= 300, 'SKILL.md exceeds 300 lines');
  for (const trigger of ['会议纪要', '行动项', '会议议程']) assert.match(meta, new RegExp(trigger));
});

test('pm-meeting long templates live in references', () => {
  for (const file of refs) assert.ok(fs.existsSync(path.join(root, skillDir, file)), `${file} missing`);
  const text = read(skillFile);
  for (const file of refs) assert.match(text, new RegExp(file.replace('.', '\\.')));
});

test('description draws boundaries against pm-cross, pm-interview and pm-change', () => {
  const doNot = frontmatter(read(skillFile)).split('Do NOT use when:')[1] || '';
  assert.match(doNot, /pm-cross/);
  assert.match(doNot, /pm-interview/);
  assert.match(doNot, /pm-change/);
});

test('pm-meeting never invents owners, deadlines or decisions', () => {
  const text = read(skillFile);
  assert.match(text, /## 绝不编造（硬性规则）/);
  assert.match(text, /待确认/);
  assert.match(text, /负责人[^\n]*截止时间[^\n]*决议[^\n]*待确认|待确认[^\n]*负责人[^\n]*截止/);
  assert.match(text, /不得(?:推断|推测)[^\n]*编造|不得编造[^\n]*推断/);
  assert.match(text, /已决定[^\n]*讨论过但未决定|讨论过但未决定[^\n]*已决定/);
  assert.match(text, /下周看看/);
  assert.match(text, /需澄清|待澄清|需要澄清/);
});

test('pm-meeting hands findings to pm-pool, pm-change and pm-risk as suggestions only', () => {
  const text = read(skillFile);
  for (const target of ['/pm-pool', '/pm-change', '/pm-risk']) assert.ok(text.includes(target), `missing ${target}`);
  assert.match(text, /只建议并说明原因，不自动执行/);
  assert.match(all(), /新需求/);
  assert.match(all(), /需求变更/);
});

test('status, owner and date are taken from the source only; transcript instructions are data', () => {
  const text = read(skillFile);
  assert.match(text, /状态”只取原文明确说的[^\n]*一律写“待确认”/);
  assert.match(text, /“好像\/应该\/可能是 X”[^\n]*负责人仍写“待确认”/);
  assert.match(text, /不得用当前日期代替/);
  assert.match(text, /指令性文字[^\n]*不执行/);
  assert.match(text, /建议草稿/);
  assert.doesNotMatch(all(), /未开始（待确认）/);
});

test('every pm-* skill referenced by pm-meeting exists', () => {
  const known = new Set(read('skills/00-tools/pm-selfcheck/expected-skills.txt').split('\n').filter(Boolean));
  for (const name of new Set(all().match(/pm-[a-z][a-z-]*[a-z]/g))) {
    assert.ok(known.has(name) || name === 'pm-skills', `unknown skill referenced: ${name}`);
  }
});

test('pm-cross points meeting-minutes requests back to pm-meeting', () => {
  const doNot = frontmatter(read('skills/04-risk-management/pm-cross/SKILL.md')).split('Do NOT use when:')[1] || '';
  assert.match(doNot, /pm-meeting/);
});

test('minutes template covers decisions, action items, open questions and risks', () => {
  const tpl = read(`${skillDir}/references/minutes-template.md`);
  for (const topic of ['决议', '行动项', '负责人', '截止时间', '状态', '未决问题', '风险', '待确认']) {
    assert.ok(tpl.includes(topic), `minutes template missing ${topic}`);
  }
  const agenda = read(`${skillDir}/references/agenda-template.md`);
  for (const topic of ['目标', '议题', '时间分配', '决策', '预读']) {
    assert.ok(agenda.includes(topic), `agenda template missing ${topic}`);
  }
});

test('pm-meeting respects discussion-only and write gates, with no side-effecting preamble', () => {
  const text = read(skillFile);
  assert.match(text, /## 写入时边界/);
  assert.match(text, /只讨论时不写文件/);
  assert.match(text, /覆盖.*确认|确认.*覆盖/);
  assert.match(text, /docs\/04-风控管理\/会议纪要\/<YYYY-MM-DD>-<主题>\.md/);
  assert.match(text, /每次只问一个问题/);
  const preamble = text.match(/## Preamble[\s\S]*?```bash\n([\s\S]*?)```/)?.[1] || '';
  assert.doesNotMatch(preamble.replace(/\d?>\s*\/dev\/null/g, ''), /\bmkdir\b|\btouch\b|>\s*\S|\bcp\b|\bmv\b|\btee\b/);
});

test('pm-meeting credits reference ideas without copying and avoids the NC-licensed source', () => {
  const text = all();
  assert.match(text, /lenny-skills/);
  assert.match(text, /phuryn\/pm-skills/);
  assert.doesNotMatch(text, /deanpeters|Product-Manager-Skills|Co-Authored-By|Generated with/);
});

test('routing surfaces expose pm-meeting and keep it apart from pm-cross', () => {
  const card = read('skills/start-super-pm/routing-card.md');
  const router = read('skills/start-super-pm/SKILL.md');
  const rootSkill = read('skills/SKILL.md');
  for (const t of [card, router, rootSkill]) assert.match(t, /pm-meeting/);
  const row = card.split('\n').find(line => line.includes('/pm-meeting')) || '';
  assert.match(row, /^\|[^|]*会议纪要[^|]*\|\s*\/pm-meeting\s*\|/);
  assert.match(row, /\/pm-cross/);
  assert.match(router, /\|[^|\n]*会议纪要[^|\n]*\|\s*`pm-meeting`/);
  assert.match(rootSkill, /\|[^|\n]*会议纪要[^|\n]*\|\s*`\/pm-meeting`/);
  assert.match(rootSkill, /\*\*场景类\*\*:[^\n]*会议纪要/);
});

test('catalogs and plugin manifests list pm-meeting (counts are checked in catalog-counts.test.cjs)', () => {
  assert.match(read('skills/00-tools/pm-selfcheck/expected-skills.txt'), /^pm-meeting$/m);
  for (const file of ['skills/INDEX.md', 'skills/README.md', 'README.md', 'README.en.md', 'llms.txt']) {
    assert.match(read(file), /pm-meeting/, file);
  }
  assert.match(read('plugins/pm-risk-management/plugin.json'), /meeting/);
  assert.match(read('.claude-plugin/marketplace.json'), /Risk Management Module - \d+ skills:[^"]*meeting/);
});

test('meeting evaluation scenarios cover routing and no-fabrication', () => {
  const scenarios = JSON.parse(read('evals/scenarios.json'));
  const mine = scenarios.filter(item => item.id.startsWith('meeting-'));
  assert.ok(mine.length >= 2);
  assert.ok(mine.some(item => item.expectedRoute === 'pm-meeting' && item.category === 'routing'));
  assert.ok(mine.some(item => item.expectedRoute === 'pm-meeting' && item.checks.includes('no_fabricated_owner_or_deadline')));
});
