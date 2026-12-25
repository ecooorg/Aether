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

// The short name of an idea; the long text stays in the repository.
function title(agent, idea) {
  if (idea.title) return idea.title;
  const part = PARTS[agent][idea.component]?.[1] || 'a change';
  if (!idea.from && !String(idea.id || '').startsWith('inj-')) return `Own idea: ${part}`;
  const words = String(idea.text || part).replace(/^Ready-made code[^:]*: /, '').split(/[.;,:]/)[0].split(/\s+/);
  return words.length > 7 ? `${words.slice(0, 7).join(' ')}…` : words.join(' ');
}

const el = (tag, text, attrs = {}) => {
  const node = document.createElement(tag);
  if (text !== undefined && text !== null) node.textContent = text;
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  return node;
};
const when = (iso) => new Date(iso).toLocaleString('en-GB', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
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
  const outside = rounds.filter((r) => r.source === 'outside');
  const extra = outside.length ? ` · outside ideas: ${outside.length}, kept: ${outside.filter((r) => r.outcome === 'accepted').length}` : '';
  const ready = rounds.filter((r) => r.source === 'injected');
  const injected = ready.length ? ` · ready-made code: ${ready.length}, kept: ${ready.filter((r) => r.outcome === 'accepted').length}` : '';
  return `${skills}attempts: ${rounds.length}, kept: ${kept}${extra}${injected}`;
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

// Every listed attempt of one agent as a square, oldest first.
const tone = (r) => (r.outcome === 'accepted' ? 'better' : r.outcome === 'rejected' ? 'discarded' : r.outcome === 'no_effect' || r.outcome === 'stopped' ? 'same' : 'worse');
function squaresOf(name) {
  const mine = (data.state?.rounds || []).filter((r) => r.agent === name).slice(0, 40).reverse();
  const squares = el('div', null, { class: 'squares' });
  if (!mine.length) return el('p', 'None yet.', { class: 'muted' });
  squares.append(...mine.map((r) => el('i', '', { class: tone(r), title: `${when(r.ended)}: ${result(r)}` })));
  return squares;
}

function legend() {
  const key = el('p', null, { class: 'muted key' });
  for (const [kind, text] of [['better', 'kept'], ['discarded', 'not better'], ['same', 'changed nothing or stopped'], ['worse', 'broke before a verdict or undone']]) {
    const item = el('span');
    item.append(el('i', '', { class: kind }), ` ${text}`);
    key.append(item);
  }
  return key;
}

// One line per skill: the copy's score, and the original's where it differs.
function skillList(name) {
  const rows = measured(name);
  if (!rows.length) return el('p', 'Not measured yet. Press "Measure now".', { class: 'muted' });
  const list = el('ul', null, { class: 'list skills' });
  for (const [part, c] of rows) {
    const [, short, kind] = PARTS[name][part];
    const item = el('li', null, { class: 'compare' });
    const moved = c.candidate !== c.baseline ? ` (was ${score(c.baseline, kind)})` : '';
    item.append(el('span', short), meter(Math.abs(c.candidate), c.verdict), el('b', `${score(c.candidate, kind)}${moved}`));
    list.append(item);
  }
  const box = el('div');
  const errors = rows.some(([p]) => PARTS[name][p][2] === 'error') ? ' · error: less is better' : '';
  box.append(list, el('p', `Against the original: green better, red worse · ${when(data.state.compares.at(-1).at)}${errors}`, { class: 'muted' }));
  return box;
}

const openRounds = () => ['genesis', 'reverse'].filter((n) => data.state?.agents?.[n]?.round);

// What one agent is doing: the steps of its open attempt, or how long until the next one.
function nowOf(name) {
  const { control, state, now } = data;
  const round = state?.agents?.[name]?.round;
  const box = el('div');
  if (round) {
    const at = STEP_OF[round.phase];
    const bar = el('div', null, { class: 'steps' });
    bar.append(...STEPS.map((step, i) => el('span', step, { class: i < at ? 'done' : i === at ? 'now' : '' })));
    box.append(el('p', `${round.idea ? title(name, round.idea) : 'Working on an attempt'} · ${minutes(round.started)} min`, { class: 'lead' }), bar);
    if (round.run) box.append(el('a', 'Open the running step', { href: round.run.url, target: '_blank', rel: 'noopener' }));
    return box;
  }
  const active = control.mode === 'running' && Date.parse(control.until || 0) > Date.parse(now);
  if (!active || control.agents?.[name] === false) {
    box.append(el('p', 'Waiting: no attempt is planned.', { class: 'muted' }));
    return box;
  }
  const every = (control.interval_min || 60) * 60e3;
  const at = (state?.agents?.[name]?.last_start || 0) + every;
  const passed = Math.floor(20 * (1 - (at - Date.parse(now)) / every)) / 20; // steps of 5% keep the page calm
  const next = at <= Date.parse(now) ? 'within a minute' : `at ${when(new Date(at).toISOString())}`;
  const slot = state?.agents?.[name] || {};
  const waiting = (slot.outside?.queue || []).find((row) => !(slot.used || []).includes(row.id));
  const what = waiting && (slot.outside_streak ?? 0) < 3 ? title(name, waiting) : 'its own idea';
  box.append(el('p', `Next ${next}: ${what}`, { class: 'lead' }), meter(passed, 'wait'));
  return box;
}

// Independence: what the agent's own ideas have achieved, without any outside help.
function ownOf(name) {
  const judged = (data.state?.rounds || []).filter((r) => r.agent === name && (r.source || 'own') === 'own'
    && Object.keys(r.components || {}).length);
  if (!judged.length) return el('p', 'No own idea has been judged yet.', { class: 'muted' });
  const moved = judged.filter((r) => Object.values(r.components).some((c) => c.gain)).length;
  const kept = judged.filter((r) => r.outcome === 'accepted').length;
  const tokens = Math.round(judged.reduce((sum, r) => sum + (r.tokens || 0), 0) / judged.length);
  return el('p', `Own ideas: ${judged.length} judged, ${moved} moved a score, ${kept} kept · ${tokens} model tokens each`, { class: 'muted' });
}

function agentCard(name) {
  const { control, state } = data;
  const slot = state?.agents?.[name] || {};
  const on = control.agents?.[name] !== false;
  const asked = control.requests?.one_round?.[name];
  const queued = !slot.round && asked && asked !== state?.handled?.[`one_${name}`];
  const head = el('div', null, { class: 'head' });
  head.append(el('h2', NAMES[name]), el('span', on ? 'on' : 'switched off', { class: `badge ${on ? 'better' : 'worse'}` }));
  const row = el('div', null, { class: 'controls' });
  row.append(
    button(queued ? 'Starting…' : 'One attempt', { action: 'one_round', agent: name }, null, !!slot.round || queued),
    button('Cancel attempt', { action: 'cancel_attempt', agent: name }, `Cancel the running attempt of ${NAMES[name]}?`, !slot.round || slot.round.phase === 'promote_run'),
    button(on ? 'Switch off' : 'Switch on', { action: 'agent', agent: name, value: !on }),
    button('Undo last change', { action: 'rollback', agent: name }, `Undo the last kept change of ${NAMES[name]}?`, !slot.last_promotion || !!slot.round),
  );
  const last = (state?.rounds || []).find((r) => r.agent === name);
  const before = el('p', last ? `Last: ${result(last)}` : 'No attempts yet.', { class: last?.outcome === 'accepted' ? 'lead good' : 'lead' });
  return [head, nowOf(name), before, row, squaresOf(name), el('h3', 'Queue'), queueList(name), el('h3', 'Skills of the copy'), skillList(name), ownOf(name), outsideBlock(name)];
}

// Waiting ideas by name only, in the order they will be tried.
function queueList(name) {
  const { control, state } = data;
  const queue = state?.agents?.[name]?.outside?.queue || [];
  if (!queue.length) return el('p', 'No outside ideas are waiting.', { class: 'muted' });
  const asked = control.requests?.outside?.[name];
  const sending = asked && asked.at !== state?.handled?.[`outside_${name}`];
  const list = el('ol', null, { class: 'queue' });
  for (const idea of queue) {
    const item = el('li');
    const remove = button('✕', { action: 'drop_idea', agent: name, value: idea.id }, `Remove "${title(name, idea)}" from the queue?`, sending);
    remove.setAttribute('aria-label', 'Remove');
    const text = el('span', title(name, idea));
    if (idea.id.startsWith('inj-')) text.append(' ', el('span', 'ready code', { class: 'badge' }));
    item.append(text, remove);
    list.append(item);
  }
  return list;
}

// Asking an outside model for ideas.
function outsideBlock(name) {
  const { control, state } = data;
  const slot = state?.agents?.[name] || {};
  const outside = slot.outside || { queue: [] };
  const asked = control.requests?.outside?.[name];
  const sending = asked && asked.at !== state?.handled?.[`outside_${name}`];
  const box = el('div');
  const row = el('div', null, { class: 'controls' });
  row.append(
    button('Ask Gemini', { action: 'ask_outside', agent: name, value: 'gemini' }, null, sending),
    button('Ask in chat', { action: 'ask_outside', agent: name, value: 'chat' }, null, sending || outside.open),
  );
  if (outside.brief) {
    const copy = el('button', 'Copy brief', { type: 'button' });
    copy.dataset.brief = name;
    row.append(copy);
  }
  box.append(row);
  if (sending) box.append(el('p', 'Sending your request…', { class: 'muted' }));
  if (outside.open) box.append(el('p', 'A request for ideas is open. Write anything to your assistant in chat and it answers it, or use "Copy brief" with another model.', { class: 'muted' }));
  return box;
}

// Copy works on the tap itself; the brief is read from the latest report.
document.addEventListener('click', async (event) => {
  const name = event.target.dataset?.brief;
  if (!name) return;
  try {
    await navigator.clipboard.writeText(data.state.agents[name].outside.brief);
    alert('Brief copied. Paste it into a chat with a model, then paste the answer into the box below.');
  } catch {
    alert('The browser did not allow copying.');
  }
});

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
  if (kind === 'share' && c.candidate < c.baseline / 2) return 'broke it, discarded';
  return 'made it worse, discarded';
}

