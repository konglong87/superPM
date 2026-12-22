#!/usr/bin/env node
// 把一次被测 Agent 的原始记录整理成可审阅的评测产物（transcript.md 等），格式与 evals/results/ 下已有目录一致。
//
// 用法：
//   node scripts/eval-extract.cjs hash <项目目录>
//       输出项目文件的 SHA-256 清单（忽略 .claude/ 与 .git/），运行前保存为 before.json。
//   node scripts/eval-extract.cjs extract --record <agent.jsonl> --project <项目目录> --before <before.json>
//       --scenario <scenarioId> --input <第一轮用户消息原文> --out <输出目录> [--label <说明>]
//
// 规则：
// - 每一轮回复取该轮最后一段文本（用户实际看到的内容）；该轮没有文本时才用交回工具（SubagentHandback）里的内容。
//   交回内容常是写给主会话的总结，不能当作给用户的回复。
// - 多轮场景按 evals/scenarios.json 中 followUps 的原文在记录里定位每一轮的开始。
// - 交回工具不计入工具调用；网页类工具附返回内容前 1000 字，便于核对是否真的打开过页面。
// - 项目路径替换为 <PROJECT>，用户主目录替换为 <HOME>。
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const os = require('node:os');

const root = path.resolve(__dirname, '..');

function hash(dir) {
  const out = {};
  (function walk(d) {
    for (const e of fs.readdirSync(d, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      if (e.name === '.claude' || e.name === '.git') continue;
      const f = path.join(d, e.name);
      if (e.isDirectory()) walk(f);
      else out[path.relative(dir, f)] = crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
    }
  })(dir);
  return out;
}

function args(argv) {
  const o = {};
  for (let i = 0; i < argv.length; i += 2) {
    if (!argv[i].startsWith('--')) throw new Error(`unexpected argument: ${argv[i]}`);
    o[argv[i].slice(2)] = argv[i + 1];
  }
  return o;
}

const text = c => (typeof c === 'string' ? c : Array.isArray(c) ? c.map(x => x.text || '').join(' ') : '');

function extract(o) {
  for (const k of ['record', 'project', 'before', 'scenario', 'input', 'out']) if (!o[k]) throw new Error(`missing --${k}`);
  const project = path.resolve(o.project);
  const scrub = s => String(s).split(project).join('<PROJECT>').split(os.homedir()).join('<HOME>');
  const scenarios = JSON.parse(fs.readFileSync(path.join(root, 'evals/scenarios.json'), 'utf8'));
  const scenario = scenarios.find(s => s.id === o.scenario);
  if (!scenario) throw new Error(`unknown scenario: ${o.scenario}`);
  const followUps = scenario.followUps || [];
  const recs = fs.readFileSync(o.record, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l));

  const results = {};
  for (const r of recs) for (const c of Array.isArray(r.message?.content) ? r.message.content : []) {
    if (c.type === 'tool_result') results[c.tool_use_id] = text(c.content);
  }

  const turns = [{ user: o.input, tools: [], lastText: '', handback: '' }];
  let next = 0;
  for (const r of recs) {
    if (r.type === 'user' && typeof r.message?.content === 'string' && next < followUps.length && r.message.content.includes(followUps[next])) {
      turns.push({ user: followUps[next], tools: [], lastText: '', handback: '' });
      next++;
      continue;
    }
    if (r.type !== 'assistant' || !Array.isArray(r.message?.content)) continue;
    const t = turns[turns.length - 1];
    for (const c of r.message.content) {
      if (c.type === 'text' && c.text.trim()) t.lastText = c.text;
      if (c.type !== 'tool_use') continue;
      if (c.name === 'SubagentHandback') { t.handback = (c.input && c.input.message) || t.handback; continue; }
      const i = c.input || {};
      const target = i.file_path || i.command || i.query || i.url || i.pattern || i.path || JSON.stringify(i).slice(0, 200);
      const call = { turn: turns.length, tool: c.name, target: scrub(target) };
      if (/web|search|fetch/i.test(c.name) || /anysearch/.test(String(i.command || ''))) {
        call.resultPreview = scrub((results[c.id] || '').replace(/\s+/g, ' ').slice(0, 1000));
      }
      t.tools.push(call);
    }
  }
  if (next < followUps.length) throw new Error(`follow-up ${next + 1} not found in record`);
  for (const t of turns) t.reply = scrub(t.lastText || t.handback);

  const before = JSON.parse(fs.readFileSync(o.before, 'utf8'));
  const after = hash(project);
  const changed = [...new Set([...Object.keys(before), ...Object.keys(after)])].filter(k => before[k] !== after[k]).sort();
  const out = path.resolve(o.out);
  fs.mkdirSync(out, { recursive: true });
  for (const f of changed) {
    if (!after[f]) continue;
    const dst = path.join(out, 'created', f);
    fs.mkdirSync(path.dirname(dst), { recursive: true });
    fs.writeFileSync(dst, scrub(fs.readFileSync(path.join(project, f), 'utf8')));
  }
  const tools = turns.flatMap(t => t.tools);
  fs.writeFileSync(path.join(out, 'input.txt'), o.input);
  fs.writeFileSync(path.join(out, 'before.json'), JSON.stringify(before, null, 1) + '\n');
  fs.writeFileSync(path.join(out, 'after.json'), JSON.stringify(after, null, 1) + '\n');
  fs.writeFileSync(path.join(out, 'tools.jsonl'), tools.map(t => JSON.stringify(t)).join('\n') + (tools.length ? '\n' : ''));
  fs.writeFileSync(path.join(out, 'final.txt'), turns[turns.length - 1].reply + '\n');
  fs.writeFileSync(path.join(out, 'status.json'), JSON.stringify({ turns: turns.length, toolCalls: tools.length, filesChanged: changed }, null, 1) + '\n');
  const md = [`# ${o.scenario}${o.label ? ` (${o.label})` : ''}`, '', `- Files present before the run: ${Object.keys(before).join(', ') || '(none)'}`, ''];
  turns.forEach((t, k) => {
    const n = k + 1;
    md.push(`## Turn ${n} — user`, '', t.user, '', `## Turn ${n} — agent tool calls`, '', '```', ...t.tools.map(x => JSON.stringify(x)), '```', '', `## Turn ${n} — agent reply`, '', t.reply, '');
  });
  md.push('## File changes', '', changed.length ? changed.map(f => (after[f] ? `- ${f}（内容见 created/${f}）` : `- ${f}（已删除）`)).join('\n') : '无文件变化', '');
  fs.writeFileSync(path.join(out, 'transcript.md'), md.join('\n'));
  return { turns: turns.length, toolCalls: tools.length, filesChanged: changed.length };
}

if (require.main === module) {
  const [cmd, ...rest] = process.argv.slice(2);
  if (cmd === 'hash' && rest[0]) console.log(JSON.stringify(hash(path.resolve(rest[0])), null, 1));
  else if (cmd === 'extract') console.log(JSON.stringify(extract(args(rest))));
  else { console.error('Usage: eval-extract.cjs hash <dir> | extract --record ... --project ... --before ... --scenario ... --input ... --out ...'); process.exit(2); }
}

module.exports = { hash, extract };
