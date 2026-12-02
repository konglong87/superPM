const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');

// Claude Code scans a plugin skills path one level deep (path/<name>/SKILL.md),
// and treats a path that itself holds SKILL.md as a single skill.
function exposedSkillDirs(skillsField) {
  const exposed = new Set();
  for (const rel of [].concat(skillsField)) {
    const dir = path.join(root, rel);
    if (fs.existsSync(path.join(dir, 'SKILL.md'))) { exposed.add(path.resolve(dir)); continue; }
    for (const name of fs.readdirSync(dir)) {
      const child = path.join(dir, name);
      if (fs.existsSync(path.join(child, 'SKILL.md'))) exposed.add(path.resolve(child));
    }
  }
  return exposed;
}

function allSkillDirs() {
  return fs.readdirSync(path.join(root, 'skills'), { recursive: true })
    .filter(name => path.basename(String(name)) === 'SKILL.md')
    .map(name => path.resolve(root, 'skills', path.dirname(String(name))));
}

test('main Claude plugin exposes every skill despite one-level discovery', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, '.claude-plugin/plugin.json'), 'utf8'));
  const exposed = exposedSkillDirs(manifest.skills);
  const missing = allSkillDirs().filter(dir => !exposed.has(dir)).map(dir => path.relative(root, dir));
  assert.deepEqual(missing, [], `main plugin would hide: ${missing.join(', ')}`);
});

test('plugin hook commands quote the plugin root placeholder', () => {
  for (const file of ['.claude-plugin/plugin.json', 'hooks/hooks.json']) {
    const text = fs.readFileSync(path.join(root, file), 'utf8');
    assert.doesNotMatch(text, /"command": "\$\{CLAUDE_PLUGIN_ROOT\}/, `${file} leaves \${CLAUDE_PLUGIN_ROOT} unquoted`);
  }
});

test('link-skills.sh exposes every skill as a top-level link and never overwrites', () => {
  const { execFileSync } = require('node:child_process');
  const os = require('node:os');
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'superpm-links-'));
  try {
    const target = path.join(tmp, 'skills');
    fs.mkdirSync(path.join(target, 'pm-demand'), { recursive: true });
    execFileSync('bash', [path.join(root, 'scripts/link-skills.sh'), target], { stdio: 'pipe' });
    execFileSync('bash', [path.join(root, 'scripts/link-skills.sh'), target], { stdio: 'pipe' });
    const entries = fs.readdirSync(target);
    assert.equal(entries.length, allSkillDirs().length);
    assert.ok(!fs.lstatSync(path.join(target, 'pm-demand')).isSymbolicLink(), 'existing directory must not be replaced');
    for (const name of entries.filter(n => n !== 'pm-demand')) {
      assert.ok(fs.existsSync(path.join(target, name, 'SKILL.md')), `${name} link has no SKILL.md`);
    }
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('install docs use the real repo address and never link the whole skills folder as one skill', () => {
  for (const file of ['README.md', 'README.en.md', 'skills/README.md', '.codex/INSTALL.md', '.cursor/INSTALL.md', '.opencode/INSTALL.md']) {
    const text = fs.readFileSync(path.join(root, file), 'utf8');
    assert.doesNotMatch(text, /konglong87\/super-pm(?![\w-])/, `${file} points at a non-existent repo`);
    assert.doesNotMatch(text, /ln -s \S+\/skills \S+\/super-pm/, `${file} still links the whole skills folder`);
    assert.doesNotMatch(text, /git clone \S+ ~\/\.claude\/skills\/super-pm/, `${file} clones into a one-level skills dir`);
  }
});
