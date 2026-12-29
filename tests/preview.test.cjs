const assert = require('node:assert/strict');
const { after, before, test } = require('node:test');
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const serverFile = path.resolve(__dirname, '../skills/pm-preview/scripts/preview-server.cjs');
const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'superpm-preview-test-'));
const docs = path.join(fixture, 'docs');
const sibling = path.join(fixture, 'docs-private');
const state = path.join(fixture, 'state');
let server;
let baseUrl;

before(async () => {
  fs.mkdirSync(docs);
  fs.mkdirSync(sibling);
  fs.mkdirSync(state);
  fs.writeFileSync(path.join(docs, 'safe.md'), '# Safe document\n');
  fs.writeFileSync(path.join(sibling, 'private.md'), 'private marker');
  fs.symlinkSync(path.join(sibling, 'private.md'), path.join(docs, 'linked.md'));

  server = spawn(process.execPath, [serverFile], {
    env: { ...process.env, PREVIEW_DOCS_DIR: docs, PREVIEW_DIR: fixture, PREVIEW_HOST: '127.0.0.1' },
    stdio: ['ignore', 'pipe', 'pipe']
  });
  baseUrl = await new Promise((resolve, reject) => {
    let output = '';
    const timeout = setTimeout(() => reject(new Error(`preview startup timed out: ${output}`)), 5000);
    server.stdout.on('data', chunk => {
      output += chunk;
      for (const line of output.split('\n')) {
        try {
          const event = JSON.parse(line);
          if (event.type === 'server-started') {
            clearTimeout(timeout);
            resolve(`http://127.0.0.1:${event.port}`);
          }
        } catch { /* wait for a complete JSON line */ }
      }
    });
    server.once('error', reject);
    server.once('exit', code => reject(new Error(`preview exited before startup: ${code}; ${output}`)));
  });
});

after(async () => {
  if (server && server.exitCode === null) {
    server.kill('SIGTERM');
    await new Promise(resolve => { server.once('exit', resolve); setTimeout(resolve, 1000); });
  }
  fs.rmSync(fixture, { recursive: true, force: true });
});

test('a document under docs is readable', async () => {
  const response = await fetch(`${baseUrl}/api/doc?path=safe.md`);
  assert.equal(response.status, 200);
  assert.match((await response.json()).content, /Safe document/);
});

test('a same-prefix sibling path is forbidden', async () => {
  const response = await fetch(`${baseUrl}/api/doc?path=${encodeURIComponent('../docs-private/private.md')}`);
  assert.equal(response.status, 403);
});

test('a symlink from docs to outside is forbidden', async () => {
  const response = await fetch(`${baseUrl}/api/doc?path=linked.md`);
  assert.equal(response.status, 403);
});

test('static assets cannot serve arbitrary HTML from docs', async () => {
  fs.writeFileSync(path.join(docs, 'active.html'), '<script>window.PWNED = true</script>');
  const response = await fetch(`${baseUrl}/files/active.html`);
  assert.equal(response.status, 404);
});


test('a symlinked image outside docs is not served', async () => {
  fs.writeFileSync(path.join(sibling, 'private.png'), 'private image');
  fs.symlinkSync(path.join(sibling, 'private.png'), path.join(docs, 'linked.png'));
  const response = await fetch(`${baseUrl}/files/linked.png`);
  assert.equal(response.status, 404);
});

test('malformed asset encoding does not kill the server', async () => {
  const response = await fetch(`${baseUrl}/files/%ZZ`);
  assert.equal(response.status, 400);
  assert.equal((await fetch(`${baseUrl}/api/doc?path=safe.md`)).status, 200);
});

test('a null byte in a doc or asset path is rejected without killing the server', async () => {
  assert.equal((await fetch(`${baseUrl}/api/doc?path=safe%00.md`)).status, 403);
  assert.equal((await fetch(`${baseUrl}/files/safe%00.png`)).status, 404);
  assert.equal((await fetch(`${baseUrl}/api/doc?path=safe.md`)).status, 200);
});

test('the preview vendors its renderer and sanitizer', async () => {
  for (const asset of ['marked.umd.js', 'purify.min.js', 'mermaid.min.js']) {
    const response = await fetch(`${baseUrl}/vendor/${asset}`);
    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type'), /javascript/);
    assert.ok((await response.text()).length > 1000);
  }
  const html = await (await fetch(baseUrl)).text();
  assert.match(html, /vendor\/purify\.min\.js/);
  assert.doesNotMatch(html, /cdn\.jsdelivr\.net/);
});

test('diagrams are drawn locally in strict mode, and only loaded when a document has one', async () => {
  const html = await (await fetch(baseUrl)).text();
  assert.doesNotMatch(html, /<script src="[^"]*mermaid/, 'the 2.7 MB library must not load for every document');
  assert.match(html, /language-mermaid/);
  assert.match(html, /securityLevel: 'strict'/);
});

// 自动准备 Node：不联网测试。用假的 curl 冒充下载，把最低版本改成不可能满足，模拟没装 Node 的电脑
const { spawnSync } = require('node:child_process');
const ensureScript = path.resolve(__dirname, '../skills/pm-preview/scripts/ensure-node.sh');

