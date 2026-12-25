// The owner's view of the twin experiment: what runs now, what came out, and the buttons.
const $ = (id) => document.getElementById(id);
const STEPS = ['Idea and code', 'Exam', 'Into the copy', 'Second check', 'Decision'];
const STEP_OF = {
  idea: 0, idea_run: 0, exam_wait: 1, exam: 1, promote: 2, promote_run: 2,
  postcheck_wait: 3, postcheck: 3, settle_start: 4, settle: 4,
};
const OUTCOMES = {
  accepted: 'Kept in the copy', rejected: 'Not better, discarded', refused: 'Refused', no_candidate: 'No usable code',
  exam_failed: 'Exam failed', failed: 'Failed', rolled_back: 'Undone', stopped: 'Stopped by you',
};
// exam part -> [what it means, how to show its score]; 'error' scores are better when smaller
const PARTS = {
  genesis: {
    solving: ['Solves new tasks', 'share'], families: ['— tasks of known kinds', 'share'],
    composed: ['— combined tasks', 'share'], parents: ['Picks which version to build on', 'share'],
  },
  reverse: {
    choice: ['Picks which task to take', 'share'], archives: ['Predicts results from past attempts', 'error'],
    history: ['Predicts whether its own work is accepted', 'error'],
  },
};
const VERDICTS = { better: 'better', same: 'no clear difference', worse: 'worse' };
const NAMES = { genesis: 'Genesis', reverse: 'Reverse' };

const el = (tag, text, attrs = {}) => {
  const node = document.createElement(tag);
  if (text !== undefined && text !== null) node.textContent = text;
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  return node;
};
const when = (iso) => new Date(iso).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
const score = (value, kind) => (kind === 'share' ? `${(value * 100).toFixed(1)}%` : `error ${Math.abs(value).toFixed(3)}`);
const minutes = (from) => Math.max(0, Math.round((Date.parse(data.now) - Date.parse(from)) / 60e3));

// Unchanged parts are left alone, so the browser's translation of the page does not flicker.
const shown = new Map();
function put(id, ...nodes) {
  const box = el('div');
  box.append(...nodes.map((n) => (typeof n === 'string' ? n : n.cloneNode(true))));
  if (shown.get(id) === box.innerHTML) return;
  shown.set(id, box.innerHTML);
  $(id).replaceChildren(...nodes);
}

let data = null;

