// The owner's view of the agent Aether: is it getting better, what does it do now, and the buttons.
import { readable } from './readable.js';

const $ = (id) => document.getElementById(id);
const SETS = { 'tuning-a': 2969, 'tuning-b': 2834, 'tuning-c': 2931, probe: 2000, final: 8914 };
const PART = { 'tuning-a': 'main test', 'tuning-b': 'confirmation', 'tuning-c': 'reserve test', final: 'final test', probe: 'practice' };
const HALVES = {
  genesis: ['Genesis', 'finds the rules: how is it done, and what does it teach?'],
  reverse: ['Reverse', 'chooses and checks: what is worth studying, and is it true?'],
};
const MEASURES = {
  matches: ['sequences solved', (v) => v.toFixed(0), 1],
  forecast_skill: ['skill of foretelling success', (v) => v.toFixed(2), 1],
  false_share: ['share of wrong answers', (v) => `${(v * 100).toFixed(1)}%`, -1],
  learning_per_step: ['learning per step', (v) => v.toPrecision(3), 1],
  question_value: ['value of its questions', (v) => v.toPrecision(3), 1],
};
const DRIVES = [
  ['Curiosity', 'goes where it is learning most'],
  ['Boredom', 'has stopped learning and looks for something unfamiliar'],
  ['Tension', 'its forecasts were wrong, so it checks itself'],
  ['Energy', 'steps left for long searches'],
];
const STEPS = { prepare: 'getting ready', run: 'working', verify: 'its answers are being checked', archive: 'saving', waiting: 'waiting for a free machine' };

const el = (tag, text, attrs = {}) => {
  const node = document.createElement(tag);
  if (text !== undefined && text !== null) node.textContent = text;
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  return node;
};
const number = (value) => value.toLocaleString('en-GB');
const when = (iso) => new Date(iso).toLocaleString('en-GB', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });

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
let ladder = null;