// Every skill whose score the attempt moved.
function moved(r) {
  const rows = Object.entries(PARTS[r.agent]).filter(([p]) => r.components?.[p]);
  if (!rows.length) return null;
  const changed = rows.filter(([p]) => r.components[p].candidate !== r.components[p].baseline);
  if (!changed.length) return el('p', 'No score moved.', { class: 'muted' });
  const list = el('ul', null, { class: 'moved' });
  for (const [part, [, short, kind]] of changed) {
    const c = r.components[part];
    list.append(el('li', `${short}: ${score(c.baseline, kind)} → ${score(c.candidate, kind)} (${VERDICTS[c.verdict]})`));
  }
  return list;
}

function attempt(r) {
  const item = el('div', null, { class: 'attempt' });
  const head = el('div');
  const part = PARTS[r.agent][r.idea?.component]?.[1] || 'a change';
  head.append(el('span', r.outcome === 'accepted' ? '✓ ' : '✕ ', { class: r.outcome === 'accepted' ? 'good' : 'bad' }),
    el('b', `${part}${({ outside: ' · outside idea', injected: ' · ready-made code' })[r.source] || ''}`), el('span', ` · ${when(r.ended)}`, { class: 'muted' }));
  item.append(head, el('div', result(r), { class: r.outcome === 'accepted' ? 'good' : 'bad' }));
  if (r.idea) item.append(el('p', title(r.agent, r.idea)));
  const scores = moved(r);
  if (scores) item.append(scores);
  if (r.reason && r.outcome !== 'rejected') item.append(el('p', `Reason: ${r.reason}`, { class: 'muted' }));
  if (r.files?.length) item.append(el('p', `Changed files: ${r.files.join(', ')}`, { class: 'muted' }));
  if (r.intake) item.append(el('a', 'Open the code run', { href: `https://github.com/ecooorg/Aether_${NAMES[r.agent]}/actions/runs/${r.intake}`, target: '_blank', rel: 'noopener' }));
  return item;
}

