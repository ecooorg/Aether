// The owner's view of Aether: the goals and the progress to them, what needs a decision, what runs now, the next steps.
// Every number is measured and arrives by itself; nothing on this page waits for somebody to write it down.
import { SILENT, verdict } from './verdict.js';
import { gapLines, week } from './days.js';

const $ = (id) => document.getElementById(id);
const STEPS = { prepare: 'getting ready', run: 'working', verify: 'its answers are being checked', archive: 'saving', waiting: 'waiting for a free machine' };
const WORDS = { silent: '⚠ NO SIGNAL' };

const el = (tag, text, attrs = {}) => {
  const node = document.createElement(tag);
  if (text !== undefined && text !== null) node.textContent = text;
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  return node;
};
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

function ago(iso) {
  const minutes = Math.max(0, Math.round((Date.parse(data.now) - Date.parse(iso)) / 60e3));
  if (minutes < 60) return `${minutes} min ago`;
  return minutes < 48 * 60 ? `${Math.round(minutes / 60)} h ago` : `${Math.round(minutes / 1440)} days ago`;
}

const board = () => data.state?.scoreboard || { rows: 2000, marks: [], points: [], rounds: [] };
const judged = () => verdict(board().points, Date.parse(data.now), data.state?.tick_at);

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

// A banner stands at the top only when something is wrong.
function renderTop() {
  const silent = judged().state === 'silent';
  $('top').hidden = !silent;
  if (!silent) return;
  $('top').dataset.state = 'silent';
  put('word', WORDS.silent);
  put('verdict', `The scheduler has been silent since ${when(data.state.tick_at)}; what you see may be old`);
}

const title = (name) => board().titles?.[name] || name;
function entry(kind, mark, heading, notes, at, url) {
  const item = el('li', null, { class: kind });
  const text = el('div');
  text.append(el('b', heading), ...notes.filter(Boolean).map((n) => el('span', n)));
  if (at) text.append(el('em', ago(at)));
  item.append(el('i', mark, { 'aria-hidden': 'true' }), text);
  if (url) item.append(el('a', 'details', { href: url, target: '_blank', rel: 'noopener' }));
  return item;
}

const aims = (names) => names.map((n) => data.state?.ideas?.[n]).filter(Boolean).slice(0, 2).join('; ');

function renderResearch() {
  const running = (data.state?.running || []).map((r) => entry('now', '●', `${r.names.map(title).join(', ') || r.title}`,
    [aims(r.names) && `For: ${aims(r.names)}`, `Running (${r.title}): ${r.done} of ${r.total} ${r.island ? 'machines' : 'lives'} finished${r.failed ? `, ${r.failed} failed` : ''}${r.left ? `, about ${r.left} minutes left` : ''}`], r.since, r.url));
  put('research', ...running);
}

// The main work, told by pictures: the share of unseen islands on which each goal is met, and how it grew agent by
// agent. Marks come from the judge of the island, not from this page.
const NEEDED = 0.9; // a goal is reached on this share of the islands that measure it (at least 24 of them)
const COUNTED = 24;
const percent = (share) => `${Math.round(100 * share)}%`;
// a goal with two halves (the first) is as good as its weaker half
const shareOf = (agent, n) => Math.min(...agent.islands[n].map(([held, of]) => (of ? held / of : 0)));
const reached = (agent, n) => agent.islands[n].every(([held, of]) => of >= COUNTED && held >= NEEDED * of);

const TALL = 108;
// one number for an agent: the average over the goals of the share of islands on which each is met
const score = (agent, goals) => goals.reduce((sum, g) => sum + shareOf(agent, g.number), 0) / goals.length;

function columns(heading, history, value, most, told) {
  const box = el('figure');
  const row = el('div', null, { class: 'columns' });
  history.forEach((agent, k) => {
    const col = el('div', null, { class: k === history.length - 1 ? 'col last' : 'col' });
    const well = el('div', null, { class: 'well' });
    const fill = el('i');
    fill.style.height = `${(TALL * value(agent)) / most}px`; // in pixels, so the label above never squeezes it
    well.append(el('b', told(value(agent))), fill);
    col.append(well, el('span', agent.name));
    row.append(col);
  });
  box.append(el('figcaption', heading), row);
  return box;
}

const islandsOf = (seeds) => { const [a, b] = seeds.split('-').map(Number); return b - a + 1; };

