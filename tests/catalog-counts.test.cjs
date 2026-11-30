const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');

// 计数从 expected-skills.txt 推算，新增技能时无需再改硬编码数字
const names = read('skills/00-tools/pm-selfcheck/expected-skills.txt').split('\n').filter(Boolean);
const total = names.length;
// 工具与工作流数量固定；若新增工具/工作流，需同步修改这里与 package.json
const workflows = 6;
const tools = 7;
const core = total - tools - workflows;
const moduleDirs = {
  'demand-insight': '01-demand-insight',
  'solution-design': '02-solution-design',
  'growth-iteration': '03-growth-iteration',
  'risk-management': '04-risk-management',
  'product-strategy': '05-product-strategy',
  career: '06-career',
  experts: '07-experts'
};

test('package.json module counts match the skill directories and the total', () => {
  const manifest = JSON.parse(read('package.json'));
  assert.equal(manifest.skills.total, total);
  for (const [key, dir] of Object.entries(moduleDirs)) {
    const count = fs.readdirSync(path.join(root, 'skills', dir), { withFileTypes: true })
      .filter(e => e.isDirectory() && fs.existsSync(path.join(root, 'skills', dir, e.name, 'SKILL.md'))).length;
    assert.equal(manifest.skills.modules[key], count, `module ${key}`);
  }
  assert.equal(Object.values(manifest.skills.modules).reduce((a, b) => a + b, 0), total);
});

test('catalogs, READMEs and plugin manifests agree on the derived counts', () => {
  assert.match(read('skills/INDEX.md'), new RegExp(`${total} \\(${core}核心\\+${tools}工具\\+${workflows}工作流\\)`));
  assert.match(read('skills/README.md'), new RegExp(`${total}个可发现入口（${core}核心`));
  assert.match(read('README.md'), new RegExp(`${total}个可发现入口[^\\n]*${core} 核心 \\+ ${tools} 工具 \\+ ${workflows} 工作流`));
  assert.match(read('README.md'), new RegExp(`核心技能与工具（${core + tools}个`));
  assert.match(read('README.en.md'), new RegExp(`skills-${total}-informational`));
  assert.match(read('README.en.md'), new RegExp(`${total} discoverable entries\\*\\* \\(${total - workflows} skills`));
  assert.match(read('README.en.md'), new RegExp(`${total - workflows} functional/tool skills`));
  assert.match(read('llms.txt'), new RegExp(`${total} 个可发现入口（${core} 核心`));
  for (const file of ['.claude-plugin/marketplace.json', '.claude-plugin/plugin.json', '.cursor-plugin/plugin.json']) {
    assert.match(read(file), new RegExp(`${core + tools} core/tool skills`), file);
  }
});

test('no document quotes a different total or core count', () => {
  for (const file of ['README.md', 'README.en.md', 'llms.txt', 'skills/INDEX.md', 'skills/README.md']) {
    const text = read(file);
    for (const m of text.matchAll(/(\d+) ?个可发现入口|(\d+) discoverable entries|共 (\d+) 个入口|全部 (\d+) 个入口|选 (\d+) 个入口|^(\d+) 个入口/gm)) {
      const n = Number(m.slice(1).find(Boolean));
      assert.equal(n, total, `${file}: "${m[0]}" should be ${total}`);
    }
    for (const m of text.matchAll(/(\d+) ?核心/g)) assert.equal(Number(m[1]), core, `${file}: "${m[0]}" should be ${core}`);
    for (const m of text.matchAll(/(\d+) (?:core\/tool|functional\/tool) skills/g)) assert.equal(Number(m[1]), core + tools, `${file}: "${m[0]}" should be ${core + tools}`);
  }
});

test('risk-management module counts agree across catalogs and plugin descriptions', () => {
  const dirs = fs.readdirSync(path.join(root, 'skills/04-risk-management'), { withFileTypes: true }).filter(e => e.isDirectory());
  const n = dirs.length;
  assert.match(read('skills/INDEX.md'), new RegExp(`04 风控管理模块（${n}个）`));
  assert.match(read('skills/README.md'), new RegExp(`风控管理模块（${n}个）`));
  assert.match(read('README.md'), new RegExp(`风控管理模块 \\(${n}个\\)`));
  assert.match(read('README.en.md'), new RegExp(`Risk Management \\(${n} skills\\)`));
  assert.match(read('llms.txt'), new RegExp(`风控管理（${n}个技能）`));
  assert.match(read('plugins/pm-risk-management/plugin.json'), new RegExp(`${n} skills`));
  assert.match(read('.claude-plugin/marketplace.json'), new RegExp(`Risk Management Module - ${n} skills`));
});

test('scenario counts in docs match evals/scenarios.json', () => {
  const count = JSON.parse(read('evals/scenarios.json')).length;
  assert.match(read('README.md'), new RegExp(`${count} 个 Agent 场景`));
  assert.match(read('evals/README.md'), new RegExp(`${count} 个真实使用意图`));
});
