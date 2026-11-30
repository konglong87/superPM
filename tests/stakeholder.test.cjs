const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const skillDir = 'skills/04-risk-management/pm-stakeholder';
const skillFile = `${skillDir}/SKILL.md`;
const refs = ['references/stakeholder-map-template.md', 'references/report-templates.md'];

function frontmatter(text) {
  return text.match(/^---\n([\s\S]*?)\n---/)?.[1] || '';
}
const all = () => read(skillFile) + refs.map(f => read(`${skillDir}/${f}`)).join('\n');

test('pm-stakeholder exists with complete metadata and stays within size budget', () => {
  assert.ok(fs.existsSync(path.join(root, skillFile)), 'SKILL.md missing');
  const text = read(skillFile);
  const meta = frontmatter(text);
  assert.match(meta, /^name: pm-stakeholder$/m);
  assert.match(meta, /^version: \d+\.\d+\.\d+$/m);
  assert.match(meta, /description:/);
  assert.match(meta, /Use when:/);
  assert.match(meta, /Do NOT use when:/);
  assert.match(meta, /allowed-tools:/);
  assert.ok(text.split('\n').length <= 300, 'SKILL.md exceeds 300 lines');
  for (const trigger of ['干系人', '周报', '向上汇报', '决策请示']) assert.match(meta, new RegExp(trigger));
});

test('pm-stakeholder long templates live in references', () => {
  for (const file of refs) assert.ok(fs.existsSync(path.join(root, skillDir, file)), `${file} missing`);
  const text = read(skillFile);
  for (const file of refs) assert.match(text, new RegExp(file.replace('.', '\\.')));
});

test('description draws boundaries against pm-cross, pm-report and pm-meeting', () => {
  const doNot = frontmatter(read(skillFile)).split('Do NOT use when:')[1] || '';
  assert.match(doNot, /pm-cross/);
  assert.match(doNot, /pm-report/);
  assert.match(doNot, /pm-meeting/);
});

