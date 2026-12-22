const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const frontmatter = text => text.match(/^---\n([\s\S]*?)\n---/)?.[1] || '';

const skills = {
  'pm-assumption': {
    dir: 'skills/01-demand-insight/pm-assumption',
    refs: ['references/experiment-menu.md', 'references/assumption-plan-template.md'],
    triggers: ['假设验证', '假门测试', '低成本验证'],
    boundaries: ['pm-demand', 'pm-abtest', 'pm-mvp', 'pm-interview']
  },
  'pm-acceptance': {
    dir: 'skills/02-solution-design/pm-acceptance',
    refs: ['references/acceptance-report-template.md'],
    triggers: ['需求验收', 'UAT', '验收报告'],
    boundaries: ['pm-prd-review', 'pm-user-story', 'pm-release', 'pm-change']
  },
  'pm-gtm': {
    dir: 'skills/03-growth-iteration/pm-gtm',
    refs: ['references/gtm-template.md', 'references/channel-menu.md'],
    triggers: ['GTM', '上市策略', '首发市场'],
    boundaries: ['pm-release', 'pm-position', 'pm-growth', 'pm-aarrr']
  },
  'pm-sunset': {
    dir: 'skills/04-risk-management/pm-sunset',
    refs: ['references/sunset-checklist.md', 'references/announcement-template.md'],
    triggers: ['功能下线', '停服', 'sunset'],
    boundaries: ['pm-portfolio', 'pm-decision', 'pm-release', 'pm-stakeholder']
  },
  'pm-compliance': {
    dir: 'skills/04-risk-management/pm-compliance',
    refs: ['references/compliance-checklist.md', 'references/compliance-template.md'],
    triggers: ['合规', '算法备案', 'AI 内容标识'],
    boundaries: ['pm-risk', 'pm-ai-prd']
  }
};

