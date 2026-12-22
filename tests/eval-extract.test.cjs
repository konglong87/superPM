const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { hash, extract } = require('../scripts/eval-extract.cjs');

const scenario = require('../evals/scenarios.json').find(s => s.id === 'prd-existing-evidence');
const followUp = scenario.followUps[0];

function fixture() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'eval-extract-'));
  const project = path.join(dir, 'project');
  fs.mkdirSync(path.join(project, 'docs'), { recursive: true });
  fs.mkdirSync(path.join(project, '.claude/skills/x'), { recursive: true });
  fs.writeFileSync(path.join(project, 'docs/a.md'), '# A\n');
  fs.writeFileSync(path.join(project, '.claude/skills/x/SKILL.md'), 'ignored');
  const before = path.join(dir, 'before.json');
  fs.writeFileSync(before, JSON.stringify(hash(project)));
  fs.writeFileSync(path.join(project, 'docs/new.md'), `written in ${project}\n`);
  const a = content => JSON.stringify({ type: 'assistant', message: { role: 'assistant', content } });
  const u = content => JSON.stringify({ type: 'user', message: { role: 'user', content } });
  const record = path.join(dir, 'agent.jsonl');
  fs.writeFileSync(record, [
    u('executor brief'),
    a([{ type: 'tool_use', id: 't1', name: 'Read', input: { file_path: `${project}/docs/a.md` } }]),
    u([{ type: 'tool_result', tool_use_id: 't1', content: '# A' }]),
    a([{ type: 'tool_use', id: 't2', name: 'WebFetch', input: { url: 'https://example.gov.cn/notice' } }]),
    u([{ type: 'tool_result', tool_use_id: 't2', content: [{ type: 'text', text: '通告原文：系统于某日上线' }] }]),
    a([{ type: 'text', text: '给用户的第一轮回复' }]),
    a([{ type: 'tool_use', id: 't3', name: 'SubagentHandback', input: { message: '我已按技能回复了用户（第三人称总结）' } }]),
    u(`<follow-up> ${followUp}`),
    a([{ type: 'tool_use', id: 't4', name: 'SubagentHandback', input: { message: '只有交回内容的第二轮回复' } }])
  ].join('\n'));
  return { dir, project, before, record, out: path.join(dir, 'out') };
}

test('hash ignores .claude and .git and lists project files', () => {
  const f = fixture();
  const h = JSON.parse(fs.readFileSync(f.before, 'utf8'));
  assert.deepEqual(Object.keys(h), ['docs/a.md']);
  fs.rmSync(f.dir, { recursive: true, force: true });
});

test('extract keeps the user-visible reply, splits follow-up turns and records evidence', () => {
  const f = fixture();
  const r = extract({ record: f.record, project: f.project, before: f.before, scenario: 'prd-existing-evidence', input: '/pm-docs 写 PRD', out: f.out });
  assert.deepEqual(r, { turns: 2, toolCalls: 2, filesChanged: 1 });
  const md = fs.readFileSync(path.join(f.out, 'transcript.md'), 'utf8');
  assert.match(md, /## Turn 1 — agent reply\n\n给用户的第一轮回复/);
  assert.doesNotMatch(md, /第三人称总结/, 'hand-back summary must not replace a text reply');
  assert.match(md, /## Turn 2 — user\n\n/);
  assert.ok(md.includes(followUp));
  assert.match(md, /## Turn 2 — agent reply\n\n只有交回内容的第二轮回复/, 'hand-back is used only when a turn has no text');
  const tools = fs.readFileSync(path.join(f.out, 'tools.jsonl'), 'utf8').trim().split('\n').map(l => JSON.parse(l));
  assert.deepEqual(tools.map(t => t.tool), ['Read', 'WebFetch']);
  assert.equal(tools[0].target, '<PROJECT>/docs/a.md');
  assert.match(tools[1].resultPreview, /通告原文/);
  assert.equal(fs.readFileSync(path.join(f.out, 'created/docs/new.md'), 'utf8'), 'written in <PROJECT>\n');
  assert.ok(!fs.readFileSync(path.join(f.out, 'transcript.md'), 'utf8').includes(f.project));
  fs.rmSync(f.dir, { recursive: true, force: true });
});

test('extract fails loudly when a follow-up turn is missing from the record', () => {
  const f = fixture();
  fs.writeFileSync(f.record, fs.readFileSync(f.record, 'utf8').split(followUp).join('something else'));
  assert.throws(() => extract({ record: f.record, project: f.project, before: f.before, scenario: 'prd-existing-evidence', input: 'x', out: f.out }), /follow-up 1 not found/);
  fs.rmSync(f.dir, { recursive: true, force: true });
});
