const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const contract = JSON.parse(read('skills/_shared/workflow-contract.json'));
const coreSkills = Object.keys(contract.lifecycle.contracts);
const skillPaths = {
  'pm-brainstorm': 'skills/01-demand-insight/pm-brainstorm/SKILL.md',
  'pm-demand': 'skills/01-demand-insight/pm-demand/SKILL.md',
  'pm-assumption': 'skills/01-demand-insight/pm-assumption/SKILL.md',
  'pm-mvp': 'skills/01-demand-insight/pm-mvp/SKILL.md',
  'pm-docs': 'skills/02-solution-design/pm-docs/SKILL.md',
  'pm-prd-review': 'skills/02-solution-design/pm-prd-review/SKILL.md',
  'pm-user-story': 'skills/02-solution-design/pm-user-story/SKILL.md',
  'pm-acceptance': 'skills/02-solution-design/pm-acceptance/SKILL.md',
  'pm-risk': 'skills/04-risk-management/pm-risk/SKILL.md',
  'pm-release': 'skills/04-risk-management/pm-release/SKILL.md',
  'pm-compliance': 'skills/04-risk-management/pm-compliance/SKILL.md',
  'pm-sunset': 'skills/04-risk-management/pm-sunset/SKILL.md',
  'pm-gtm': 'skills/03-growth-iteration/pm-gtm/SKILL.md'
};

const existingSkills = new Set(
  fs.readdirSync(path.join(root, 'skills'), { recursive: true })
    .filter(file => path.basename(file) === 'SKILL.md')
    .map(file => path.basename(path.dirname(file)))
);

const handoffFields = [
  'current_stage',
  'handled_scope',
  'confirmed_inputs',
  'outputs_and_status',
  'open_gaps',
  'next_action'
];

test('lifecycle contract has one source of truth and complete core contracts', () => {
  assert.match(contract.lifecycle.sourceOfTruth, /source of truth/);
  assert.deepEqual(contract.lifecycle.handoffFields, handoffFields);
  for (const skill of coreSkills) {
    assert.ok(skillPaths[skill], `missing test path for ${skill}`);
    const definition = contract.lifecycle.contracts[skill];
    assert.ok(contract.lifecycle.stages.includes(definition.stage), `${skill} has unknown stage ${definition.stage}`);
    assert.ok(definition.requires.length > 0, `${skill} has no required inputs`);
    assert.ok(definition.produces.length > 0, `${skill} has no outputs`);
    assert.ok(Object.keys(definition.next).length > 0, `${skill} has no next action`);
    for (const target of Object.values(definition.next)) {
      assert.ok(existingSkills.has(target), `${skill} routes to missing skill ${target}`);
    }
  }
});

test('core skills expose the required handoff fields', () => {
  for (const skill of coreSkills) {
    const text = read(skillPaths[skill]);
    assert.match(text, /## 生命周期交接契约/, skill);
    for (const field of handoffFields) assert.match(text, new RegExp(`\\b${field}\\b`), `${skill}: ${field}`);
  }
});

test('router documents derived lifecycle routing and keeps explicit scope first', () => {
  const router = read('skills/start-super-pm/SKILL.md');
  const card = read('skills/start-super-pm/routing-card.md');
  const rootSkill = read('skills/SKILL.md');
  for (const text of [router, card, rootSkill]) {
    assert.match(text, /workflow-contract\.json/);
    assert.match(text, /文件存在.*(?:完成|证据)/);
    assert.match(text, /明确.*(?:优先|skill)/);
  }
  assert.match(router, /最多两个可选动作/);
  assert.match(card, /最多两个可选动作/);
  assert.match(router, /不新增数据库或独立状态文件/);
  assert.match(router, /阻塞项/);
});

test('lifecycle stages distinguish acceptance, technical release and market launch', () => {
  const stages = contract.lifecycle.stages;
  assert.ok(stages.indexOf('ACCEPTANCE') < stages.indexOf('RELEASE_READINESS'));
  assert.ok(stages.indexOf('RELEASE_READINESS') < stages.indexOf('GTM_PREPARATION'));
  assert.match(read('skills/_shared/workflow-contract.md'), /technical release.*market launch|技术发布.*市场上市|技术发版.*市场上市/i);
  assert.match(read('skills/_shared/workflow-contract.md'), /blocker|阻塞/);
});