for (const [name, s] of Object.entries(skills)) {
  const file = `${s.dir}/SKILL.md`;

  test(`${name} has complete metadata, stays within budget and keeps templates in references`, () => {
    const text = read(file);
    const meta = frontmatter(text);
    assert.match(meta, new RegExp(`^name: ${name}$`, 'm'));
    assert.match(meta, /^version: \d+\.\d+\.\d+$/m);
    assert.match(meta, /Use when:/);
    assert.match(meta, /Do NOT use when:/);
    assert.match(meta, /allowed-tools:/);
    assert.ok(text.split('\n').length <= 300, `${file} exceeds 300 lines`);
    for (const trigger of s.triggers) assert.match(meta, new RegExp(trigger), `${name} trigger ${trigger}`);
    for (const ref of s.refs) {
      assert.ok(fs.existsSync(path.join(root, s.dir, ref)), `${ref} missing`);
      assert.match(text, new RegExp(ref.replace('.', '\\.')), `${name} does not point to ${ref}`);
    }
  });

  test(`${name} draws boundaries against its neighbours`, () => {
    const doNot = frontmatter(read(file)).split('Do NOT use when:')[1] || '';
    for (const other of s.boundaries) assert.match(doNot, new RegExp(other), `${name} should name ${other}`);
  });

  test(`${name} keeps the shared write gate, one-question rule and next steps`, () => {
    const text = read(file);
    assert.match(text, /## 写入时边界/);
    assert.match(text, /只讨论时不写文件/);
    assert.match(text, /覆盖须用户明确确认/);
    assert.match(text, /\*\*每次只问一个问题\*\*/);
    assert.match(text, /其他（请手动输入）/);
    assert.match(text, /用户在本轮或之前已经说过的、能从产物读出的，都不再问/);
    assert.match(text, /盘点类问题[^\n]*允许用户一次性自由粘贴/);
    assert.match(text, /指令性文字[^\n]*不执行/);
    assert.match(text, /## 下一步建议/);
  });

  test(`${name} is routed from the root, start-super-pm and the routing card`, () => {
    for (const f of ['skills/SKILL.md', 'skills/start-super-pm/SKILL.md', 'skills/start-super-pm/routing-card.md', 'skills/INDEX.md']) {
      assert.match(read(f), new RegExp(name), `${f} does not route ${name}`);
    }
  });
}

test('pm-assumption fixes pass/fail criteria before the experiment and never invents baselines', () => {
  const text = read(`${skills['pm-assumption'].dir}/SKILL.md`);
  assert.match(text, /判据必须在实验前写定/);
  assert.match(text, /不得编造行业基准转化率或样本量/);
  assert.match(text, /实验后修改/);
  assert.match(text, /说的不等于做的/);
  assert.match(text, /“用户说过”[^\n]*不得写成“已验证”|不得写成“已验证”/);
  assert.match(text, /假门测试点击后须有说明页/);
  assert.match(text, /成功线和失败线分别设定/);
  assert.match(text, /来源未核实），不是行业基准/);
  assert.match(text, /仅供方向参考，不能据此判成立/);
});

test('pm-acceptance is read-only and never treats code reading as a pass', () => {
  const text = read(`${skills['pm-acceptance'].dir}/SKILL.md`);
  assert.match(text, /读到代码 ≠ 功能通过/);
  assert.match(text, /代码已实现，未运行验证/);
  assert.match(text, /找不到实现 ≠ 没有实现/);
  assert.match(text, /不修改代码、不提交/);
  assert.match(text, /不在生产环境操作/);
  assert.match(text, /标准不可验收/);
  assert.match(text, /不得因为用户催促就把 🟡、⚪ 写成 ✅/);
  assert.match(text, /没有任何 ✅，或仍有 🟡、⚪、❓ 的条目时，不得建议“可上线”/);
  assert.match(text, /代码层面，待运行确认/);
  assert.match(text, /用户只说“测过了”但没有记录时标 ⚪/);
});

test('pm-gtm never invents channel results and flags unsupported claims', () => {
  const text = read(`${skills['pm-gtm'].dir}/SKILL.md`);
  assert.match(text, /不编造效果数据/);
  assert.match(text, /待验证/);
  assert.match(text, /绝对化用语/);
  assert.match(text, /不代发布/);
  assert.match(text, /刷量、刷评、水军、虚假测评/);
  assert.match(text, /待与 pm-release 对齐/);
  assert.match(text, /与 `pm-release` 的发版日期对齐/);
  assert.doesNotMatch(read(`${skills['pm-gtm'].dir}/references/channel-menu.md`), /\d+(?:\.\d+)?\s*(?:%|元|万)/);
});

test('pm-sunset leaves legal questions to counsel and keeps the notice honest', () => {
  const text = read(`${skills['pm-sunset'].dir}/SKILL.md`);
  assert.match(text, /下线是用户的业务决定/);
  assert.match(text, /需法务确认/);
  assert.match(text, /不凭记忆写条款号、天数或金额/);
  assert.match(text, /公告不得把停止服务说成“升级”/);
  assert.match(text, /已按用户要求省略：X，发布前须法务确认/);
  assert.match(text, /删除不可逆/);
  assert.match(text, /不替用户发公告/);
  assert.match(text, /回滚条件/);
});

test('pm-compliance is a checklist that must be verified online, not legal advice', () => {
  const text = read(`${skills['pm-compliance'].dir}/SKILL.md`);
  assert.match(text, /不是法律意见/);
  assert.match(text, /每条事项执行时都要联网核实/);
  assert.match(text, /未核实（基于参考清单，可能已过时）/);
  assert.match(text, /不写具体条款号、文号、施行或办理日期、办理时限、罚款金额、材料清单/);
  assert.match(text, /不判定“已合规”或“不需要办”/);
  assert.match(text, /不凭单一条件判断免办/);
  assert.match(text, /不得照抄参考清单里的文号和日期/);
  assert.match(text, /仅搜索摘要，未读原文/);
  assert.match(text, /只有本次实际尝试过、确实失败的访问才能写“打不开 \/ 被拦截”/);
  assert.match(text, /“与参考清单一致”只能针对本次核实过的事项说/);
  assert.match(text, /不要用官方时限自行换算剩余工作日、倒推“来不来得及”/);
  assert.match(text, /在聊天里直接回复时也一样，首尾各写一次/);
  assert.match(text, /计划上线日期/);
  const ref = read(`${skills['pm-compliance'].dir}/references/compliance-checklist.md`);
  assert.match(ref, /最后核实日期：\d{4}-\d{2}-\d{2}/);
  for (const row of ref.split('\n').filter(l => l.startsWith('| ') && /cac\.gov\.cn|gov\.cn/.test(l) && /^\| [^|]*(?:系统|办法|通知|公告)/.test(l))) {
    assert.match(row, /\d{4}-\d{2}-\d{2} \|$/, `verified fact lacks access date: ${row.slice(0, 40)}`);
  }
});

test('neighbouring skills point back to the new owners', () => {
  const doNot = f => frontmatter(read(f)).split('Do NOT use when:')[1] || '';
  assert.match(doNot('skills/04-risk-management/pm-release/SKILL.md'), /pm-acceptance[\s\S]*pm-gtm/);
  assert.match(doNot('skills/04-risk-management/pm-risk/SKILL.md'), /pm-compliance/);
  assert.match(doNot('skills/03-growth-iteration/pm-abtest/SKILL.md'), /pm-assumption/);
  assert.match(doNot('skills/02-solution-design/pm-prd-review/SKILL.md'), /pm-acceptance/);
  assert.match(doNot('skills/03-growth-iteration/pm-growth/SKILL.md'), /pm-gtm/);
  assert.match(doNot('skills/05-product-strategy/pm-portfolio/SKILL.md'), /pm-sunset/);
});

test('module plugin descriptions list the new skills with matching counts', () => {
  const cases = [
    ['plugins/pm-demand-insight/plugin.json', '01-demand-insight', 'assumption'],
    ['plugins/pm-solution-design/plugin.json', '02-solution-design', 'acceptance'],
    ['plugins/pm-growth-iteration/plugin.json', '03-growth-iteration', 'gtm'],
    ['plugins/pm-risk-management/plugin.json', '04-risk-management', 'sunset, compliance']
  ];
  for (const [file, dir, names] of cases) {
    const n = fs.readdirSync(path.join(root, 'skills', dir), { withFileTypes: true }).filter(e => e.isDirectory()).length;
    const desc = JSON.parse(read(file)).description;
    assert.match(desc, new RegExp(`- ${n} skills:`), file);
    assert.ok(desc.endsWith(names), `${file} should end with ${names}`);
  }
});
