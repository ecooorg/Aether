// The owner's view of Aether: progress, standstill or regress, what runs now, what needs a decision, and the buttons.
// Every number is measured and arrives by itself; nothing on this page waits for somebody to write it down.
import { readable } from './readable.js';
import { growth, SILENT, verdict } from './verdict.js';

const $ = (id) => document.getElementById(id);
const STEPS = { prepare: 'getting ready', run: 'working', verify: 'its answers are being checked', archive: 'saving', waiting: 'waiting for a free machine' };
const WORDS = { progress: '▲ PROGRESS', still: '■ STANDSTILL', regress: '▼ REGRESS', silent: '⚠ NO SIGNAL', unknown: '' };
const WORLDS = {
  sequences: ['Number sequences', 'the exam above'],
  blocks: ['Building blocks', 'a world made for the tournament: does the idea work at all?'],
  devices: ['Unknown devices', 'the agent may press buttons and see what happens'],
};
const GROWTH = { growing: '▲ growing', slowing: '△ slowing', flat: '■ stopped', falling: '▼ falling', unknown: '' };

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

const svgNode = (tag, attrs = {}, text) => {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (text) node.textContent = text;
  return node;
};
function ago(iso) {
  const minutes = Math.max(0, Math.round((Date.parse(data.now) - Date.parse(iso)) / 60e3));
  if (minutes < 60) return `${minutes} min ago`;
  return minutes < 48 * 60 ? `${Math.round(minutes / 60)} h ago` : `${Math.round(minutes / 1440)} days ago`;
}

const board = () => data.state?.scoreboard || { rows: 2000, marks: [], points: [], rounds: [] };
const judged = () => verdict(board().points, Date.parse(data.now), data.state?.tick_at);
const newest = (who) => board().points.filter((p) => (who === 'champion') === (p.who === 'champion')).at(-1);

// What the owner asked for and the loop has not acted on yet.
function waiting() {
  const { control, state } = data;
  if (control.stop && control.stop !== state?.stopped) return 'stop';
  const { series, round } = control;
  if (round && round.at > (control.stop || '') && round.at !== state?.rounded) return 'round';
  if (series && series.at > (control.stop || '') && series.at !== state?.series?.at) return 'start';
  return null;
}

const busy = () => !!data.state?.series && !data.state.series.over && !data.state.error;

const roundName = (label) => label.replace('-', ' ');

function renderTop() {
  const { state } = data;
  const now = judged();
  $('top').dataset.state = now.state;
  put('word', WORDS[now.state]);
  const running = state?.tournament ? ` ${state.tournament.total} lives of new prototypes are running now to change that.` : '';
  const said = {
    progress: () => `New record: ${Math.round(now.record.right)} right answers by ${now.record.who}, ${ago(now.record.at)}`,
    still: () => `No measurable gain since ${new Date(now.since).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })}: ${Math.round(now.last.right)} right, the best is ${Math.round(now.best.right)}.${running}`,
    regress: () => `The champion fell to ${Math.round(newest('champion').right)} right answers; its best was ${Math.round(Math.max(...board().points.filter((p) => p.who === 'champion').map((p) => p.right)))}`,
    silent: () => `The scheduler has been silent since ${when(state.tick_at)}; the numbers below may be old`,
    unknown: () => 'Nothing has been measured yet',
  };
  put('verdict', said[now.state]());
  put('facts', 'A gain counts only when it is larger than chance (5%). A record keeps the word “progress” for two days.');
  const { rows, marks, rounds } = board();
  const tile = (value, name, note) => { const box = el('div', null, { class: 'tile' }); box.append(el('b', value), el('span', name), el('em', note)); return box; };
  const share = (v) => `${((100 * v) / rows).toFixed(1)}% of ${number(rows)}`;
  const ideas = (list) => new Set(list.map((r) => r.name)).size;
  const [mine, best, last, top] = [newest('champion'), newest('other'), rounds.at(-1), marks.at(-1)];
  const real = last?.rows.filter((r) => r.name !== 'chance' && r.right);
  put('tiles',
    ...(mine ? [tile(Math.round(mine.right), 'Champion', share(mine.right))] : []),
    best ? tile(Math.round(best.right), 'Best new prototype', `${best.who} · ${share(best.right)}`) : tile('–', 'Best new prototype', 'its first round is not finished'),
    ...(top ? [tile(`≥ ${top.value}`, 'Could be solved', 'at least so many have a known short rule')] : []),
    real ? tile(`${ideas(real.filter((r) => r.stays))} of ${ideas(real)}`, 'Ideas that proved themselves', roundName(last.label)) : tile('–', 'Ideas that proved themselves', 'known after the round'));
}