async function send(body) {
  const r = await fetch('/api/loop', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const made = await r.json().catch(() => ({}));
  if (!r.ok) return alert(made.error || `Error ${r.status}`);
  data.control = made.control;
  render();
}

function button(text, body, confirmText, disabled) {
  const node = el('button', text, { type: 'button' });
  node.disabled = !!disabled;
  node.onclick = () => { if (!confirmText || confirm(confirmText)) send(body); };
  return node;
}

function resultCard(name) {
  const card = el('article', null, { class: 'card' });
  card.append(el('h3', `${NAMES[name]}: original → copy`));
  const points = data.state?.compares || [];
  const parts = points.at(-1)?.[name];
  if (!parts || !Object.keys(parts).length) {
    card.append(el('p', 'Not measured yet. Press "Measure now"; it takes some minutes.', { class: 'muted' }));
    return card;
  }
  const table = el('ul', null, { class: 'list' });
  for (const [part, c] of Object.entries(parts)) {
    const [label, kind] = PARTS[name][part] || [part, 'share'];
    const row = el('li');
    const line = el('div', null, { class: 'head' });
    line.append(el('b', `${score(c.baseline, kind)} → ${score(c.candidate, kind)}`),
      el('span', VERDICTS[c.verdict] || c.verdict, { class: `badge ${c.verdict}` }));
    row.append(el('div', kind === 'error' ? `${label} (smaller error is better)` : label), line);
    table.append(row);
  }
  const list = Object.values(parts);
  const kept = (data.state.rounds || []).filter((r) => r.agent === name && r.outcome === 'accepted').length;
  card.append(table, el('p', `Better in ${list.filter((c) => c.verdict === 'better').length} of ${list.length}, worse in ${list.filter((c) => c.verdict === 'worse').length}. Changes kept in the copy: ${kept}.`, { class: 'muted' }));
  return card;
}

function agentCard(name) {
  const { control, state } = data;
  const slot = state?.agents?.[name] || {};
  const on = control.agents?.[name] !== false;
  const round = slot.round;
  const asked = control.requests?.one_round?.[name];
  const queued = !round && asked && asked !== state?.handled?.[`one_${name}`];
  const card = el('article', null, { class: 'card' });
  const head = el('div', null, { class: 'head' });
  head.append(el('h3', NAMES[name]), button(on ? 'On — switch off' : 'Off — switch on', { action: 'agent', agent: name, value: !on }));
  card.append(head);
  if (round) {
    const bar = el('div', null, { class: 'steps' });
    const at = STEP_OF[round.phase];
    bar.append(...STEPS.map((step, i) => el('span', step, { class: i < at ? 'done' : i === at ? 'now' : '' })));
    card.append(bar, el('p', `${minutes(round.started)} min since the start${control.mode === 'paused' && !round.single ? ', paused' : ''}`, { class: 'muted' }));
    if (round.idea) card.append(el('p', `Idea: ${round.idea.text}`));
    if (round.run) card.append(el('a', 'Open the running step', { href: round.run.url, target: '_blank', rel: 'noopener' }));
  } else {
    card.append(el('p', queued ? 'An attempt is about to start (within a minute).' : 'Not working on anything.', { class: 'muted' }));
  }
  const row = el('div', null, { class: 'controls' });
  row.append(
    button('One attempt', { action: 'one_round', agent: name }, null, !!round || queued),
    button('Undo last change', { action: 'rollback', agent: name }, `Undo the last kept change of ${NAMES[name]}?`, !slot.last_promotion || !!round),
  );
  card.append(row);
  return card;
}

function statusLine() {
  const { control, state, now } = data;
  const left = Date.parse(control.until || 0) - Date.parse(now);
  const active = control.mode !== 'stopped' && left > 0;
  $('progress').hidden = !active;
  if (active) $('progress').firstElementChild.style.width = `${Math.min(100, 100 - left / (72 * 36e3))}%`;
  const hours = `${Math.floor(left / 3600e3)} h ${Math.floor((left % 3600e3) / 60e3)} min left`;
  const working = Object.values(state?.agents || {}).some((a) => a.round);
  if (control.mode === 'running') return left > 0 ? `Experiment is running — ${hours}` : 'The 72 hours are over';
  if (control.mode === 'paused') return 'Experiment is paused';
  return working ? 'One-off attempt in progress' : 'Experiment is stopped';
}

function problems() {
  const { state, now } = data;
  const found = [];
  if (!state?.tick_at || Date.parse(now) - Date.parse(state.tick_at) > 20 * 60e3) {
    found.push('The loop is silent: it has not reported for more than 20 minutes, so buttons may not act.');
  }
  if (state?.error) found.push(state.error);
  for (const name of ['genesis', 'reverse']) {
    const last = (state?.rounds || []).filter((r) => r.agent === name).slice(0, 3);
    if (last.length === 3 && last.every((r) => ['failed', 'exam_failed', 'no_candidate'].includes(r.outcome))) {
      found.push(`${NAMES[name]}: the last 3 attempts broke before a verdict (${last[0].reason || last[0].outcome}).`);
    }
  }
  return found;
}

function processItem(run) {
  const item = el('li');
  item.append(el('a', `${run.repo.replace('Aether_', '')}: ${run.name}`, { href: run.url, target: '_blank', rel: 'noopener' }),
    el('span', ` — ${run.status === 'in_progress' ? 'running' : 'waiting'}, ${minutes(run.since)} min`, { class: 'muted' }));
  return item;
}

function render() {
  const { control, state } = data;
  put('status', statusLine());
  put('substatus', state?.tick_at ? `Updated ${when(state.tick_at)}` : 'Waiting for the first report');
  const bad = problems();
  $('attention').hidden = !bad.length;
  put('problems', ...bad.map((text) => el('li', text)));
  document.querySelector('[data-action="pause"]').disabled = control.mode !== 'running';
  document.querySelector('[data-action="resume"]').disabled = control.mode !== 'paused';
  $('interval').value = String(control.interval_min || 60);
  const point = state?.compares?.at(-1);
  put('measured', `${point ? `Measured ${when(point.at)}. ` : ''}${state?.compare ? 'A new measurement is running now.' : ''}`);
  put('results', resultCard('genesis'), resultCard('reverse'));
  put('agents', agentCard('genesis'), agentCard('reverse'));
  const running = state?.running || [];
  put('processes', ...(running.length ? running.map(processItem) : [el('li', 'Nothing is running on GitHub right now.', { class: 'muted' })]));
  const rounds = state?.rounds || [];
  const tokens = rounds.reduce((s, r) => s + (r.tokens || 0), 0);
  put('totals', rounds.length ? `${rounds.length} attempts, ${rounds.filter((r) => r.outcome === 'accepted').length} kept, ${tokens.toLocaleString()} model tokens` : 'No attempts yet');
  put('rounds', ...rounds.slice(0, 10).map((r) => {
    const item = el('li');
    const head = el('div', null, { class: 'head' });
    head.append(el('b', `${NAMES[r.agent]} · ${when(r.ended)}`), el('span', OUTCOMES[r.outcome] || r.outcome, { class: `badge ${r.outcome}` }));
    item.append(head);
    if (r.idea) item.append(el('div', r.idea.text));
    const moved = Object.entries(r.components || {}).filter(([, c]) => c.verdict !== 'same')
      .map(([part, c]) => `${PARTS[r.agent][part]?.[0] || part}: ${VERDICTS[c.verdict]}`);
    const why = [r.outcome === 'accepted' ? '' : r.reason, ...moved].filter(Boolean).join(' · ');
    if (why) item.append(el('div', why, { class: 'muted' }));
    return item;
  }));
  const events = [
    ...(state?.events || []),
    ...(control.history || []).map((h) => ({ at: h.at, text: `you pressed: ${h.action}${h.agent ? ` (${h.agent})` : ''}` })),
  ].sort((a, b) => b.at.localeCompare(a.at)).slice(0, 40);
  put('events', ...events.map((e) => el('li', `${when(e.at)} — ${e.text}`)));
}

async function load() {
  try {
    const r = await fetch('/api/loop', { cache: 'no-store' });
    if (r.status === 401) {
      $('signin').hidden = false;
      $('panel').hidden = true;
      put('status', 'Signed out.');
      return;
    }
    if (!r.ok) throw new Error(`Error ${r.status}`);
    data = await r.json();
    $('signin').hidden = true;
    $('panel').hidden = false;
    render();
  } catch (error) {
    put('status', `Cannot reach the Control Center: ${error.message}`);
  }
}

for (const node of document.querySelectorAll('[data-action]')) {
  node.onclick = () => { if (!node.dataset.confirm || confirm(node.dataset.confirm)) send({ action: node.dataset.action }); };
}
$('interval').onchange = (event) => send({ action: 'interval', value: Number(event.target.value) });
load();
setInterval(load, 30000);
