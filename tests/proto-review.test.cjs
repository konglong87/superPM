const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const mdFiles = dir => fs.readdirSync(path.join(root, dir), { recursive: true })
  .filter(f => f.endsWith('.md')).map(f => path.join(dir, f));
const guide = read('skills/02-solution-design/pm-proto/references/html-prototype-review.md');
const html = guide.match(/````html\n([\s\S]*?)\n````/)[1];
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];

test('review skeleton is one offline file whose script parses', () => {
  assert.doesNotMatch(html, /https?:\/\/|<script[^>]+src|<link|@import|fetch\(|XMLHttpRequest|innerHTML/);
  assert.doesNotThrow(() => new vm.Script(script));
  assert.match(html, /原型，仅供评审/);
});

test('review skeleton keeps the collapsible notes, outside state switch and copyable comments', () => {
  assert.match(html, /aria-expanded="true" aria-controls="notes">收起需求说明/);
  assert.match(script, /'收起需求说明' : '展开需求说明'/);
  assert.ok(html.indexOf('id="state"') < html.indexOf('id="frame"'), 'state switch must sit outside the prototype frame');
  assert.match(script, /navigator\.clipboard/);
  assert.match(script, /placed\.some/, 'overlapping pins must be moved apart');
  const states = vm.runInNewContext(script.match(/const STATES = (\[[\s\S]*?\n  \]);/)[1]);
  for (const s of states) assert.ok(html.includes(`id="${s.screen}" data-name`), `state ${s.id} must jump to a real screen`);
  assert.match(script, /请手动复制/, 'needs a fallback when the clipboard is unavailable');
});

test('every note in the skeleton points at a real element and carries a source and status', () => {
  const notes = vm.runInNewContext(script.match(/const NOTES = (\[[\s\S]*?\n  \]);/)[1]);
  const markup = html.slice(html.indexOf('id="frame"'), html.indexOf('<script>')).replace(/<!--[\s\S]*?-->/g, '');
  const targets = [...markup.matchAll(/data-note="([\d ]+)"/g)].flatMap(m => m[1].split(' ')).sort();
  assert.deepEqual(Array.from(notes, n => n.id).sort(), targets);
  for (const n of notes) {
    assert.ok(n.req && n.rule && n.source, `note ${n.id}`);
    assert.ok(['已确认', '待确认'].includes(n.status), `note ${n.id}`);
  }
});

test('pm-proto separates the user-test and review versions and asks about missing states first', () => {
  const text = read('skills/02-solution-design/pm-proto/SKILL.md');
  assert.match(text, /\*\*测试版\*\*给真实用户用，不带任何说明/);
  assert.match(text, /### 步骤 6c（可选）：评审版原型的标注/);
  assert.match(text, /先查漏再生成/);
  assert.match(text, /未写的状态不替用户定规则/);
  assert.match(read('skills/02-solution-design/pm-acceptance/SKILL.md'), /“待确认”的标注不能当作验收标准/);
});

test('handoff field names stay internal and have Chinese labels', () => {
  const { handoffFields, handoffLabels } = JSON.parse(read('skills/_shared/workflow-contract.json')).lifecycle;
  assert.deepEqual(Object.keys(handoffLabels), handoffFields);
  for (const file of mdFiles('skills').filter(f => f.endsWith('SKILL.md'))) {
    const text = read(file);
    if (!text.includes('`open_gaps`') && !text.includes('open_gaps:')) continue;
    assert.match(text, /回复用户时(?:不出现英文字段名|改用中文说法)/, file);
  }
});

test('code fences are balanced in every skill document', () => {
  const broken = [];
  for (const file of mdFiles('skills')) {
    for (const width of [3, 4]) {
      const n = read(file).split('\n').filter(l => new RegExp(`^\\s*\`{${width}}(?!\`)`).test(l)).length;
      if (n % 2) broken.push(`${file} (${width})`);
    }
  }
  assert.deepEqual(broken, []);
});

test('open questions always offer a free-form choice', () => {
  // 固定等级、状态枚举和示例数据列表不需要“其他”
  const closed = [/适用 \/ 不确定/, /满意愉悦/, /无明显痛点/, /严重 - 可能导致/, /\{需求\d\}/, /已关闭/, /P3 - /, /致命影响（影响/];
  const missing = [];
  for (const file of mdFiles('skills').filter(f => /skills\/0[1-5]/.test(f))) {
    let block = [];
    const flush = () => {
      const last = block.at(-1) || '';
      if (block.length > 1 && !block.some(l => /其他|手动输入/.test(l)) && !closed.some(r => r.test(last))) missing.push(`${file}: ${last}`);
      block = [];
    };
    for (const line of read(file).split('\n')) {
      if (/^>\s*A\) /.test(line)) flush();
      if (/^>\s*[A-J]\) /.test(line)) block.push(line);
      else if (!line.startsWith('>')) flush();
    }
    flush();
  }
  assert.deepEqual(missing, []);
});

test('tag workflow attaches the zip even when the release already exists', () => {
  const yml = read('.github/workflows/release-zip.yml');
  assert.match(yml, /gh release view[\s\S]*gh release upload "\$\{GITHUB_REF_NAME\}" "\$ZIP" --clobber/);
  assert.match(yml, /--notes-file "\$NOTES"/);
});