function renderGoals() {
  const { goals, history, candidate, measured } = data.state?.goals || {};
  if (!history?.length) return put('hero', el('span', 'No agent has been judged yet.'));
  // the agent of now is the latest day's measurement, when there is one: it arrives by itself
  const latest = Object.values(Object.fromEntries(Object.entries(data.state?.days?.days || {}).sort())).map((d) => d.result).filter(Boolean).at(-1);
  const [first, now] = [history[0], latest || history.at(-1)];
  const count = (agent) => goals.filter((g) => reached(agent, g.number)).length;
  put('hero', el('b', String(count(now))), el('span', `of ${goals.length} goals reached`),
    el('em', `average score ${percent(score(now, goals))}; the first version had ${percent(score(first, goals))}`));
  put('goals', ...goals.map((g) => {
    const [share, was, done] = [shareOf(now, g.number), shareOf(first, g.number), reached(now, g.number)];
    const item = el('li', null, { class: done ? 'done' : '', title: g.about });
    const track = el('div', null, { class: 'track', role: 'img', 'aria-label': `${percent(share)}, was ${percent(was)}, needs ${percent(NEEDED)}` });
    const fill = el('i');
    fill.style.width = percent(share);
    const before = el('s');
    before.style.left = percent(was);
    const bar = el('u');
    bar.style.left = percent(NEEDED);
    track.append(fill, before, bar);
    item.append(el('span', `${done ? '✓ ' : ''}${g.title}`), track, el('b', percent(share)));
    return item;
  }));
  put('charts',
    columns('Average score over the 7 goals', history, (agent) => score(agent, goals), 1, percent),
    columns('Exam: tasks solved', history, (agent) => agent.exam, 1, percent));
  put('candidate', candidate ? `Being tested, not part of the agent yet: ${candidate.name}. In a separate test the exam went from ${percent(candidate.from)} to ${percent(candidate.to)}.` : '');
  put('measured', measured ? `All versions took the same test: ${islandsOf(measured.seeds)} islands never used for practice.` : '');
}

const WAYS = { progress: '▲ Better', regress: '▼ Worse', same: '● No change', mixed: '◆ Better in one, worse in another' };
const signed = (n, unit = '') => `${n > 0 ? '+' : n < 0 ? '−' : '±'}${Math.abs(n)}${unit}`;
const day = (date) => new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });

function renderDays() {
  const { goals } = data.state?.goals || {};
  const made = goals && week(data.state?.days, NEEDED, COUNTED);
  $('days').hidden = !made;
  if (!made) return;
  const lines = made.compared.map(({ name, way, held, mean }) => {
    const line = el('p', null, { class: `way ${way}` });
    line.append(el('b', WAYS[way]), el('span', ` than ${name === 'yesterday' ? 'yesterday' : name === 'a week ago' ? 'a week ago' : 'on the first day'}: goals reached ${signed(held)}, average score ${signed(Math.round(100 * mean), ' points')}`));
    return line;
  });
  put('verdicts', ...(lines.length ? lines : [el('p', 'First measured day. A direction appears tomorrow.', { class: 'muted' })]));
  put('bygoal', ...goals.map((g) => {
    const { shares, moved } = made.goals[g.number];
    const share = shares.at(-1);
    const item = el('li', null, { title: g.about });
    const bars = el('div', null, { class: 'spark', role: 'img', 'aria-label': shares.map(percent).join(', ') });
    bars.append(...shares.map((s) => {
      const bar = el('i', null, { class: s >= NEEDED ? 'held' : '' });
      bar.style.height = `${Math.max(2, 30 * s)}px`;
      return bar;
    }));
    const way = moved > 0 ? 'progress' : moved < 0 ? 'regress' : 'same';
    const change = moved === null ? '' : moved ? `${moved > 0 ? '▲' : '▼'} ${Math.abs(moved)}` : '=';
    item.append(el('span', g.title), bars, el('b', percent(share)), el('em', change, { class: way }));
    return item;
  }));
  const history = made.days.map((d) => ({ ...d, name: day(d.date) }));
  put('daycharts', columns('Average score over the 7 goals', history, (d) => d.mean, 1, percent));
  const table = el('table');
  const head = el('tr');
  head.append(...['Day', 'Test runs', 'Changed copies tried', 'Main agent'].map((t) => el('th', t)));
  table.append(head, ...made.work.slice().reverse().map((w) => {
    const row = el('tr');
    row.append(...[day(w.date), w.lives.toLocaleString('en-GB'), w.variants.toLocaleString('en-GB'), w.changed ? 'replaced' : 'same']
      .map((t) => el('td', t)));
    return row;
  }));
  put('work', table);
  put('unchanged', `Last measured ${day(made.days.at(-1).date)}. The main agent has been the same for ${made.unchanged} ${made.unchanged === 1 ? 'day' : 'days'}.`);
}