function renderAttention() {
  const { state } = data;
  const nodes = [];
  if (state?.error) nodes.push(el('p', `${state.error.text}. Nothing starts by itself until you press a button.`));
  if (state?.progress?.question) nodes.push(el('p', state.progress.question));
  const { next } = state || {};
  const done = next && (board().rounds.some((r) => r.label === next.label) || state.tournament?.title === next.label);
  if (next && !done) {
    const go = el('button', `Start ${roundName(next.label)}`, { type: 'button', class: 'primary' });
    go.disabled = !!(state.tournament || state.asked || waiting());
    go.onclick = () => { if (confirm(`Start ${roundName(next.label)}: ${next.lives} lives, about ${next.hours} hours?`)) send({ action: 'round', value: next.label }); };
    const box = el('div', null, { class: 'controls' });
    box.append(go);
    nodes.push(el('p', next.title, { class: 'lead' }), el('p', `${next.why} ${next.lives} lives, about ${next.hours} hours.`), box);
  }
  $('attention').hidden = !nodes.length;
  put('problem', ...nodes);
}

function renderState() {
  const { state } = data;
  const asked = waiting();
  const { series, run, comparing, error, tournament } = state || {};
  const active = busy() || run || comparing || tournament || state?.asked;
  put('status', asked === 'stop' ? 'Stopping…' : asked || state?.asked ? 'Starting…' : active ? 'Running now' : 'Nothing is running');
  const nodes = [];
  if (tournament) {
    const { done, failed, total, left } = tournament;
    nodes.push(el('p', `Tournament, ${roundName(tournament.title)}: ${done} of ${total} lives finished${failed ? `, ${failed} failed` : ''}${left ? `, about ${left < 90 ? `${left} minutes` : `${(left / 60).toFixed(1)} hours`} left` : ''}`), meter((done + failed) / Math.max(1, total)));
    const link = el('a', 'on GitHub', { href: tournament.url, target: '_blank', rel: 'noopener' });
    const line = el('p', `Started ${ago(tournament.since)} · `, { class: 'muted' });
    line.append(link);
    nodes.push(line);
  }
  if (run) nodes.push(el('p', `Practice session of the champion: ${STEPS[run.step] || run.step}.`));
  if (series && !series.over && !error) nodes.push(el('p', `${series.done} of ${series.count} sessions done`, { class: 'muted' }), meter(series.done / series.count));
  if (comparing) nodes.push(el('p', `Test of a new version, ${comparing.title.replace('world-compare ', '')}: ${comparing.done} of ${comparing.total} parts done`), meter(comparing.done / Math.max(1, comparing.total)));
  if (!nodes.length) nodes.push(el('p', asked || state?.asked ? 'This takes up to two minutes.' : 'No round, session or test is under way.'));
  put('now', ...nodes);
  const stop = el('button', 'Stop everything', { type: 'button', class: 'danger' });
  stop.disabled = !(active || asked) || asked === 'stop';
  stop.onclick = () => { if (confirm('Stop now? A running round, session or test is cancelled. A cancelled round gives no result.')) send({ action: 'stop' }); };
  put('buttons', stop);
  const old = state?.tick_at && Date.parse(data.now) - Date.parse(state.tick_at) > SILENT;
  $('report').className = old ? 'stale' : 'muted';
  put('report', state?.tick_at ? `Data from ${ago(state.tick_at).replace(/^0 min ago/, 'just now')}. The page renews itself every 15 seconds; running work is read from GitHub every minute.` : 'Waiting for the first report');
}

