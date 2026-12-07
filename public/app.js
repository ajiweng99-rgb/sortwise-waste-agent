// SortWise client — chat UI, verdict cards, weekly log (localStorage),
// weekly diversion score, and a scripted demo run for the video.
(function () {
  const chat = document.getElementById('chat');
  const form = document.getElementById('form');
  const input = document.getElementById('input');
  const chipsEl = document.getElementById('chips');
  const logEl = document.getElementById('log');
  const logEmpty = document.getElementById('logEmpty');
  const rateEl = document.getElementById('rate');
  const ringEl = document.getElementById('ring');
  const gradeEl = document.getElementById('grade');
  const countsEl = document.getElementById('counts');
  const catBarsEl = document.getElementById('catBars');
  const reportTipEl = document.getElementById('reportTip');
  const catsEl = document.getElementById('cats');

  const sessionId = 's-' + Math.random().toString(36).slice(2, 10);
  const LOG_KEY = 'sortwise-log-v1';
  let log = [];
  try { log = JSON.parse(localStorage.getItem(LOG_KEY) || '[]'); } catch { log = []; }
  let lastVerdict = null;

  const EXAMPLES = ['banana peel', 'baterai', 'pizza box', 'botol plastik', 'old phone', 'cooking oil', 'bottle', 'coffee cup'];

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function md(text) {
    return esc(text).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
  }
  function scrollChat() { chat.scrollTop = chat.scrollHeight; }

  function addMsg(text, who) {
    const div = document.createElement('div');
    div.className = 'msg ' + who;
    div.innerHTML = md(text);
    chat.appendChild(div);
    scrollChat();
    return div;
  }

  function addVerdict(v) {
    lastVerdict = v;
    const card = document.createElement('div');
    card.className = 'verdict';
    card.style.setProperty('--vcolor', v.color || '#57534e');
    const trace = (v.trace || []).map(esc).join('<br>');
    card.innerHTML =
      '<h3>' + esc(v.emoji || '') + ' ' + esc(v.item || '') + ' → ' + esc(v.categoryLabel || '') + '</h3>' +
      '<p class="bin">Bin: ' + esc(v.bin || '') + '</p>' +
      (v.message ? '<p>' + esc(v.message) + '</p>' : '') +
      (v.dispose ? '<p>' + esc(v.dispose) + '</p>' : '') +
      (v.caution ? '<p class="caution">⚠️ ' + esc(v.caution) + '</p>' : '') +
      (v.tip ? '<p class="tip">💡 ' + esc(v.tip) + '</p>' : '') +
      (trace ? '<details class="trace"><summary>Why this answer? (reasoning trace)</summary>' + trace + '</details>' : '') +
      '<div class="actions"><button class="mini log-btn">＋ Log it</button>' +
      '<span class="muted" style="align-self:center">Confidence: ' + (v.confidence != null ? Math.round(v.confidence * 100) + '%' : '—') + '</span></div>';
    const btn = card.querySelector('.log-btn');
    btn.addEventListener('click', () => {
      if (v.ok === false && v.unknown) {
        btn.textContent = 'Unknown — not logged';
        return;
      }
      logItem(v);
      btn.textContent = '✓ Logged';
      btn.classList.add('logged');
      btn.disabled = true;
    });
    chat.appendChild(card);
    scrollChat();
  }

  function addClarify(reply) {
    const div = document.createElement('div');
    div.className = 'msg agent';
    div.innerHTML = md(reply.text);
    const row = document.createElement('div');
    row.className = 'opt-row';
    reply.options.forEach((opt, i) => {
      const b = document.createElement('button');
      b.className = 'opt';
      b.textContent = (i + 1) + '. ' + opt.label;
      b.addEventListener('click', () => {
        addMsg(opt.label, 'user');
        send(opt.label);
      });
      row.appendChild(b);
    });
    div.appendChild(row);
    if (reply.note) {
      const n = document.createElement('div');
      n.className = 'muted';
      n.textContent = reply.note;
      div.appendChild(n);
    }
    chat.appendChild(div);
    scrollChat();
  }

  async function send(text) {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId, text }),
    });
    const reply = await res.json();
    if (reply.type === 'verdict' || reply.type === 'unknown') addVerdict(reply.verdict);
    else if (reply.type === 'clarify') addClarify(reply);
    else if (reply.type === 'report') {
      const r = await renderReport();
      addMsg(
        r.total === 0
          ? reply.text
          : `Your week: ${r.total} items logged, ${r.diverted} diverted from landfill, ${r.landfill} to landfill — ${r.diversionRate}% diversion, grade ${r.grade}.\n${r.tip}`,
        'agent',
      );
    } else addMsg(reply.text || '…', 'agent');
  }

  function saveLog() {
    try { localStorage.setItem(LOG_KEY, JSON.stringify(log)); } catch { /* private mode */ }
  }

  function logItem(v) {
    log.push({ item: v.item, category: v.category, weight_g: v.weight_g || 50, at: new Date().toISOString() });
    saveLog();
    renderLog();
    renderReport();
  }

  function renderLog() {
    logEl.innerHTML = '';
    logEmpty.style.display = log.length ? 'none' : '';
    [...log].reverse().forEach((e) => {
      const li = document.createElement('li');
      const color = (window.__cats || {})[e.category]?.color || '#57534e';
      li.innerHTML = '<span><span class="dot" style="background:' + color + '"></span>' + esc(e.item) + '</span><span class="muted">' + esc(e.category) + '</span>';
      logEl.appendChild(li);
    });
  }

  async function renderReport() {
    const res = await fetch('/api/report', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ entries: log }),
    });
    const r = await res.json();
    rateEl.textContent = r.total ? r.diversionRate + '%' : '—';
    ringEl.className = 'ring ' + (r.diversionRate >= 60 ? 'good' : r.diversionRate >= 40 ? 'mid' : '');
    gradeEl.textContent = r.total ? 'Grade ' + r.grade : 'Log your first item';
    countsEl.textContent = r.total
      ? r.total + ' items · ' + r.diverted + ' diverted · ' + r.landfill + ' to landfill · ~' + (r.weightTotal_g / 1000).toFixed(1) + ' kg'
      : '0 items logged';
    reportTipEl.textContent = r.tip || '';
    const cats = window.__cats || {};
    catBarsEl.innerHTML = '';
    const max = Math.max(1, ...Object.values(r.byCategory));
    Object.entries(r.byCategory).sort((a, b) => b[1] - a[1]).forEach(([cat, n]) => {
      const row = document.createElement('div');
      row.className = 'bar-row';
      row.innerHTML = '<span>' + esc(cats[cat]?.label || cat) + '</span><span class="bar"><i style="width:' + Math.round((n / max) * 100) + '%;background:' + (cats[cat]?.color || '#999') + '"></i></span><span>' + n + '</span>';
      catBarsEl.appendChild(row);
    });
    return r;
  }

  async function loadCats() {
    const res = await fetch('/api/categories');
    const cats = await res.json();
    window.__cats = {};
    cats.forEach((c) => { window.__cats[c.id] = c; });
    catsEl.innerHTML = '';
    cats.forEach((c) => {
      const li = document.createElement('li');
      li.innerHTML = '<b>' + esc(c.emoji + ' ' + c.label) + '</b><span>' + esc(c.bin) + ' — ' + esc(c.blurb) + '</span>';
      catsEl.appendChild(li);
    });
  }

  EXAMPLES.forEach((ex) => {
    const b = document.createElement('button');
    b.className = 'chip';
    b.textContent = ex;
    b.addEventListener('click', () => { addMsg(ex, 'user'); send(ex); });
    chipsEl.appendChild(b);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    addMsg(text, 'user');
    send(text);
    input.focus();
  });

  document.getElementById('clearLog').addEventListener('click', () => {
    log = [];
    saveLog();
    renderLog();
    renderReport();
  });

  document.getElementById('exportBtn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), entries: log }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'sortwise-weekly-log.json';
    a.click();
    URL.revokeObjectURL(a.href);
  });

  // Scripted demo: the exact 3-item run used in the demo video.
  document.getElementById('demoBtn').addEventListener('click', async () => {
    const logLast = () => {
      const btns = [...document.querySelectorAll('.log-btn:not([disabled])')];
      const last = btns[btns.length - 1];
      if (last) last.click();
    };
    const steps = [
      { wait: 400, text: 'banana peel', log: true },
      { wait: 1600, text: 'bottle', then: { wait: 1400, text: 'Water / juice / soda' }, log: true },
      { wait: 1600, text: 'baterai', log: true },
      { wait: 1600, text: 'my week' },
    ];
    for (const s of steps) {
      await new Promise((r) => setTimeout(r, s.wait));
      addMsg(s.text, 'user');
      await send(s.text);
      if (s.then) {
        await new Promise((r) => setTimeout(r, s.then.wait));
        addMsg(s.then.text, 'user');
        await send(s.then.text);
      }
      if (s.log) logLast();
    }
  });

  loadCats().then(() => { renderLog(); renderReport(); });
  addMsg('Hi! I\'m SortWise. Tell me anything you\'re about to throw away — in English or Indonesian — and I\'ll tell you the right bin, why, and how to avoid the next one.\n\nTry "banana peel", "baterai", or just "bottle" and watch me ask a question first.', 'agent');
  // ?demo=1 auto-runs the scripted demo (used for screenshots / video).
  if (new URLSearchParams(location.search).get('demo') === '1') {
    setTimeout(() => document.getElementById('demoBtn').click(), 600);
  }
})();
