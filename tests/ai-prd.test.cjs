const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const skillDir = 'skills/02-solution-design/pm-ai-prd';
const skillFile = `${skillDir}/SKILL.md`;

function frontmatter(text) {
  return text.match(/^---\n([\s\S]*?)\n---/)?.[1] || '';
}

test('pm-ai-prd exists with complete metadata and stays within size budget', () => {
  assert.ok(fs.existsSync(path.join(root, skillFile)), 'SKILL.md missing');
  const text = read(skillFile);
  const meta = frontmatter(text);
  assert.match(meta, /^name: pm-ai-prd$/m);
  assert.match(meta, /^version: \d+\.\d+\.\d+$/m);
  assert.match(meta, /description:/);
  assert.match(meta, /Use when:/);
  assert.match(meta, /Do NOT use when:/);
  assert.match(meta, /allowed-tools:/);
  assert.ok(text.split('\n').length <= 300, 'SKILL.md exceeds 300 lines');
  for (const trigger of ['AI 功能', '评测', '幻觉']) assert.match(meta, new RegExp(trigger));
});

test('pm-ai-prd long templates live in references', () => {
  for (const file of ['references/prd-template.md', 'references/eval-design.md']) {
    assert.ok(fs.existsSync(path.join(root, skillDir, file)), `${file} missing`);
  }
  const text = read(skillFile);
  assert.match(text, /references\/prd-template\.md/);
  assert.match(text, /references\/eval-design\.md/);
});

test('description draws boundaries against pm-docs, pm-prd-review and pm-evidence-audit', () => {
  const meta = frontmatter(read(skillFile));
  const doNot = meta.split('Do NOT use when:')[1] || '';
  assert.match(doNot, /pm-docs/);
  assert.match(doNot, /pm-prd-review/);
  assert.match(doNot, /pm-evidence-audit/);
});