// The exam over time, with what the languages could write as dashed lines.
function curve({ points, marks }) {
  if (!points.length) return el('p', 'No exam yet.', { class: 'muted' });
  const [width, height, left, right, top, bottom] = innerWidth < 640 ? [380, 260, 34, 14, 16, 44] : [720, 260, 40, 60, 16, 44];
  const most = Math.ceil((1.08 * Math.max(...points.map((p) => p.right), ...marks.map((m) => m.value))) / 100) * 100;
  const x = (k) => (points.length === 1 ? (left + width - right) / 2 : left + 20 + (k * (width - left - right - 40)) / (points.length - 1));
  const y = (v) => top + (1 - v / most) * (height - top - bottom);
  const svg = svgNode('svg', { viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-label': `Right answers: ${points.map((p) => `${when(p.at)} ${p.who} ${p.right}`).join('; ')}` });
  for (const v of [0, most]) svg.append(svgNode('line', { x1: left, x2: width - right, y1: y(v), y2: y(v), class: 'gridline' }), svgNode('text', { x: left - 8, y: y(v) + 4, 'text-anchor': 'end' }, String(v)));
  for (const m of marks) svg.append(svgNode('line', { x1: left, x2: width - right, y1: y(m.value), y2: y(m.value), class: 'mark' }), svgNode('text', { x: left + 6, y: y(m.value) - 6 }, `${width < 500 ? m.short : m.name}: ${m.value}`));
  svg.append(svgNode('polyline', { points: points.map((p, k) => `${x(k).toFixed(1)},${y(p.right).toFixed(1)}`).join(' '), class: 'line' }));
  const every = Math.ceil(points.length / (width < 500 ? 3 : 6));
  points.forEach((p, k) => {
    const dot = svgNode('circle', { cx: x(k), cy: y(p.right), r: 5, class: p.who === 'champion' ? 'dot' : 'dot other' });
    dot.append(svgNode('title', {}, `${when(p.at)} · ${p.who}: ${p.right} right${p.false === null ? '' : `, ${p.false} false`} (${p.note})`));
    svg.append(dot);
    if ((points.length - 1 - k) % every === 0) svg.append(svgNode('text', { x: x(k), y: y(p.right) + 20, 'text-anchor': 'middle', class: 'last' }, String(Math.round(p.right))), svgNode('text', { x: x(k), y: height - 22, 'text-anchor': k && k === points.length - 1 && p.who.length > 9 ? 'end' : 'middle' }, p.who === 'champion' ? 'Champion' : p.who), svgNode('text', { x: x(k), y: height - 6, 'text-anchor': 'middle' }, new Date(p.at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })));
  });
  return svg;
}

function spark(values) {
  const most = Math.max(...values, 1);
  const svg = svgNode('svg', { viewBox: '0 0 84 24', role: 'img', 'aria-label': `exams: ${values.join(', ')}` });
  svg.append(svgNode('polyline', { points: values.map((v, k) => `${3 + k * 19.5},${(21 - (18 * v) / most).toFixed(1)}`).join(' '), class: 'line' }), svgNode('title', {}, `Right answers after each quarter of a life: ${values.join(', ')}`));
  return svg;
}

// The newest finished round: did the experience help, does it still grow, how often is it wrong.
function renderRound() {
  const last = board().rounds.at(-1);
  if (!last) return put('round', el('p', 'The first round is not finished. Its table appears here by itself within minutes after the last life.', { class: 'muted' }));
  const nodes = [el('p', `Right answers in ${roundName(last.label)}, ${when(last.at)}, ${last.lives} lives of ${Math.round(last.life / 60)} minutes. Bold: it proved itself in all runs – its memory helps, its idea helps, and at most one answer in three is false.`, { class: 'muted' })];
  for (const [world, [name, note]] of Object.entries(WORLDS)) {
    const rows = last.rows.filter((r) => r.world === world).sort((a, b) => (b.right?.at(-1) ?? -1) - (a.right?.at(-1) ?? -1));
    if (!rows.length) continue;
    const table = el('table');
    const line = (cells, tag) => { const tr = el('tr'); for (const c of cells) { const td = el(tag); td.append(typeof c === 'object' ? c : document.createTextNode(c)); tr.append(td); } return tr; };
    table.append(line(['Idea', 'Start', 'End', 'Over its life', '', 'Without the idea', 'False'], 'th'));
    for (const r of rows) {
      const made = r.right ? line([`${r.stays ? '✓ ' : ''}${r.title}`, String(r.right[0]), String(r.right.at(-1)), spark(r.right), GROWTH[growth(r.right)], r.without === undefined ? '–' : String(r.without), String(r.false)], 'td') : line([r.title, '–', 'failed', '', '', '–', '–'], 'td');
      if (r.stays) made.className = 'in';
      table.append(made);
    }
    const box = el('div', null, { class: 'scroll' });
    box.append(table);
    nodes.push(el('h3', name), el('p', note, { class: 'muted' }), box);
  }
  put('round', ...nodes);
}

// The plan in short: what is under way or next, and the last finished steps. The whole list is in the register.
function phase() {
  const now = data.state?.progress;
  if (!now) return [el('h2', 'Plan'), el('p', 'No data yet.', { class: 'muted' })];
  const of = (...states) => now.steps.filter((s) => states.includes(s.state));
  const show = (step) => row(step.state, `${step.id} ${step.title}`, step.text, { evidence: step.evidence }, now.updated);
  const all = el('p', `${of('done').length} of ${now.steps.length - of('dropped').length} steps of phase ${now.phase} done · `, { class: 'muted' });
  all.append(el('a', 'whole plan', { href: 'https://github.com/ecooorg/Aether/blob/main/AETHER_EXECUTION_REGISTER.md', target: '_blank', rel: 'noopener' }));
  return [el('h2', 'Plan'), all, plan([...of('now', 'next'), ...of('done').slice(-2)].map(show))];
}

const MARKS = { done: ['✓', 'Finished'], dropped: ['✕', 'Dropped'], now: ['●', 'In progress'], next: ['○', 'Next'], later: ['↻', 'Not yet'], written: ['✎', 'Written ahead'], progress: ['●', 'In progress'] };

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

function finding({ id, program }) {
  const item = el('li');
  let text = program;
  try { text = readable(program); } catch { /* a form this page does not know is shown as it is */ }
  item.append(el('span', text, { class: 'formula', translate: 'no' }), el('a', id, { href: `https://oeis.org/${id}`, target: '_blank', rel: 'noopener' }));
  return item;
}


function renderChampion() {
  const { state } = data;
  const { genesis, reverse } = state?.halves || {};
  const nodes = [el('p', 'Paused by your decision while the prototypes compete: it is the yardstick and should not change.')];
  if (genesis && reverse) nodes.push(el('p', `Genesis version ${genesis.version}, Reverse version ${reverse.version} · ${number(state.solved || 0)} rules found in practice`, { class: 'muted' }));
  if (state?.findings?.length) {
    const list = el('ul', null, { class: 'list findings' });
    list.append(...state.findings.slice(0, 3).map(finding));
    nodes.push(el('p', 'Its latest rules:', { class: 'muted' }), list);
  }
  put('champion', ...nodes);
  put('practice', ...[[1, 'One session'], [10, '10 sessions']].map(([value, text]) => {
    const node = el('button', text, { type: 'button' });
    node.disabled = busy() || !!state?.run || !!waiting();
    node.onclick = () => { if (confirm(`The champion is paused as the yardstick. ${value === 1 ? 'A session changes' : 'Sessions change'} its memory. Start anyway?`)) send({ action: 'start', value }); };
    return node;
  }));
}

function render() {
  const { control, state } = data;
  renderTop();
  renderAttention();
  renderState();
  put('curve', curve(board()));
  renderRound();
  put('phase', ...phase());
  renderChampion();
  const pressed = { start: 'You started', round: 'You started', stop: 'You pressed Stop' };
  const what = (h) => (h.action === 'round' ? ` ${roundName(h.value)}` : h.value ? ` ${h.value === 1 ? 'one session' : `${h.value} sessions`}` : '');
  const events = [
    ...(state?.events || []),
    ...(control.history || []).map((h) => ({ at: h.at, text: `${pressed[h.action]}${what(h)}` })),
  ].sort((a, b) => b.at.localeCompare(a.at)).slice(0, 6);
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
  $('signin').hidden = true;
  $('panel').hidden = false;
  render();
}

load();
setInterval(() => { if (!document.hidden) load(); }, 15_000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) load(); });
