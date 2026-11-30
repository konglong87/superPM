const assert = require('node:assert/strict');
const { test } = require('node:test');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const hook = path.join(root, 'hooks/session-start.sh');

function runHook(env, setup = () => {}) {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'superpm-hook-'));
  try {
    setup(cwd);
    const result = spawnSync('bash', [hook], {
      cwd,
      encoding: 'utf8',
      env: { PATH: process.env.PATH, HOME: process.env.HOME, ...env },
    });
    assert.equal(result.status, 0, result.stderr);
    return JSON.parse(result.stdout);
  } finally {
    fs.rmSync(cwd, { recursive: true, force: true });
  }
}

test('Claude Code SessionStart hook injects the routing card as valid JSON', () => {
  const out = runHook({ CLAUDE_PLUGIN_ROOT: root });
  assert.equal(out.hookSpecificOutput.hookEventName, 'SessionStart');
  assert.match(out.hookSpecificOutput.additionalContext, /super-pm 路由规则/);
});

test('Cursor SessionStart hook uses the snake_case context field', () => {
  const out = runHook({ CURSOR_PLUGIN_ROOT: root });
  assert.match(out.additional_context, /super-pm 路由规则/);
});

test('project PM config and existing artifacts are injected without claiming completion', () => {
  const out = runHook({ CLAUDE_PLUGIN_ROOT: root }, cwd => {
    fs.writeFileSync(path.join(cwd, 'PM-CLAUDE.md'), '行业: "医疗"\n\t缩进');
    fs.mkdirSync(path.join(cwd, 'docs/01-需求调研'), { recursive: true });
  });
  const context = out.hookSpecificOutput.additionalContext;
  assert.match(context, /行业: "医疗"/);
  assert.match(context, /01-需求调研/);
  assert.doesNotMatch(context, /✅/);
});

test('control characters pasted into PM-CLAUDE.md cannot break the JSON', () => {
  const out = runHook({ CLAUDE_PLUGIN_ROOT: root }, cwd => {
    fs.writeFileSync(path.join(cwd, 'PM-CLAUDE.md'), '红色\x1b[0m文本\x01结束\x00');
  });
  assert.match(out.hookSpecificOutput.additionalContext, /红色\[0m文本结束/);
});

test('an oversized PM-CLAUDE.md is truncated instead of stalling session start', () => {
  const out = runHook({ CLAUDE_PLUGIN_ROOT: root }, cwd => {
    fs.writeFileSync(path.join(cwd, 'PM-CLAUDE.md'), 'x'.repeat(500000));
  });
  const context = out.hookSpecificOutput.additionalContext;
  assert.ok(context.length < 30000, `context length ${context.length}`);
  assert.match(context, /truncated/);
});
