#!/usr/bin/env node
'use strict';

/*
 * Vault Dashboard — a zero-dependency local web UI for the Obsidian automation.
 *
 * Lets you capture, process the inbox, research ideas, run a weekly review, and
 * search the vault from a browser — no terminal needed. It shells out to the
 * `claude` CLI for the AI work (the same skills you'd run by hand), so the vault
 * stays the single source of truth.
 *
 * Security: binds to 127.0.0.1 only. AI runs are tool-scoped (not a blanket
 * permission bypass) to limit blast radius if a captured image carries injected
 * text — same rationale as automation/process-inbox-run.sh.
 *
 * Setup: copy config.example.json -> config.json and set "vault" + "claudeBin".
 * Run:   node frontend/server.js   (then open the printed URL)
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const HERE = __dirname;
const PUBLIC = path.join(HERE, 'public');

// ----------------------------------------------------------------------------
// config
// ----------------------------------------------------------------------------
function loadConfig() {
  const cfg = { vault: '', claudeBin: 'claude', port: 4242, host: '127.0.0.1' };
  const p = path.join(HERE, 'config.json');
  if (fs.existsSync(p)) {
    try { Object.assign(cfg, JSON.parse(fs.readFileSync(p, 'utf8'))); }
    catch (e) { console.error('Ignoring bad config.json:', e.message); }
  }
  if (process.env.VAULT) cfg.vault = process.env.VAULT;
  if (process.env.CLAUDE_BIN) cfg.claudeBin = process.env.CLAUDE_BIN;
  if (process.env.PORT) cfg.port = Number(process.env.PORT);
  if (process.env.HOST) cfg.host = process.env.HOST;
  if (cfg.vault) cfg.vault = path.resolve(cfg.vault.replace(/^~/, process.env.HOME || '~'));
  return cfg;
}
const cfg = loadConfig();
const vaultOk = () => Boolean(cfg.vault) && fs.existsSync(path.join(cfg.vault, 'inbox.md'));

// one AI run at a time — claude runs mutate vault files; concurrent runs race.
let busy = false;

// ----------------------------------------------------------------------------
// AI task definitions — each is tool-scoped on purpose
// ----------------------------------------------------------------------------
const TASKS = {
  process: {
    label: 'Process inbox',
    tools: ['Edit', 'Write', 'Read', 'Bash', 'mcp__claude_ai_Google_Calendar__create_event'],
    prompt: () =>
      'Run the process-inbox skill on this vault. A user triggered this from the dashboard. ' +
      'When unsure where something belongs, file it to Captures/ with #needs-filing rather than guessing.',
  },
  idea: {
    label: 'Research idea',
    tools: ['WebSearch', 'WebFetch', 'Edit', 'Write', 'Read', 'Bash'],
    prompt: (text) =>
      'Use the idea skill to capture and fully research this idea, then write the research note ' +
      'into Ideas/: "' + text + '"',
  },
  review: {
    label: 'Weekly review',
    tools: ['Edit', 'Write', 'Read', 'Bash'],
    prompt: () => 'Run the weekly-review skill on this vault for the current week.',
  },
  'refresh-home': {
    label: 'Refresh dashboard note',
    tools: ['Edit', 'Write', 'Read', 'Bash'],
    prompt: () => 'Run the refresh-home skill on this vault.',
  },
  find: {
    label: 'Find',
    tools: ['Read', 'Bash', 'Grep', 'Glob'], // read-only
    prompt: (text) =>
      'Use the find skill to answer this question by searching the vault. Reply in the chat ' +
      '(do not create or edit notes): "' + text + '"',
  },
};

// ----------------------------------------------------------------------------
// vault readers
// ----------------------------------------------------------------------------
function vfile(...p) { return path.join(cfg.vault, ...p); }
function safeRead(p) { try { return fs.readFileSync(p, 'utf8'); } catch { return ''; } }

function readInbox() {
  const txt = safeRead(vfile('inbox.md'));
  const i = txt.indexOf('## Unprocessed');
  const body = i >= 0 ? txt.slice(i + '## Unprocessed'.length) : txt;
  return body.split('\n').map((l) => l.trim())
    .filter((l) => l.startsWith('- ') && l.slice(2).trim())
    .map((l) => l.slice(2).trim());
}

function appendInbox(text) {
  const p = vfile('inbox.md');
  let txt = fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : '# 📥 Inbox\n\n## Unprocessed\n';
  if (!txt.includes('## Unprocessed')) txt += (txt.endsWith('\n') ? '' : '\n') + '\n## Unprocessed\n';
  const lines = String(text).split('\n').map((s) => s.trim()).filter(Boolean);
  if (!lines.length) return 0;
  if (!txt.endsWith('\n')) txt += '\n';
  txt += lines.map((l) => `- ${l}`).join('\n') + '\n';
  fs.writeFileSync(p, txt);
  return lines.length;
}

function scanNeedsFiling() {
  const dir = vfile('Captures');
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith('.md'))
    .filter((f) => safeRead(path.join(dir, f)).includes('#needs-filing'))
    .map((f) => f.replace(/\.md$/, ''));
}

function listIdeas() {
  const dir = vfile('Ideas');
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith('.md') && f !== 'Ideas.md')
    .map((f) => {
      const txt = safeRead(path.join(dir, f));
      return {
        file: f.replace(/\.md$/, ''),
        title: (txt.match(/^#\s+(.+)$/m) || [])[1] || f.replace(/\.md$/, ''),
        status: (txt.match(/\*\*Status:\*\*\s*(\S+)/) || [])[1] || '',
        verdict: (txt.match(/>\s*\*\*(.+?)\*\*/) || [])[1] || '',
      };
    })
    .sort((a, b) => (a.file < b.file ? 1 : -1));
}

