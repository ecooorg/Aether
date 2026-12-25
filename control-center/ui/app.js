// The owner's view of the twin experiment: what runs now, what came out, and the buttons.
const $ = (id) => document.getElementById(id);
const STEPS = ['Idea and code', 'Exam', 'Into the copy', 'Second check', 'Decision'];
const STEP_OF = {
  idea: 0, idea_run: 0, exam_wait: 1, exam: 1, promote: 2, promote_run: 2,
  postcheck_wait: 3, postcheck: 3, settle_start: 4, settle: 4,
};
const OUTCOMES = {
  accepted: 'Kept in the copy', no_effect: 'Changed nothing', rejected: 'Not better, discarded', refused: 'Refused', no_candidate: 'No usable code',
  exam_failed: 'Exam failed', failed: 'Failed', rolled_back: 'Undone', stopped: 'Stopped by you',
};
// exam part -> [what it means, how to show its score]; 'error' scores are better when smaller
// exam part -> [full name, short name, how to show its score]; 'error' scores are better when smaller.
// The order here is the order on the page.
const PARTS = {
  genesis: {
    solving: ['Solves new tasks', 'solving tasks', 'share'],
    families: ['of these: tasks of known kinds', 'known kinds of tasks', 'share'],
    composed: ['of these: combined tasks', 'combined tasks', 'share'],
    parents: ['Picks which version to build on', 'picking a version', 'share'],
  },
  reverse: {
    choice: ['Picks which task to take', 'choosing a task', 'share'],
    archives: ['Predicts results from past attempts', 'predicting results', 'error'],
    history: ['Predicts whether its own work is accepted', 'self-forecast', 'error'],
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

// [part, row] pairs of the latest measurement, in page order.
function measured(name) {
  const parts = data.state?.compares?.at(-1)?.[name] || {};
  return Object.keys(PARTS[name]).filter((p) => parts[p]).map((p) => [p, parts[p]]);
}

const count = (rows, verdict) => rows.filter(([, c]) => c.verdict === verdict).length;

function verdictLine() {
  const rows = [...measured('genesis'), ...measured('reverse')];
  if (!rows.length) return 'Not measured yet';
  const better = count(rows, 'better');
  const worse = count(rows, 'worse');
  if (better && worse) return `Copies: better in ${better} skills, worse in ${worse}`;
  if (better) return `Copies are better in ${better} of ${rows.length} skills`;
  if (worse) return `Copies are worse in ${worse} of ${rows.length} skills`;
  return 'Copies are not better yet';
}

function factsLine() {
  const rows = [...measured('genesis'), ...measured('reverse')];
  const rounds = data.state?.rounds || [];
  const kept = rounds.filter((r) => r.outcome === 'accepted').length;
  const skills = rows.length ? `${count(rows, 'better')} of ${rows.length} skills improved · ` : '';
  return `${skills}attempts: ${rounds.length}, kept: ${kept}`;
}

// A bar filled to `share` (0…1).
function meter(share, kind = '') {
  const bar = el('div', null, { class: `bar ${kind}`, 'aria-hidden': 'true' });
  const fill = el('i');
  fill.style.width = `${(Math.min(1, Math.max(0, share)) * 100).toFixed(1)}%`;
  bar.append(fill);
  return bar;
}

// One square per skill: how many copies are better, the same or worse.
function scoreMap() {
  const rows = [...measured('genesis'), ...measured('reverse')];
  const map = el('div', null, { class: 'squares', 'aria-hidden': 'true' });
  const order = ['better', 'same', 'worse'];
  map.append(...rows.map(([, c]) => c.verdict).sort((a, b) => order.indexOf(a) - order.indexOf(b)).map((v) => el('i', '', { class: v })));
  return map;
}

// Every listed attempt as a square, oldest first, one line per agent.
const tone = (r) => (r.outcome === 'accepted' ? 'better' : r.outcome === 'rejected' ? 'discarded' : r.outcome === 'no_effect' || r.outcome === 'stopped' ? 'same' : 'worse');
function history(rounds) {
  const box = el('div');
  for (const name of ['genesis', 'reverse']) {
    const mine = rounds.filter((r) => r.agent === name).slice(0, 40).reverse();
    if (!mine.length) continue;
    const row = el('div', null, { class: 'history' });
    const squares = el('div', null, { class: 'squares' });
    squares.append(...mine.map((r) => el('i', '', { class: tone(r), title: `${when(r.ended)}: ${result(r)}` })));
    row.append(el('span', NAMES[name]), squares);
    box.append(row);
  }
  if (box.childNodes.length) {
    const key = el('p', null, { class: 'muted key' });
    for (const [kind, text] of [['better', 'kept'], ['discarded', 'not better'], ['same', 'changed nothing or stopped'], ['worse', 'broke before a verdict or undone']]) {
      const item = el('span');
      item.append(el('i', '', { class: kind }), ` ${text}`);
      key.append(item);
    }
    box.append(key);
  }
  return box;
}

function agentSummary(name) {
  const rows = measured(name);
  if (!rows.length) return 'not measured yet';
  const changed = [['better', count(rows, 'better')], ['worse', count(rows, 'worse')]].filter(([, n]) => n);
  return `${changed.map(([v, n]) => `${n} ${v}`).join(', ') || 'no change'} · ${rows.length} skills`;
}

function skillList(name) {
  const rows = measured(name);
  if (!rows.length) return el('p', 'Press "Measure now" under More.', { class: 'muted' });
  const list = el('ul', null, { class: 'list' });
  for (const [part, c] of rows) {
    const [label, , kind] = PARTS[name][part];
    const item = el('li');
    const head = el('div', null, { class: 'head' });
    head.append(el('span', label), el('span', VERDICTS[c.verdict], { class: `badge ${c.verdict}` }));
    item.append(head);
    for (const [who, value, tint] of [['Original', c.baseline, 'original'], ['Copy', c.candidate, c.verdict]]) {
      const line = el('div', null, { class: 'compare' });
      line.append(el('span', who), meter(Math.abs(value), tint), el('b', score(value, kind)));
      item.append(line);
    }
    list.append(item);
  }
  const box = el('div');
  const errors = rows.some(([p]) => PARTS[name][p][2] === 'error') ? ' For errors a shorter bar is better; 0 is perfect.' : '';
  box.append(list, el('p', `Measured ${when(data.state.compares.at(-1).at)}.${errors}`, { class: 'muted' }));
  return box;
}

const openRounds = () => ['genesis', 'reverse'].filter((n) => data.state?.agents?.[n]?.round);
const ofExperiment = (run) => /twin|behavior|exam|post-check|compare/i.test(`${run.name} ${run.title}`);

function runItem(run) {
  const item = el('li');
  item.append(el('a', `${run.repo.replace('Aether_', '')}: ${run.name}`, { href: run.url, target: '_blank', rel: 'noopener' }),
    el('span', ` — ${run.status === 'in_progress' ? 'running' : 'waiting'}, ${minutes(run.since)} min`, { class: 'muted' }));
  return item;
}

function nowBlock() {
  const box = el('div');
  for (const name of openRounds()) {
    const round = data.state.agents[name].round;
    const at = STEP_OF[round.phase];
    const bar = el('div', null, { class: 'steps' });
    bar.append(...STEPS.map((step, i) => el('span', step, { class: i < at ? 'done' : i === at ? 'now' : '' })));
    const part = PARTS[name][round.idea?.component]?.[1];
    box.append(el('p', `${NAMES[name]}${part ? `: trying to improve ${part}` : ''} · ${minutes(round.started)} min`), bar);
    if (round.run) box.append(el('a', 'Open the running step', { href: round.run.url, target: '_blank', rel: 'noopener' }));
  }
  if (data.state?.compare) box.append(el('p', 'Measuring the copies against the originals.'));
  if (!box.childNodes.length) box.append(el('p', 'Nothing is running.', { class: 'muted' }));
  for (const [line, share] of nextAttempts()) box.append(el('p', line, { class: 'muted' }), meter(share, 'wait'));
  return box;
}

// When each waiting agent starts its next attempt.
function nextAttempts() {
  const { control, state, now } = data;
  if (control.mode !== 'running' || Date.parse(control.until || 0) <= Date.parse(now)) return [];
  return ['genesis', 'reverse'].filter((n) => control.agents?.[n] !== false && !state?.agents?.[n]?.round).map((n) => {
    const every = (control.interval_min || 60) * 60e3;
    const at = (state?.agents?.[n]?.last_start || 0) + every;
    const passed = Math.floor(20 * (1 - (at - Date.parse(now)) / every)) / 20; // steps of 5% keep the page calm
    return [`${NAMES[n]}: next attempt ${at <= Date.parse(now) ? 'within a minute' : `at ${when(new Date(at).toISOString())}`}`, passed];
  });
}

// What happened to an attempt, in a few words.
function result(r) {
  const rows = Object.entries(r.components || {}).filter(([p]) => PARTS[r.agent][p]);
  const better = rows.filter(([, c]) => c.verdict === 'better').map(([p]) => PARTS[r.agent][p][1]);
  if (r.outcome === 'accepted') return better.length ? `kept: better at ${better.join(', ')}` : 'kept';
  if (r.outcome !== 'rejected') return (OUTCOMES[r.outcome] || r.outcome).toLowerCase();
  const worse = rows.filter(([, c]) => c.verdict === 'worse');
  const [part, c] = worse.find(([p]) => p === r.idea?.component) || worse[0] || [];
  if (!part) return 'no gain, discarded';
  const kind = PARTS[r.agent][part][2];
  if (kind === 'share' && c.candidate < c.baseline / 2) return `broke it: ${score(c.baseline, kind)} → ${score(c.candidate, kind)}`;
  return `made it worse: ${score(c.baseline, kind)} → ${score(c.candidate, kind)}`;
}

function attempt(r) {
  const item = el('details', null, { class: 'attempt' });
  const head = el('summary');
  const part = PARTS[r.agent][r.idea?.component]?.[1] || 'a change';
  head.append(el('span', r.outcome === 'accepted' ? '✓ ' : '✕ ', { class: r.outcome === 'accepted' ? 'good' : 'bad' }),
    el('b', `${NAMES[r.agent]} · ${part}`), el('div', result(r), { class: 'muted' }));
  item.append(head, el('p', when(r.ended), { class: 'muted' }));
  if (r.idea) item.append(el('p', r.idea.text));
  if (r.reason) item.append(el('p', r.reason, { class: 'muted' }));
  return item;
}

// Rarely used buttons of one agent.
function agentControls(name) {
  const { control, state } = data;
  const slot = state?.agents?.[name] || {};
  const on = control.agents?.[name] !== false;
  const asked = control.requests?.one_round?.[name];
  const queued = !slot.round && asked && asked !== state?.handled?.[`one_${name}`];
  const box = el('div');
  const row = el('div', null, { class: 'controls' });
  row.append(
    button(on ? 'Switch off' : 'Switch on', { action: 'agent', agent: name, value: !on }),
    button(queued ? 'Starting…' : 'One attempt', { action: 'one_round', agent: name }, null, !!slot.round || queued),
    button('Undo last change', { action: 'rollback', agent: name }, `Undo the last kept change of ${NAMES[name]}?`, !slot.last_promotion || !!slot.round),
  );
  box.append(el('h3', `${NAMES[name]} — ${on ? 'on' : 'switched off'}`), row);
  return box;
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

function renderStatus() {
  const { control, now } = data;
  const left = Date.parse(control.until || 0) - Date.parse(now);
  const running = control.mode === 'running' && left > 0;
  const paused = control.mode === 'paused';
  const idle = !running && !paused;
  const time = `${Math.floor(left / 3600e3)} h ${Math.floor((left % 3600e3) / 60e3)} min left`;
  put('status', running ? `Running — ${time}` : paused ? 'Paused' : control.mode === 'running' ? 'The 72 hours are over' : 'Stopped');
  put('hint', running ? 'It works by itself, nothing to do.' : paused ? 'Press Resume to continue.' : 'Press Start to run for 72 hours.');
  $('progress').hidden = idle || left <= 0;
  if (!$('progress').hidden) $('progress').firstElementChild.style.width = `${Math.min(100, 100 - left / (72 * 36e3))}%`;
  const show = { start: idle, resume: paused, pause: running, stop: !idle || openRounds().length > 0 };
  for (const [action, visible] of Object.entries(show)) document.querySelector(`[data-action="${action}"]`).hidden = !visible;
}

function render() {
  const { control, state } = data;
  put('verdict', verdictLine());
  put('facts', factsLine());
  put('scoremap', scoreMap());
  put('substatus', state?.tick_at ? `Checked ${minutes(state.tick_at)} min ago` : 'Waiting for the first report');
  const bad = problems();
  $('attention').hidden = !bad.length;
  put('problems', ...bad.map((text) => el('li', text)));
  renderStatus();
  for (const name of ['genesis', 'reverse']) {
    put(`sum-${name}`, agentSummary(name));
    put(`skills-${name}`, skillList(name));
  }
  put('now', nowBlock());
  const rounds = state?.rounds || [];
  put('history', history(rounds));
  const kept = rounds.filter((r) => r.outcome === 'accepted');
  $('kept-box').hidden = !kept.length;
  put('kept', ...kept.map((r) => el('li', `${when(r.ended)} · ${NAMES[r.agent]} · ${result(r)}`)));
  put('rounds', ...(rounds.length ? rounds.slice(0, 3).map(attempt) : [el('p', 'No attempts yet.', { class: 'muted' })]));
  $('older').hidden = rounds.length <= 3;
  put('earlier', ...rounds.slice(3, 30).map(attempt));
  $('interval').value = String(control.interval_min || 60);
  put('agents', agentControls('genesis'), agentControls('reverse'));
  const other = (state?.running || []).filter((r) => !ofExperiment(r));
  put('other', ...(other.length ? other.map(runItem) : [el('li', 'None.', { class: 'muted' })]));
  const tokens = rounds.reduce((s, r) => s + (r.tokens || 0), 0);
  put('totals', `Model tokens used by the listed attempts: ${tokens.toLocaleString()}`);
  const events = [
    ...(state?.events || []),
    ...(control.history || []).map((h) => ({ at: h.at, text: `you pressed: ${h.action.replace('one_round', 'one attempt').replace('compare', 'measure now')}${h.agent ? ` (${NAMES[h.agent]})` : ''}` })),
  ].sort((a, b) => b.at.localeCompare(a.at)).slice(0, 40);
  put('events', ...events.map((e) => el('li', `${when(e.at)} — ${e.text.replace(/: round \w+ /, ': attempt ').replace('no_candidate', 'no usable code')}`)));
}

async function load() {
  try {
    const r = await fetch('/api/loop', { cache: 'no-store' });
    if (r.status === 401) {
      $('signin').hidden = false;
      $('panel').hidden = true;
      put('verdict', 'Signed out.');
      return;
    }
    if (!r.ok) throw new Error(`Error ${r.status}`);
    data = await r.json();
    $('signin').hidden = true;
    $('panel').hidden = false;
    render();
  } catch (error) {
    put('verdict', `Cannot reach the Control Center: ${error.message}`);
  }
}

for (const node of document.querySelectorAll('[data-action]')) {
  node.onclick = () => { if (!node.dataset.confirm || confirm(node.dataset.confirm)) send({ action: node.dataset.action }); };
}
$('interval').onchange = (event) => send({ action: 'interval', value: Number(event.target.value) });
load();
setInterval(load, 30000);