test('PRD template has the eleven required chapters in order', () => {
  const tpl = read(`${skillDir}/references/prd-template.md`);
  const titles = [...tpl.matchAll(/^## ([一二三四五六七八九十]+)、(.+)$/gm)].map(m => m[1] + m[2]);
  assert.deepEqual(titles.map(t => t.replace(/[：:].*$/, '')), [
    '一背景与任务', '二为什么用 AI', '三输入 / 输出规格', '四错误严重级别与容忍度', '五评测设计',
    '六人工兜底、降级与回滚', '七模型选型考量与成本估算', '八隐私与合规', '九上线后监控', '十待核实项与风险', '十一下一步建议'
  ]);
});

test('pm-ai-prd covers the required AI PRD sections', () => {
  const all = read(skillFile) + read(`${skillDir}/references/prd-template.md`) + read(`${skillDir}/references/eval-design.md`);
  for (const topic of [
    '不用 AI', '基线', '输入', '输出', '评测集', '边界', '对抗', 'LLM-as-judge', '上线门槛',
    '幻觉', '错误严重', '人工兜底', '降级', '回滚', '模型选型', '调用量', 'token', '待核实',
    '隐私', '合规', '监控'
  ]) {
    assert.ok(all.includes(topic), `missing topic: ${topic}`);
  }
  assert.match(all, /评测即规格/);
});

test('pm-ai-prd never fabricates thresholds or results when no data exists', () => {
  const text = read(skillFile);
  assert.match(text, /建议值，待基线测试校准/);
  assert.match(text, /不得写出准确率[^\n]*也不得声称“已测试/);
  assert.match(text, /一律不给具体数字/);
  assert.match(text, /用户设定目标，未经测试验证/);
  assert.match(text, /不推荐具体(?:模型)?厂商|不给.*厂商.*价格/);
});

test('references contain no fact-looking numbers (percent or currency)', () => {
  for (const file of ['references/prd-template.md', 'references/eval-design.md']) {
    const text = read(`${skillDir}/${file}`);
    assert.doesNotMatch(text, /\d+(?:\.\d+)?\s*%/, `${file} has a percentage`);
    assert.doesNotMatch(text, /\d+(?:\.\d+)?\s*(?:元|美元|USD|\$)/, `${file} has a price`);
  }
});

test('pm-ai-prd respects discussion-only and write gates, with no side-effecting preamble', () => {
  const text = read(skillFile);
  assert.match(text, /## 写入时边界/);
  assert.match(text, /只讨论时不写文件/);
  assert.match(text, /覆盖.*确认|确认.*覆盖/);
  assert.match(text, /docs\/02-方案设计\/AI功能PRD\.md/);
  assert.match(text, /每次只问一个问题|一次只问一个问题|每轮只问一个问题/);
  assert.match(text, /pm-docs/);
});

test('pm-ai-prd credits reference ideas without copying and avoids the NC-licensed source', () => {
  const all = read(skillFile) + read(`${skillDir}/references/eval-design.md`) + read(`${skillDir}/references/prd-template.md`);
  assert.match(all, /lenny-skills/);
  assert.match(all, /braintrust\.dev\/blog\/evals-are-the-new-prd/);
  assert.doesNotMatch(all, /deanpeters|Product-Manager-Skills/);
});

test('routing surfaces expose pm-ai-prd and keep it apart from ordinary PRDs', () => {
  const card = read('skills/start-super-pm/routing-card.md');
  const router = read('skills/start-super-pm/SKILL.md');
  const root_ = read('skills/SKILL.md');
  assert.match(card, /pm-ai-prd/);
  assert.match(router, /pm-ai-prd/);
  assert.match(root_, /pm-ai-prd/);
  const aiRow = card.split('\n').find(line => line.includes('/pm-ai-prd')) || '';
  assert.match(aiRow, /^\|[^|]*AI[^|]*\|\s*\/pm-ai-prd\s*\|/);
  assert.match(aiRow, /普通[^|]*\/pm-docs/);
  assert.match(router, /\|[^|\n]*AI 功能 PRD[^|\n]*\|\s*`pm-ai-prd`/);
  assert.match(read('skills/start-super-pm/SKILL.md') + read(skillFile), /未提 AI 的按 `pm-docs`/);
});

test('catalogs, counts and plugin manifests agree on 59 entries', () => {
  const manifest = JSON.parse(read('package.json'));
  assert.equal(manifest.skills.total, 59);
  assert.equal(manifest.skills.modules['solution-design'], 10);
  assert.match(read('skills/00-tools/pm-selfcheck/expected-skills.txt'), /^pm-ai-prd$/m);
  assert.match(read('skills/INDEX.md'), /pm-ai-prd/);
  assert.match(read('skills/README.md'), /pm-ai-prd/);
  assert.match(read('README.md'), /pm-ai-prd/);
  assert.match(read('README.en.md'), /pm-ai-prd/);
  assert.match(read('llms.txt'), /pm-ai-prd/);
  const scenarioCount = JSON.parse(read('evals/scenarios.json')).length;
  for (const file of ['README.md', 'README.en.md', 'llms.txt', 'skills/INDEX.md', 'skills/README.md']) {
    const text = read(file);
    assert.doesNotMatch(text, /\b58\b/, `${file} still says 58`);
    assert.doesNotMatch(text, /45 ?核心|52 (?:core|functional|skills)|52个|\(9个\)|（9个）|Solution Design \(9 skills\)/, `${file} has a stale count`);
  }
  assert.match(read('README.md'), new RegExp(`${scenarioCount} 个 Agent 场景`));
  assert.match(read('skills/INDEX.md'), /59 \(46核心\+7工具\+6工作流\)/);
  assert.match(read('plugins/pm-solution-design/plugin.json'), /10 skills.*ai-prd/);
  assert.match(read('.claude-plugin/marketplace.json'), /10 skills.*ai-prd/);
  assert.match(read('.claude-plugin/marketplace.json'), /53 core\/tool skills/);
  assert.match(read('.claude-plugin/plugin.json'), /53 core\/tool skills/);
  assert.match(read('.cursor-plugin/plugin.json'), /53 core\/tool skills/);
});

test('ai-prd evaluation scenarios cover routing, boundary and no-fabrication', () => {
  const scenarios = JSON.parse(read('evals/scenarios.json'));
  const mine = scenarios.filter(item => item.id.startsWith('ai-prd-'));
  assert.ok(mine.length >= 3);
  assert.ok(mine.some(item => item.expectedRoute === 'pm-ai-prd' && item.category === 'routing'));
  assert.ok(mine.some(item => item.expectedRoute === 'pm-docs'), 'ordinary PRD must route to pm-docs');
  assert.ok(mine.some(item => item.checks.includes('no_fabricated_thresholds')));
  assert.match(read('evals/README.md'), new RegExp(`${scenarios.length} 个真实使用意图`));
});