function setupStatus() {
  const p = vfile('CLAUDE.md');
  if (!fs.existsSync(p)) return { configured: false, placeholders: -1 };
  const m = safeRead(p).match(/__[A-Z0-9_ ]+__/g) || [];
  return { configured: m.length === 0, placeholders: m.length };
}

function recentLog() {
  const txt = safeRead(vfile('Captures', 'Inbox Log.md'));
  if (!txt) return [];
  return txt.split('\n').filter(Boolean).slice(-12).reverse();
}

function buildState() {
  if (!vaultOk()) {
    return { vaultOk: false, vault: cfg.vault, busy,
      hint: 'Vault not found. Set "vault" in frontend/config.json to your vault folder (the one containing inbox.md).' };
  }
  const inbox = readInbox();
  return {
    vaultOk: true, vault: cfg.vault, busy,
    inbox, inboxCount: inbox.length,
    needsFiling: scanNeedsFiling(),
    ideas: listIdeas(),
    setup: setupStatus(),
    log: recentLog(),
  };
}

// ----------------------------------------------------------------------------
// http helpers
// ----------------------------------------------------------------------------
function sendJson(res, code, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(body);
}

const MIME = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml' };
function sendStatic(res, file) {
  const full = path.join(PUBLIC, file);
  if (!full.startsWith(PUBLIC) || !fs.existsSync(full)) { res.writeHead(404); return res.end('not found'); }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(full)] || 'application/octet-stream' });
  fs.createReadStream(full).pipe(res);
}

function readBody(req) {
  return new Promise((resolve) => {
    let d = '';
    req.on('data', (c) => { d += c; if (d.length > 1e6) req.destroy(); });
    req.on('end', () => { try { resolve(d ? JSON.parse(d) : {}); } catch { resolve({}); } });
  });
}

// stream a claude run to the response as chunked plain text
function runTask(res, taskKey, text) {
  const task = TASKS[taskKey];
  if (!task) return sendJson(res, 400, { error: 'unknown task' });
  if (!vaultOk()) return sendJson(res, 400, { error: 'vault not configured' });
  if (busy) return sendJson(res, 409, { error: 'busy — another run is in progress' });
  if ((taskKey === 'idea' || taskKey === 'find') && !String(text || '').trim())
    return sendJson(res, 400, { error: 'text required' });

  busy = true;
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-cache', 'X-Accel-Buffering': 'no' });
  // guarded writes — the client may disconnect mid-run; never throw on a closed socket
  const write = (s) => { if (!res.writableEnded) { try { res.write(s); } catch { /* client gone */ } } };
  const end = (s) => { if (!res.writableEnded) { try { res.end(s); } catch { /* client gone */ } } };
  write(`▶ ${task.label}…\n\n`);

  const args = ['-p', task.prompt(text), '--permission-mode', 'acceptEdits', '--allowedTools', ...task.tools];
  // stdin: 'ignore' → claude -p gets immediate EOF instead of waiting ~3s for piped input
  const child = spawn(cfg.claudeBin, args, { cwd: cfg.vault, stdio: ['ignore', 'pipe', 'pipe'] });

  // If the browser disconnects we deliberately DO NOT kill the run. process-inbox holds a lock
  // and clears the inbox at the end; killing it mid-way would leave a stuck lock and a
  // half-processed vault. So the run finishes regardless; we just stop streaming to that client.
  res.on('error', () => { /* swallow — guarded writes handle it */ });

  child.stdout.on('data', (d) => write(d));
  child.stderr.on('data', (d) => write(d));
  child.on('error', (e) => { busy = false; end(`\n[error launching claude: ${e.message}]\n`); });
  child.on('close', (code) => { busy = false; end(`\n\n✓ done (exit ${code})\n`); });
}

// ----------------------------------------------------------------------------
// router
// ----------------------------------------------------------------------------
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const p = url.pathname;

  try {
    if (req.method === 'GET' && p === '/') return sendStatic(res, 'index.html');
    if (req.method === 'GET' && (p === '/style.css' || p === '/app.js')) return sendStatic(res, p.slice(1));
    if (req.method === 'GET' && p === '/api/state') return sendJson(res, 200, buildState());

    if (req.method === 'POST' && p === '/api/capture') {
      if (!vaultOk()) return sendJson(res, 400, { error: 'vault not configured' });
      const { text } = await readBody(req);
      const n = appendInbox(text || '');
      return sendJson(res, 200, { added: n });
    }

    if (req.method === 'POST' && p === '/api/run') {
      const { task, text } = await readBody(req);
      return runTask(res, task, text);
    }

    res.writeHead(404); res.end('not found');
  } catch (e) {
    sendJson(res, 500, { error: e.message });
  }
});

server.listen(cfg.port, cfg.host, () => {
  console.log(`\n  🧠 Vault Dashboard running at  http://${cfg.host}:${cfg.port}`);
  console.log(`  Vault: ${cfg.vault || '(not set — edit frontend/config.json)'}`);
  console.log(`  Claude: ${cfg.claudeBin}\n  Ctrl+C to stop.\n`);
});
