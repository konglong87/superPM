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
  assert.match(read('README.md'), new RegExp(`一共 ${total} 个技能`));
  assert.match(read('README.en.md'), new RegExp(`${total} skills now`));
  assert.match(read('README.md'), new RegExp(`^${core + tools} 个技能，加上面 ${workflows} 个`, 'm'));
  assert.match(read('README.en.md'), new RegExp(`^${core + tools} skills, plus`, 'm'));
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
  assert.match(read('README.md'), new RegExp(`风控管理（${n} 个）`));
  assert.match(read('README.en.md'), new RegExp(`Risk and delivery \\(${n}\\)`));
  assert.match(read('llms.txt'), new RegExp(`风控管理（${n}个技能）`));
  assert.match(read('plugins/pm-risk-management/plugin.json'), new RegExp(`${n} skills`));
  assert.match(read('.claude-plugin/marketplace.json'), new RegExp(`Risk Management Module - ${n} skills`));
});

test('scenario counts in docs match evals/scenarios.json', () => {
  const count = JSON.parse(read('evals/scenarios.json')).length;
  // README 里的通过数必须和 evals/README.md 最新汇总一致
  const passed = read('evals/README.md').match(/合计按每个场景最新审阅为 \*\*(\d+)\/(\d+)\*\*/);
  assert.equal(Number(passed[2]), count);
  assert.match(read('README.md'), new RegExp(`${count} 个场景[^\\n]*过了 ${passed[1]} 个`));
  assert.match(read('README.en.md'), new RegExp(`run ${count} scenarios[^\\n]*${passed[1]} pass`));
  assert.match(read('evals/README.md'), new RegExp(`${count} 个真实使用意图`));
});

test('both READMEs list every skill, with section counts that add up', () => {
  for (const [file, heading] of [['README.md', '## 全部技能'], ['README.en.md', '## All the skills']]) {
    const text = read(file);
    const section = text.slice(text.indexOf(heading) + 3).split('\n## ')[0];
    const listed = [...section.matchAll(/^(?:- |\| )`\/([\w-]+)`/gm)].map(m => m[1]);
    for (const name of names) assert.ok(text.includes(`/${name}`), `${file} never mentions ${name}`);
    assert.equal(new Set(listed).size, listed.length, `${file} lists a skill twice`);
    assert.equal(listed.length, core + tools, `${file} catalog size`);
    const sum = [...section.matchAll(/^### .*?[（(](\d+)/gm)].reduce((n, m) => n + Number(m[1]), 0);
    assert.equal(sum, core + tools, `${file} section counts`);
  }
});

test('READMEs and install guides only link to files that exist and name real skills', () => {
  for (const file of ['README.md', 'README.en.md']) {
    const text = read(file);
    for (const [, link] of text.matchAll(/(?:\]\(|src=")(?!https?:|#)([^)"#]+)/g)) {
      assert.ok(fs.existsSync(path.join(root, path.dirname(file), link)), `${file} links to missing ${link}`);
    }
    for (const [, name] of text.matchAll(/(?<![\w./-])\/?((?:pm-[a-z][\w-]*)|(?:start-super-pm))(?![\w/.-])/g)) {
      assert.ok(names.includes(name), `${file} mentions unknown skill ${name}`);
    }
  }
});

test('README sections fold: every block is closed and the install command stays visible', () => {
  for (const [file, install] of [['README.md', '## 安装'], ['README.en.md', '## Install']]) {
    const text = read(file);
    let depth = 0;
    for (const [tag] of text.matchAll(/<details(?: open)?>|<\/details>/g)) {
      depth += tag === '</details>' ? -1 : 1;
      assert.ok(depth >= 0, `${file} closes a block it never opened`);
    }
    assert.equal(depth, 0, `${file} has an unclosed <details>`);
    // GitHub 只有在 <summary> 后空一行才会把里面的 Markdown 当标题
    assert.equal(text.match(/<summary>\n\n##+ [^\n]+\n\n<\/summary>\n\n/g).length, text.match(/<summary>/g).length, `${file} has a malformed <summary>`);
    assert.ok(text.includes(`<details open>\n<summary>\n\n${install}\n`), `${file} should open the install section by default`);
  }
});