async function send(body) {
  const r = await fetch('/api/world', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const made = await r.json().catch(() => ({}));
  if (!r.ok) return alert(made.error || `Error ${r.status}`);
  data.control = made.control;
  render();
}

function meter(share, kind = '') {
  const bar = el('div', null, { class: `bar ${kind}`, 'aria-hidden': 'true' });
  const fill = el('i');
  fill.style.width = `${(Math.min(1, Math.max(0, share)) * 100).toFixed(1)}%`;
  bar.append(fill);
  return bar;
}

const won = (measure) => (data.state?.comparisons || []).find((c) => c.verdict === 'won' && c.measure === measure && c.set === 'tuning-a');

function verdict() {
  const best = won('matches');
  if (!best) return 'Aether is not better than a plain search yet';
  const gain = Math.round((best.challenger / best.champion - 1) * 100);
  return `Aether became better: it solves ${gain}% more unseen sequences than its version before`;
}

function facts() {
  const { state } = data;
  const best = won('matches');
  const parts = [];
  if (best) parts.push(`${best.champion.toFixed(0)} → ${best.challenger.toFixed(0)} of ${number(SETS[best.set])} test sequences`);
  parts.push(`${number(state?.solved || 0)} rules found in practice`, `${state?.sessions?.at(-1)?.number || 0} sessions so far`);
  return parts.join(' · ');
}

// What the owner asked for and the loop has not acted on yet.
function waiting() {
  const { control, state } = data;
  if (control.stop && control.stop !== state?.stopped) return 'stop';
  const { series } = control;
  if (series && series.at > (control.stop || '') && series.at !== state?.series?.at) return 'start';
  return null;
}

const busy = () => !!data.state?.series && !data.state.series.over && !data.state.error;

function renderState() {
  const { state } = data;
  const asked = waiting();
  const { series, run, comparing, error } = state || {};
  const active = busy() || run || comparing;
  put('status', asked === 'stop' ? 'Stopping…' : asked === 'start' ? 'Starting…' : error ? 'Stopped by a problem' : active ? 'Running' : 'Stopped');
  const next = (state?.sessions?.at(-1)?.number || 0) + 1;
  const lines = [];
  if (run) lines.push(`Session ${next}: ${STEPS[run.step] || run.step}. Its goals are drawn at random among the sequences it has tried least, which is a fair measure of what it can do.`);
  else if (busy()) lines.push('Taking over the results of the last session.');
  if (comparing) lines.push(`Testing a new version against the current one: ${comparing.title.replace('world-compare ', '')}.`);
  if (!lines.length) lines.push(asked ? 'This takes up to a minute.' : 'Nothing is running. Press a button to let it practise.');
  put('now', lines.join(' '));
  const bars = [];
  if (series && !series.over && !error) bars.push(el('p', `${series.done} of ${series.count} sessions done`, { class: 'muted' }), meter(series.done / series.count));
  if (comparing) bars.push(el('p', `Test: ${comparing.done} of ${comparing.total} parts done`, { class: 'muted' }), meter(comparing.done / Math.max(1, comparing.total)));
  put('progress', ...bars);
  const buttons = [[1, 'One session'], [10, '10 sessions'], [25, '25 sessions']].map(([value, text]) => {
    const node = el('button', text, { type: 'button', class: value === 10 ? 'primary' : '' });
    node.disabled = busy() || !!run || !!asked;
    node.onclick = () => send({ action: 'start', value });
    return node;
  });
  const stop = el('button', 'Stop', { type: 'button', class: 'danger' });
  stop.disabled = !(active || asked === 'start') || asked === 'stop';
  stop.onclick = () => { if (confirm('Stop now? A running session or test is cancelled; nothing already learned is lost.')) send({ action: 'stop' }); };
  put('buttons', ...buttons, stop);
  put('report', state?.tick_at ? `Last sign of life: ${when(state.tick_at)}` : 'Waiting for the first report');
}

function curve(sessions) {
  const rows = sessions.filter((s) => s.goals > 0).slice(-100);
  if (rows.length < 2) return el('p', 'Two sessions are needed for a curve.', { class: 'muted' });
  const [width, height, left, right, top, bottom] = [720, 200, 44, 56, 14, 30];
  const values = rows.map((s) => (100 * s.solved) / s.goals);
  const most = Math.max(2, Math.ceil(Math.max(...values) / 2) * 2);
  const x = (k) => left + (k * (width - left - right)) / (rows.length - 1);
  const y = (v) => top + (1 - v / most) * (height - top - bottom);
  const make = (tag, attrs, text) => {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    if (text) node.textContent = text;
    return node;
  };
  const svg = make('svg', { viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-label': `Share solved, session ${rows[0].number} to ${rows.at(-1).number}: from ${values[0].toFixed(1)} to ${values.at(-1).toFixed(1)} percent` });
  for (const share of [0, 0.5, 1]) {
    const at = y(most * share);
    svg.append(make('line', { x1: left, x2: width - right, y1: at, y2: at, class: 'gridline' }), make('text', { x: left - 8, y: at + 4, 'text-anchor': 'end' }, `${most * share}%`));
  }
  svg.append(make('polyline', { points: values.map((v, k) => `${x(k).toFixed(1)},${y(v).toFixed(1)}`).join(' '), class: 'line' }));
  values.forEach((v, k) => {
    const dot = make('circle', { cx: x(k), cy: y(v), r: rows.length > 40 ? 2 : 4, class: 'dot' });
    dot.append(make('title', {}, `Session ${rows[k].number}: ${v.toFixed(1)}% of ${number(rows[k].goals)} goals`));
    svg.append(dot);
  });
  svg.append(make('text', { x: x(rows.length - 1) + 10, y: y(values.at(-1)) + 4, class: 'last' }, `${values.at(-1).toFixed(1)}%`));
  svg.append(make('text', { x: left, y: height - 8 }, `session ${rows[0].number}`), make('text', { x: width - right, y: height - 8, 'text-anchor': 'end' }, `session ${rows.at(-1).number}`));
  return svg;
}

function ago(iso) {
  const minutes = Math.max(0, Math.round((Date.parse(data.now) - Date.parse(iso)) / 60e3));
  if (minutes < 60) return `${minutes} min ago`;
  return minutes < 48 * 60 ? `${Math.round(minutes / 60)} h ago` : `${Math.round(minutes / 1440)} days ago`;
}

// How far the building of the agent is; written by the assistant into AETHER_PROGRESS.json.
function phase() {
  const now = data.state?.progress;
  if (!now) return [el('h2', 'Current phase'), el('p', 'No data yet.', { class: 'muted' })];
  const count = (state) => now.steps.filter((s) => s.state === state).length;
  const done = count('done');
  const open = now.steps.length - count('dropped');
  const head = el('div', null, { class: 'head' });
  head.append(el('h2', `Phase ${now.phase}: ${now.title}`), el('span', `${done} of ${open} steps done · ${count('later')} still to come`, { class: 'badge' }));
  const phases = (now.overview || []).map((p) => row(PHASES[p.state], `Phase ${p.phase}: ${p.title}`, p.text));
  const past = [...now.past].reverse().map((p) => el('p', `Phase ${p.phase} ✓ ${p.text}`, { class: 'muted' }));
  const ahead = (now.ahead || []).map((step) => row(step.state, `${step.id} ${step.title}`, step.text, step));
  return [
    ...(phases.length ? [el('h2', 'All phases'), plan(phases)] : []),
    head, meter(done / open), plan(now.steps.map((step) => row(step.state, `${step.id} ${step.title}`, step.text, step, now.updated))),
    ...(ahead.length ? [el('h2', 'Parallel work written ahead'), el('p', 'Code is ready early; these steps do not count yet.', { class: 'muted' }), plan(ahead)] : []),
    ...past,
  ];
}

const PHASES = { finished: 'done', progress: 'now', ahead: 'written', not_started: 'next' };
const MARKS = { done: ['✓', 'Finished'], dropped: ['✕', 'Dropped'], now: ['●', 'In progress'], next: ['○', 'In progress'], later: ['↻', 'Not yet'], written: ['✎', 'Written ahead'], progress: ['●', 'In progress'] };

function plan(rows) {
  const list = el('ul', null, { class: 'plan' });
  list.append(...rows);
  return list;
}

// One line of the plan: state in words, title, note and, under it, the subtasks.
function row(state, title, note, step = {}, updated) {
  const [mark, word] = MARKS[state];
  const item = el('li', null, { class: state });
  const text = el('div');
  text.append(el('b', title), el('em', word));
  if (note) {
    const more = el('span', note);
    if (state === 'now' && updated) more.append(` · updated ${ago(updated)}`);
    text.append(more);
  }
  if (step.sub) text.append(plan(step.sub.map((x) => row(x.state, x.text))));
  item.append(el('i', mark, { 'aria-hidden': 'true' }), text);
  if (step.evidence) item.append(el('a', 'proof', { href: step.evidence, target: '_blank', rel: 'noopener' }));
  return item;
}

function half(name) {
  const [title, role] = HALVES[name];
  const now = data.state?.halves?.[name];
  const nodes = [el('h3', title), el('p', role, { class: 'muted' })];
  if (!now) return [...nodes, el('p', 'No data yet.')];
  nodes.push(el('p', `Version ${now.version} in use`, { class: 'lead' }), el('p', now.note));
  nodes.push(el('p', now.challenger ? 'A new version is waiting for its test.' : 'No new version is waiting.', { class: 'muted' }));
  return nodes;
}

function comparison(row) {
  const [name, text, better] = MEASURES[row.measure];
  const box = el('div', null, { class: 'attempt' });
  const head = el('div', null, { class: 'head' });
  const verdicts = { won: ['new version is better', 'better'], lost: ['not better, discarded', 'rejected'], inconclusive: ['not clear', ''] };
  const [label, tone] = verdicts[row.verdict] || ['not finished', ''];
  head.append(el('b', row.question), el('span', label, { class: `badge ${tone}` }));
  box.append(head, el('p', `${HALVES[row.half][0]} · ${PART[row.set]} · ${row.id}`, { class: 'muted' }));
  if (row.champion !== null) {
    const most = Math.max(Math.abs(row.champion), Math.abs(row.challenger), 1e-9);
    const good = better * (row.challenger - row.champion) > 0;
    for (const [who, value, kind] of [['before', row.champion, 'original'], ['new', row.challenger, good ? 'better' : 'worse']]) {
      const line = el('div', null, { class: 'compare' });
      line.append(el('span', who), meter(value / most, kind), el('b', text(value)));
      box.append(line);
    }
    box.append(el('p', `${name}${better < 0 ? ', less is better' : ''}`, { class: 'muted' }));
  }
  if (row.lesson) box.append(el('p', row.lesson));
  return box;
}

function finding({ id, program }) {
  const item = el('li');
  let text = program;
  try { text = readable(program); } catch { /* a form this page does not know is shown as it is */ }
  item.append(el('span', text, { class: 'formula', translate: 'no' }), el('a', id, { href: `https://oeis.org/${id}`, target: '_blank', rel: 'noopener' }));
  return item;
}

function steps() {
  if (!ladder) return [el('p', 'No data.')];
  const list = el('ol', null, { class: 'ladder' });
  ladder.levels.forEach(({ name, text }, k) => {
    const item = el('li', null, { class: k <= ladder.passed ? 'done' : k === ladder.passed + 1 ? 'next' : '' });
    item.append(el('b', name), el('span', text));
    list.append(item);
  });
  return [list, el('p', ladder.next, { class: 'muted' })];
}

function render() {
  const { control, state } = data;
  put('verdict', verdict());
  put('facts', facts());
  const question = state?.progress?.question;
  $('attention').hidden = !state?.error && !question;
  put('problem', [state?.error && `${state.error.text}. No session starts by itself until you press a button.`, question].filter(Boolean).join(' '));
  renderState();
  put('phase', ...phase());
  put('curve', curve(state?.sessions || []));
  for (const name of Object.keys(HALVES)) put(name, ...half(name));
  const tests = state?.comparisons || [];
  put('comparisons', ...(tests.length ? tests.slice(0, 3).map(comparison) : [el('p', 'No tests yet.', { class: 'muted' })]));
  put('drives-note', 'These four values will decide what it does next. They are built in phase 3; until then its goals are drawn at random.');
  put('drives', ...DRIVES.map(([name, text]) => {
    const line = el('div', null, { class: 'compare drive' });
    line.append(el('b', name), meter(0), el('span', text));
    return line;
  }));
  put('findings', ...(state?.findings?.length ? state.findings.map(finding) : [el('li', 'None yet.')]));
  put('ladder', ...steps());
  const pressed = { start: 'You started', stop: 'You pressed Stop' };
  const events = [
    ...(state?.events || []),
    ...(control.history || []).map((h) => ({ at: h.at, text: `${pressed[h.action]}${h.value ? ` ${h.value === 1 ? 'one session' : `${h.value} sessions`}` : ''}` })),
  ].sort((a, b) => b.at.localeCompare(a.at)).slice(0, 5);
  put('events', ...(events.length ? events.map((e) => el('li', `${when(e.at)} — ${e.text}`)) : [el('li', 'Nothing yet.')]));
}

async function load() {
  const r = await fetch('/api/world', { cache: 'no-store' }).catch(() => null);
  if (r?.status === 401) {
    $('verdict').textContent = 'Aether';
    $('signin').hidden = false;
    $('panel').hidden = true;
    return;
  }
  if (!r?.ok) {
    if (!data) $('verdict').textContent = 'No connection. Trying again…';
    return;
  }
  data = await r.json();
  ladder ||= await fetch('./ladder.json').then((l) => l.json()).catch(() => null);
  $('signin').hidden = true;
  $('panel').hidden = false;
  render();
}

load();
setInterval(() => { if (!document.hidden) load(); }, 15_000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) load(); });