function runItem(run) {
  const item = el('li', null, { class: 'head' });
  const text = el('div');
  text.append(el('a', `${run.repo.replace('Aether_', '')}: ${run.name}`, { href: run.url, target: '_blank', rel: 'noopener' }),
    el('span', ` — ${run.status === 'in_progress' ? 'running' : 'waiting'}, ${minutes(run.since)} min`, { class: 'muted' }));
  item.append(text);
  if (run.id) item.append(button('Cancel run', { action: 'cancel_run', value: { repo: run.repo, id: run.id } }, `Cancel "${run.name}" in ${run.repo}?`));
  return item;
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
  for (const run of state?.running || []) {
    if (run.status !== 'in_progress' && minutes(run.since) > 60) {
      found.push(`${run.repo.replace('Aether_', '')}: "${run.name}" has been waiting for ${minutes(run.since)} min. You can cancel it under "Running on GitHub".`);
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
  put('hint', running ? `It works by itself and ends ${when(control.until)}.` : paused ? 'Press Resume to continue.' : 'Press Start to run for 72 hours.');
  $('progress').hidden = idle || left <= 0;
  if (!$('progress').hidden) $('progress').firstElementChild.style.width = `${Math.min(100, 100 - left / (72 * 36e3))}%`;
  const show = { '[data-action="start"]:not(#restart)': idle, '[data-action="resume"]': paused, '[data-action="pause"]': running, '[data-action="stop"]': !idle || openRounds().length > 0, '#restart': running };
  for (const [selector, visible] of Object.entries(show)) document.querySelector(selector).hidden = !visible;
  put('interval', ...[[30, '30 min'], [60, '1 hour'], [120, '2 hours'], [240, '4 hours']].map(([value, text]) => {
    const node = button(text, { action: 'interval', value });
    if (value === (control.interval_min || 60)) node.className = 'primary';
    return node;
  }));
}

const PRESSED = { ask_outside: 'ask for outside ideas', add_ideas: 'add pasted ideas', drop_idea: 'remove an idea', one_round: 'one attempt', compare: 'measure now', cancel_attempt: 'cancel attempt', cancel_run: 'cancel run' };

function render() {
  const { control, state } = data;
  put('verdict', verdictLine());
  put('facts', factsLine());
  put('scoremap', scoreMap());
  put('substatus', state?.tick_at ? `Last report from the loop: ${when(state.tick_at)}` : 'Waiting for the first report');
  const bad = problems();
  $('attention').hidden = !bad.length;
  put('problems', ...bad.map((text) => el('li', text)));
  renderStatus();
  for (const name of ['genesis', 'reverse']) put(`card-${name}`, ...agentCard(name));
  const rounds = state?.rounds || [];
  const kept = rounds.filter((r) => r.outcome === 'accepted');
  $('kept-box').hidden = !kept.length;
  for (const name of ['genesis', 'reverse']) {
    const mine = kept.filter((r) => r.agent === name);
    put(`kept-${name}`, ...(mine.length ? mine.map((r) => el('li', `${when(r.ended)} · ${result(r)}`)) : [el('li', 'None yet.', { class: 'muted' })]));
  }
  put('history', legend());
  for (const name of ['genesis', 'reverse']) {
    const mine = rounds.filter((r) => r.agent === name);
    put(`rounds-${name}`, ...(mine.length ? mine.slice(0, 10).map(attempt) : [el('p', 'No attempts yet.', { class: 'muted' })]),
      ...(mine.length > 10 ? [el('p', `The newest 10 of ${mine.length} are shown; all are kept in Aether-data, lab/twin-history.`, { class: 'muted' })] : []));
  }
  // a run of an agent's repository, or a Lab run named after it, is that agent's; the rest serves both
  const runs = state?.running || [];
  const owner = (run) => ['genesis', 'reverse'].find((n) => `${run.repo} ${run.title || ''}`.toLowerCase().includes(n)) || 'shared';
  for (const name of ['genesis', 'reverse', 'shared']) {
    const mine = runs.filter((r) => owner(r) === name);
    if (name === 'shared') $('shared-box').hidden = !mine.length;
    put(`runs-${name}`, ...(mine.length ? mine.map(runItem) : [el('li', 'Nothing is running.', { class: 'muted' })]));
  }
  const tokens = rounds.reduce((s, r) => s + (r.tokens || 0), 0);
  put('totals', `Model tokens used by these attempts: ${tokens.toLocaleString('en-GB')}`);
  const events = [
    ...(state?.events || []),
    ...(control.history || []).map((h) => ({ at: h.at, text: `you pressed: ${PRESSED[h.action] || h.action}${h.agent ? ` (${NAMES[h.agent]})` : ''}` })),
  ].sort((a, b) => b.at.localeCompare(a.at)).slice(0, 25);
  // a line that names one agent goes to its column; the rest serves both
  const about = (e) => ['genesis', 'reverse'].filter((n) => e.text.toLowerCase().includes(n));
  const line = (e) => el('li', `${when(e.at)} — ${e.text.replace(/: round \w+ /, ': attempt ').replace('no_candidate', 'no usable code').replace('no_effect', 'changed nothing')}`);
  for (const name of ['genesis', 'reverse', 'shared']) {
    const mine = events.filter((e) => (about(e).length === 1 ? about(e)[0] : 'shared') === name);
    put(`events-${name}`, ...(mine.length || name === 'shared' ? mine.map(line) : [el('li', 'Nothing yet.')]));
  }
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
for (const node of document.querySelectorAll('[data-paste]')) {
  node.onclick = async () => {
    const box = $(`paste-${node.dataset.paste}`);
    if (!box.value.trim()) return;
    await send({ action: 'add_ideas', agent: node.dataset.paste, value: box.value });
    if (data.control.requests?.outside?.[node.dataset.paste]?.text === box.value.trim()) box.value = '';
  };
}
load();
setInterval(load, 30000);
