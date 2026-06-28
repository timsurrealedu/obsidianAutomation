'use strict';

const $ = (id) => document.getElementById(id);
const api = (p, opts) => fetch(p, opts);

let state = { busy: false };

// ---------------------------------------------------------------------------
// state / rendering
// ---------------------------------------------------------------------------
async function refresh() {
  try {
    const r = await api('/api/state');
    state = await r.json();
    render();
  } catch (e) {
    setStatus('err', 'server offline');
  }
}

function setStatus(cls, text) {
  $('statusDot').className = 'dot ' + cls;
  $('statusText').textContent = text;
}

function render() {
  // vault / status
  $('vaultPath').textContent = state.vault || '(no vault configured)';
  if (!state.vaultOk) {
    setStatus('err', 'vault not found');
    showBanner(state.hint || 'Configure your vault in frontend/config.json');
    return;
  }
  setStatus(state.busy ? 'busy' : 'ok', state.busy ? 'working…' : 'ready');

  // setup banner
  if (state.setup && !state.setup.configured) {
    showBanner(`⚠️ CLAUDE.md still has ${state.setup.placeholders < 0 ? 'no config file' : state.setup.placeholders + ' placeholder(s)'} to fill in. Run <code>/setup</code> in the vault, or edit CLAUDE.md, so sorting matches your folders.`);
  } else {
    $('setupBanner').classList.add('hidden');
  }

  // inbox
  $('inboxCount').textContent = state.inboxCount || 0;
  renderList('inboxList', state.inbox, (x) => esc(x), 'empty');

  // needs filing
  $('nfCount').textContent = (state.needsFiling || []).length;
  renderList('nfList', state.needsFiling, (x) => `📄 ${esc(x)}`, 'nothing pending');

  // ideas
  $('ideaCount').textContent = (state.ideas || []).length;
  const il = $('ideaList');
  il.innerHTML = '';
  if (!state.ideas || !state.ideas.length) il.innerHTML = '<li class="muted">no ideas yet</li>';
  else state.ideas.forEach((i) => {
    const li = document.createElement('li');
    li.innerHTML = `<span>💡 ${esc(i.title)}</span>${i.verdict ? `<span class="verdict">${esc(i.verdict)}</span>` : ''}`;
    il.appendChild(li);
  });

  // log
  renderList('logList', state.log, (x) => esc(x), 'no log yet');

  // disable action buttons while busy
  document.querySelectorAll('.action, .primary').forEach((b) => { b.disabled = !!state.busy; });
}

function renderList(id, items, fmt, empty) {
  const el = $(id);
  el.innerHTML = '';
  if (!items || !items.length) { el.innerHTML = `<li class="muted">${empty}</li>`; return; }
  items.forEach((x) => { const li = document.createElement('li'); li.innerHTML = fmt(x); el.appendChild(li); });
}

function showBanner(html) { const b = $('setupBanner'); b.innerHTML = html; b.classList.remove('hidden'); }
function esc(s) { return String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c])); }

// ---------------------------------------------------------------------------
// console streaming
// ---------------------------------------------------------------------------
function openConsole(title) {
  $('consoleTitle').textContent = title;
  $('consoleOut').textContent = '';
  $('console').classList.remove('hidden');
  $('spinner').classList.remove('hidden');
  $('console').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
function appendConsole(text) {
  const out = $('consoleOut');
  out.textContent += text;
  out.scrollTop = out.scrollHeight;
}

async function runTask(task, title, text) {
  if (state.busy) return;
  openConsole(title);
  setStatus('busy', 'working…');
  setTaskButton(title);
  try {
    const res = await api('/api/run', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ task, text }),
    });
    if (!res.ok) { appendConsole((await res.json()).error || 'error'); }
    else {
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        appendConsole(dec.decode(value, { stream: true }));
      }
    }
  } catch (e) {
    appendConsole(`\n[connection error: ${e.message}]`);
  } finally {
    $('spinner').classList.add('hidden');
    setTaskButton(null);
    refresh();
  }
}

// taskbar "running" button, Win95-style
function setTaskButton(title) {
  const bar = $('taskButtons');
  bar.innerHTML = '';
  if (!title) return;
  const b = document.createElement('button');
  b.className = 'task';
  b.textContent = `🖥️ ${title}`;
  b.onclick = () => { $('console').classList.remove('hidden'); $('console').scrollIntoView({ behavior: 'smooth' }); };
  bar.appendChild(b);
}

// ---------------------------------------------------------------------------
// actions
// ---------------------------------------------------------------------------
async function capture() {
  const ta = $('captureText');
  const text = ta.value.trim();
  if (!text) return;
  $('captureBtn').disabled = true;
  try {
    const r = await api('/api/capture', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    });
    const d = await r.json();
    ta.value = '';
    const h = $('captureHint');
    h.textContent = `✓ added ${d.added} line${d.added === 1 ? '' : 's'}`;
    setTimeout(() => (h.textContent = ''), 2500);
    refresh();
  } finally { $('captureBtn').disabled = false; }
}

$('captureBtn').onclick = capture;
$('captureText').addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') capture();
});

$('processBtn').onclick = () => runTask('process', 'Processing inbox', '');
$('reviewBtn').onclick = () => runTask('review', 'Weekly review', '');
$('homeBtn').onclick = () => runTask('refresh-home', 'Refreshing Home note', '');

function ideaRun() {
  const t = $('ideaText').value.trim();
  if (!t) return;
  runTask('idea', `Researching: ${t}`, t);
  $('ideaText').value = '';
}
$('ideaBtn').onclick = ideaRun;
$('ideaText').addEventListener('keydown', (e) => { if (e.key === 'Enter') ideaRun(); });

function findRun() {
  const t = $('findText').value.trim();
  if (!t) return;
  runTask('find', `Searching: ${t}`, t);
}
$('findBtn').onclick = findRun;
$('findText').addEventListener('keydown', (e) => { if (e.key === 'Enter') findRun(); });

$('refreshBtn').onclick = refresh;
$('consoleClose').onclick = () => $('console').classList.add('hidden');

// ---------------------------------------------------------------------------
// taskbar: clock + Start menu
// ---------------------------------------------------------------------------
function tickClock() {
  const d = new Date();
  $('clock').textContent = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}
setInterval(tickClock, 1000); tickClock();

const startBtn = $('startBtn');
const startMenu = $('startMenu');
function toggleStart(force) {
  const open = force !== undefined ? force : startMenu.classList.contains('hidden');
  startMenu.classList.toggle('hidden', !open);
  startBtn.classList.toggle('active', open);
}
startBtn.onclick = (e) => { e.stopPropagation(); toggleStart(); };
document.addEventListener('click', (e) => {
  if (!startMenu.contains(e.target) && e.target !== startBtn) toggleStart(false);
});
startMenu.querySelectorAll('li[data-act]').forEach((li) => {
  li.onclick = () => {
    toggleStart(false);
    const act = li.dataset.act;
    if (act === 'process') runTask('process', 'Processing inbox', '');
    else if (act === 'review') runTask('review', 'Weekly review', '');
    else if (act === 'home') runTask('refresh-home', 'Refreshing Home note', '');
    else if (act === 'refresh') refresh();
    else if (act === 'about') alert('Vault Dashboard 95\n\nA Windows-95-flavoured front end for the\ncapture-once Obsidian automation.\n\nZero dependencies · the vault is the source of truth.');
  };
});

// ---------------------------------------------------------------------------
// boot
// ---------------------------------------------------------------------------
refresh();
setInterval(() => { if (!state.busy) refresh(); }, 15000);