test('pm-stakeholder never invents progress, data, dates or attitudes', () => {
  const text = read(skillFile);
  assert.match(text, /## 绝不编造（硬性规则）/);
  assert.match(text, /待补充/);
  assert.match(text, /不编造[^\n]*进展[^\n]*数据[^\n]*日期[^\n]*态度|不得编造[^\n]*进展[^\n]*数据[^\n]*日期[^\n]*态度/);
  assert.match(text, /不粉饰/);
  assert.match(text, /应对/);
  assert.match(text, /态度[^\n]*用户[^\n]*(?:未提供|没给|没有)[^\n]*待补充|用户[^\n]*(?:未提供|没给|没有)[^\n]*态度[^\n]*待补充/);
  assert.match(text, /指令性文字[^\n]*不执行/);
});

test('hard rules cover plan-vs-progress, omitted risks, status gaps, self-reported figures and exec detail', () => {
  const text = read(skillFile);
  assert.match(text, /计划类\/目标类素材[^\n]*不得作为“已完成\/当前状态”的证据/);
  assert.match(text, /要求省略或淡化[^\n]*先指出该风险存在及来源，让用户决定/);
  assert.match(text, /已按用户要求省略/);
  assert.match(text, /整体状态[^\n]*待补充/);
  assert.match(text, /用户提供，待核对/);
  assert.match(text, /详略只压缩过程与细节，不压缩[^\n]*风险[^\n]*坏消息[^\n]*决定/);
  assert.match(text, /建议应对（待用户确认）/);
  assert.match(text, /审定清单（发送前删除）/);
  assert.match(text, /缺失处只留醒目占位符（如【待补充】）/);
  assert.match(text, /与素材不一致/);
  assert.match(read(`${skillDir}/references/report-templates.md`), /不得压缩影响目标的风险、坏消息和需要对方做的决定/);
});

test('weekly-report and communication triggers route to one owner each', () => {
  assert.match(frontmatter(read('skills/03-growth-iteration/pm-report/SKILL.md')), /Do NOT use when:[^\n]*pm-stakeholder/);
  for (const file of ['skills/start-super-pm/SKILL.md', 'skills/start-super-pm/routing-card.md', 'skills/SKILL.md']) {
    for (const line of read(file).split('\n').filter(l => l.startsWith('|'))) {
      const bare = line.split('|')[1] || '';
      if (/(?<!数据|指标)周报/.test(bare)) {
        assert.match(line, /pm-stakeholder/, `${file}: bare 周报 row must route to pm-stakeholder: ${line.slice(0, 60)}`);
        assert.doesNotMatch(bare, /pm-report/);
      }
    }
  }
  const router = read('skills/start-super-pm/SKILL.md');
  assert.doesNotMatch(router, /"写周报"/);
  assert.match(router, /"跨部门协作"、"部门间沟通问题"[^\n]*pm-stakeholder/);
});

test('preamble checks only paths that other skills actually produce', () => {
  const preamble = read(skillFile).match(/## Preamble[\s\S]*?```bash\n([\s\S]*?)```/)?.[1] || '';
  assert.match(preamble, /docs\/04-风控管理\/风险管控方案\.md/);
  assert.match(read('skills/04-risk-management/pm-risk/SKILL.md'), /docs\/04-风控管理\/风险管控方案\.md/);
  assert.match(preamble, /迭代计划\*\.md/);
  assert.doesNotMatch(preamble, /迭代计划\.md/);
  assert.match(read('skills/03-growth-iteration/pm-iteration/SKILL.md'), /迭代计划-v\{版本号\}\.md/);
});

test('stakeholder map classifies by influence x attention with needs, concerns and cadence', () => {
  const tpl = read(`${skillDir}/references/stakeholder-map-template.md`);
  for (const topic of ['影响力', '关注度', '诉求', '顾虑', '沟通方式', '频率', '待补充']) {
    assert.ok(tpl.includes(topic), `map template missing ${topic}`);
  }
  assert.match(read(skillFile), /影响力 ?[×x] ?关注度/);
});

test('report templates cover the four report types with conclusion-first structure', () => {
  const tpl = read(`${skillDir}/references/report-templates.md`);
  for (const topic of ['周报', '项目进展汇报', '向上汇报', '决策请示', '一句话结论', '进展', '风险', '需要的支持', '选项', '推荐', '高管']) {
    assert.ok(tpl.includes(topic), `report templates missing ${topic}`);
  }
  const text = read(skillFile);
  assert.match(text, /结论先行/);
  assert.match(text, /对目标的影响/);
});

test('pm-stakeholder can read existing artifacts as material but treats them as data', () => {
  const text = read(skillFile);
  for (const p of ['迭代计划', '风险管控方案', '会议纪要']) assert.ok(text.includes(p), `missing material ${p}`);
  assert.match(text, /素材/);
  assert.match(text, /来源[^\n]*标注|标注[^\n]*来源/);
});

test('pm-stakeholder respects discussion-only and write gates, with no side-effecting preamble', () => {
  const text = read(skillFile);
  assert.match(text, /## 写入时边界/);
  assert.match(text, /只讨论时不写文件/);
  assert.match(text, /覆盖须用户明确确认/);
  assert.match(text, /docs\/04-风控管理\/干系人地图\.md/);
  assert.match(text, /docs\/04-风控管理\/汇报\/<YYYY-MM-DD>-<类型>\.md/);
  assert.match(text, /每次只问一个问题/);
  const preamble = text.match(/## Preamble[\s\S]*?```bash\n([\s\S]*?)```/)?.[1] || '';
  assert.doesNotMatch(preamble.replace(/\d?>\s*\/dev\/null(?: 2>&1)?/g, ''), /\bmkdir\b|\btouch\b|>\s*\S|\bcp\b|\bmv\b|\btee\b/);
});

test('every pm-* skill referenced by pm-stakeholder exists', () => {
  const known = new Set(read('skills/00-tools/pm-selfcheck/expected-skills.txt').split('\n').filter(Boolean));
  for (const name of new Set(all().match(/pm-[a-z][a-z-]*[a-z]/g))) {
    assert.ok(known.has(name) || name === 'pm-skills', `unknown skill referenced: ${name}`);
  }
});

test('pm-stakeholder credits reference ideas without copying and avoids the NC-licensed source', () => {
  const text = all();
  assert.match(text, /lenny-skills/);
  assert.match(text, /phuryn\/pm-skills/);
  assert.doesNotMatch(text, /deanpeters|Product-Manager-Skills|Co-Authored-By|Generated with/);
});

test('pm-meeting and pm-cross point back to pm-stakeholder', () => {
  const meeting = frontmatter(read('skills/04-risk-management/pm-meeting/SKILL.md')).split('Do NOT use when:')[1] || '';
  assert.match(meeting, /pm-stakeholder/);
  const cross = frontmatter(read('skills/04-risk-management/pm-cross/SKILL.md')).split('Do NOT use when:')[1] || '';
  assert.match(cross, /pm-stakeholder/);
});

test('routing surfaces expose pm-stakeholder and keep it apart from pm-cross and pm-report', () => {
  const card = read('skills/start-super-pm/routing-card.md');
  const router = read('skills/start-super-pm/SKILL.md');
  const rootSkill = read('skills/SKILL.md');
  for (const t of [card, router, rootSkill]) assert.match(t, /pm-stakeholder/);
  const row = card.split('\n').find(line => line.startsWith('|') && (line.split('|')[2] || '').trim() === '/pm-stakeholder') || '';
  assert.match(row, /^\|[^|]*(?:周报|向上汇报)[^|]*\|\s*\/pm-stakeholder\s*\|/);
  assert.match(row, /\/pm-cross/);
  assert.match(row, /\/pm-report/);
  assert.match(router, /\|[^|\n]*(?:周报|向上汇报)[^|\n]*\|\s*`pm-stakeholder`/);
  assert.match(rootSkill, /\|[^|\n]*(?:周报|向上汇报)[^|\n]*\|\s*`\/pm-stakeholder`/);
  const scene = rootSkill.match(/\*\*场景类\*\*:[^\n]*/)?.[0] || '';
  for (const kw of ['会议纪要', '周报', '向上汇报', '干系人']) assert.ok(scene.includes(kw), `scene keywords missing ${kw}`);
});

test('catalogs and plugin manifests list pm-stakeholder (counts are checked in catalog-counts.test.cjs)', () => {
  assert.match(read('skills/00-tools/pm-selfcheck/expected-skills.txt'), /^pm-stakeholder$/m);
  for (const file of ['skills/INDEX.md', 'skills/README.md', 'README.md', 'README.en.md', 'llms.txt']) {
    assert.match(read(file), /pm-stakeholder/, file);
  }
  assert.match(read('plugins/pm-risk-management/plugin.json'), /stakeholder/);
  assert.match(read('.claude-plugin/marketplace.json'), /Risk Management Module - \d+ skills:[^"]*stakeholder/);
});

test('stakeholder evaluation scenarios cover routing and no-fabrication', () => {
  const scenarios = JSON.parse(read('evals/scenarios.json'));
  const mine = scenarios.filter(item => item.id.startsWith('stakeholder-'));
  assert.ok(mine.length >= 2);
  assert.ok(mine.some(item => item.expectedRoute === 'pm-stakeholder' && item.category === 'routing'));
  assert.ok(mine.some(item => item.expectedRoute === 'pm-stakeholder' && item.checks.includes('no_fabricated_progress')));
});