// What to work on now, the largest gap first. Made from the measurements (Lab `island/days.json`), by nobody's judgement.
function renderFocus() {
  const { goals } = data.state?.goals || {};
  const made = data.state?.days?.focus;
  $('focus').hidden = !(goals && made);
  if (!goals || !made) return;
  const title = (n) => goals.find((g) => g.number === n)?.title || `Goal ${n}`;
  put('gaps', ...made.gaps.map((gap, k) => {
    const item = el('li', null, { class: k ? '' : 'first' });
    const head = el('p', null, { class: 'gap' });
    head.append(el('b', title(gap.goal)), el('span', `${gap.short} short: ${gap.held} of ${gap.of} islands`));
    item.append(head, meter(gap.held / gap.of));
    if (!k) item.append(el('p', `Start here. It means: ${goals.find((g) => g.number === gap.goal)?.about}.`));
    item.append(...gapLines(gap, day).map(({ text, bad }) => el('p', text, { class: bad ? 'bad' : 'muted' })));
    return item;
  }));
  put('focusnote', `${made.copies} changed copies of the agent tried in ${made.rounds} ${made.rounds === 1 ? 'round' : 'rounds'}: ${made.replaced ? `${made.replaced} did better than the agent` : 'none replaced the agent'}. Already reached: ${made.reached.map(title).join(', ') || 'nothing yet'}.`);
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
  const active = busy() || run || comparing || tournament || state?.running?.length || state?.asked;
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
  if (!nodes.length && (asked || state?.asked)) nodes.push(el('p', 'This takes up to two minutes.'));
  put('now', ...nodes);
  const stop = el('button', 'Stop everything', { type: 'button', class: 'danger' });
  stop.disabled = !(active || asked) || asked === 'stop';
  stop.onclick = () => { if (confirm('Stop now? A running round, relay, session or test is cancelled. A cancelled round gives no result.')) send({ action: 'stop' }); };
  put('buttons', stop);
  const old = state?.tick_at && Date.parse(data.now) - Date.parse(state.tick_at) > SILENT;
  $('report').className = old ? 'stale' : 'muted';
  put('report', state?.tick_at ? `Data from ${ago(state.tick_at).replace(/^0 min ago/, 'just now')}.` : 'Waiting for the first report');
}

// The plan in short: what is under way and what comes next. The whole plan is in the register.
function phase() {
  const now = data.state?.progress;
  if (!now) return [el('p', 'No data yet.', { class: 'muted' })];
  const of = (...states) => now.steps.filter((s) => states.includes(s.state));
  const all = el('p', `${of('done').length} of ${now.steps.length - of('dropped').length} steps of stage ${now.phase} done · `, { class: 'muted' });
  all.append(el('a', 'whole plan', { href: 'https://github.com/ecooorg/Aether/blob/main/AETHER_EXECUTION_REGISTER.md', target: '_blank', rel: 'noopener' }));
  return [all, plan(of('now', 'next').map((step) => row(step.state, `${step.id} ${step.title}`)))];
}

const MARKS = { done: ['✓', 'Finished'], dropped: ['✕', 'Dropped'], now: ['●', 'In progress'], next: ['○', 'Next'], later: ['↻', 'Not yet'], written: ['✎', 'Written ahead'], progress: ['●', 'In progress'] };

function plan(rows) {
  const list = el('ul', null, { class: 'plan' });
  list.append(...rows);
  return list;
}

// One line of the plan: the step and its state in words.
function row(state, title) {
  const [mark, word] = MARKS[state];
  const item = el('li', null, { class: state });
  const text = el('div');
  text.append(el('b', title), el('em', word));
  item.append(el('i', mark, { 'aria-hidden': 'true' }), text);
  return item;
}

function render() {
  renderTop();
  renderFocus();
  renderGoals();
  renderDays();
  renderResearch();
  renderAttention();
  renderState();
  put('phase', ...phase());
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