function withoutNode(run) {
  const box = fs.mkdtempSync(path.join(os.tmpdir(), 'ensure-node-'));
  try {
    const dir = path.join(box, 'scripts');
    fs.cpSync(path.dirname(ensureScript), dir, { recursive: true });
    const copy = path.join(dir, 'ensure-node.sh');
    fs.writeFileSync(copy, fs.readFileSync(copy, 'utf8').replace('min=18', 'min=999').replace('min=20', 'min=999'));
    fs.mkdirSync(path.join(box, 'bin'));
    fs.mkdirSync(path.join(box, 'home'));
    fs.writeFileSync(path.join(box, 'bin/curl'), '#!/bin/bash\necho "$@" >> "$HOME/../calls"\nwhile [ $# -gt 0 ]; do [ "$1" = -o ] && echo tampered > "$2"; shift; done\n', { mode: 0o755 });
    const env = { ...process.env, HOME: path.join(box, 'home'), PATH: `${path.join(box, 'bin')}:${process.env.PATH}` };
    run({ box, dir, copy, env, calls: () => (fs.existsSync(path.join(box, 'calls')) ? fs.readFileSync(path.join(box, 'calls'), 'utf8') : '') });
  } finally {
    fs.rmSync(box, { recursive: true, force: true });
  }
}

test('an existing Node is used as is, without downloading', () => {
  withoutNode(({ env, calls }) => {
    const run = spawnSync('bash', [ensureScript], { env, encoding: 'utf8' });
    assert.equal(run.status, 0, run.stderr);
    assert.match(run.stdout.trim(), /node$/);
    assert.equal(calls(), '');
  });
});

test('a download that fails the pinned checksum is never installed', () => {
  withoutNode(({ copy, env, box, calls }) => {
    const run = spawnSync('bash', [copy], { env, encoding: 'utf8' });
    assert.notEqual(run.status, 0);
    assert.equal(run.stdout, '');
    assert.match(run.stderr, /核对不上，已丢弃/);
    assert.match(calls(), /nodejs\.org[\s\S]*npmmirror\.com/, 'official site first, then the mirror');
    assert.deepEqual(fs.readdirSync(path.join(box, 'home/.super-pm')), [], 'nothing may be left behind');
  });
});

test('the launcher explains a failed setup instead of a vague timeout', () => {
  withoutNode(({ dir, env, box }) => {
    const run = spawnSync('bash', [path.join(dir, 'start-preview.sh'), '--project-dir', box], { env, encoding: 'utf8' });
    assert.equal(run.status, 1);
    assert.equal(JSON.parse(run.stdout).error, 'node-setup-failed');
    assert.match(run.stderr, /换个网络再试/);
  });
});

test('every supported platform pins a full SHA-256', () => {
  const pins = [...fs.readFileSync(ensureScript, 'utf8').matchAll(/file="([^"]+)";\s+sha="([0-9a-f]{64})"/g)];
  assert.equal(new Set(pins.map(p => p[1])).size, 6);
  assert.equal(new Set(pins.map(p => p[2])).size, 6);
});

test('variables next to Chinese text are braced, or macOS bash 3.2 drops them', () => {
  const dir = path.dirname(ensureScript);
  for (const file of fs.readdirSync(dir).filter(f => f.endsWith('.sh'))) {
    assert.doesNotMatch(fs.readFileSync(path.join(dir, file), 'utf8'), /\$\w+[^\x00-\x7f]/, file);
  }
});

test('installing survives a folder that is briefly locked, as Windows antivirus does', () => {
  withoutNode(({ box, dir, env }) => {
    // 假的 node 能通过版本检查；假的 mv 头两次搬最终目录时失败
    const pack = path.join(box, 'pack');
    fs.writeFileSync(path.join(box, 'bin/uname'), '#!/bin/bash\n[ "$1" = -m ] && echo x86_64 || echo MINGW64_NT\n', { mode: 0o755 });
    fs.writeFileSync(pack, '#!/bin/bash\necho 999\n');
    fs.writeFileSync(path.join(box, 'bin/curl'), `#!/bin/bash\nwhile [ $# -gt 0 ]; do [ "$1" = -o ] && cp "${pack}" "$2"; shift; done\n`, { mode: 0o755 });
    fs.writeFileSync(path.join(box, 'bin/mv'), `#!/bin/bash\nif [[ "$1" == */out ]]; then echo x >> "${box}/tries"; [ "$(wc -l < "${box}/tries")" -lt 3 ] && exit 1; fi\nexec /bin/mv "$@"\n`, { mode: 0o755 });
    const copy = path.join(dir, 'ensure-node.sh');
    const sha = require('node:crypto').createHash('sha256').update(fs.readFileSync(pack)).digest('hex');
    fs.writeFileSync(copy, fs.readFileSync(copy, 'utf8').replace(/(win-x64\/node\.exe";\s+sha=")[0-9a-f]{64}/, `$1${sha}`));
    const run = spawnSync('bash', [copy], { env, encoding: 'utf8' });
    assert.equal(run.status, 0, run.stderr);
    assert.match(run.stdout.trim(), /node\.exe$/);
    assert.equal(fs.readFileSync(path.join(box, 'tries'), 'utf8').trim().split('\n').length, 3);
  });
});
