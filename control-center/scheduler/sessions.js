// Runs series of sessions of the agent Aether, rounds of the tournament, and collects what the page shows.
//
// One session: world-session.yml in the Lab, then world-record.yml in both halves. The next session starts only
// when both halves have recorded the last one. Rules for failures: docs/OPERATIONS.md, section 4.
export const LAB = 'Aether_Lab';
const ISLAND = 'island.yml'; // the main work: lives on the island
export const HALVES = { genesis: 'Aether_Genesis', reverse: 'Aether_Reverse' };
const LOST_MS = 10 * 60e3; // a started workflow that does not appear within this time is an error
const RETRY = 2; // a session or a record may fail once

export const newState = () => ({
  series: null, // { at, count, done, failed }
  sent: null, // { at, after }: a session was asked for, runs up to id `after` were there before
  run: null, // the session that runs now
  record: null, // { id, half: { state, tries, at } }: the last successful session and its way into both halves
  closed: 0, // id of the last session run that was dealt with
  stopped: null, // the last stop that was carried out
  error: null,
  tournament: null, // the round of the tournament that runs now, with its finished lives
  scored: 0, // id of the last finished round whose numbers were asked for
  asked: null, // { at, label, after }: a round started by the owner's button, until it appears
  rounded: null, // the last press of that button that was dealt with
  next: null, scoreboard: null,
  running: [], ideas: {}, goals: null, // what is being examined now, what each idea is for, and the marks of the goals
  sources: null, // the commits this state was made from, and who the agent is by its passport
  comparing: null, heads: {}, agent: null, halves: {}, sessions: [], findings: [], solved: 0, comparisons: [], progress: null, events: [], tick_at: null,
});

const ended = (run) => run.status === 'completed';

function note(state, now, text) {
  state.events = [{ at: new Date(now).toISOString(), text }, ...state.events].slice(0, 25);
}

async function progress(gh, run) {
  const jobs = (await gh.get(`${LAB}/actions/runs/${run.id}/jobs?per_page=30`)).jobs;
  return {
    id: run.id, title: run.display_title, url: run.html_url, since: run.run_started_at,
    done: jobs.filter((j) => j.conclusion === 'success').length, total: jobs.length,
    step: jobs.find((j) => j.status === 'in_progress')?.name || 'waiting',
  };
}

// A round has more jobs than one answer holds.
async function lives(gh, run, now) {
  let done = 0, failed = 0, total = 0, seen = 0;
  const names = new Set();
  for (let page = 1; page <= 4; page += 1) {
    const answer = await gh.get(`${LAB}/actions/runs/${run.id}/jobs?per_page=100&page=${page}`);
    for (const job of answer.jobs) {
      seen += 1;
      if (!job.name.startsWith('live')) continue;
      total += 1;
      const name = /^live \([a-z0-9]+, ([a-z0-9]+),/.exec(job.name)?.[1];
      if (name && name !== 'chance') names.add(name);
      if (job.conclusion === 'success') done += 1;
      else if (job.conclusion) failed += 1;
    }
    if (!answer.jobs.length || seen >= (answer.total_count || 0)) break;
  }
  const gone = now - Date.parse(run.run_started_at);
  const share = (done + failed) / Math.max(1, total);
  return {
    id: run.id, title: run.display_title.replace('tournament ', ''), url: run.html_url, since: run.run_started_at, done, failed, total, names: [...names],
    // a guess only once a tenth is over; rounded, so that the state does not change every minute
    left: share >= 0.1 && share < 1 ? Math.ceil((gone / share - gone) / 600e3) * 10 : null,
  };
}

// The tournament: what runs, the owner's button for the next round, and a new live state after a round has ended.
async function rounds(gh, state, control, now) {
  const latest = (await gh.runs(LAB, 'tournament.yml'))[0];
  state.tournament = latest && !ended(latest) ? await lives(gh, latest, now) : null;
  if (state.asked && latest && latest.id > state.asked.after) state.asked = null;
  if (latest && ended(latest) && latest.id !== state.scored) {
    await gh.dispatch('Aether', 'state.yml');
    state.scored = latest.id;
    note(state, now, `Round ${latest.display_title.replace('tournament ', '')} ended (${latest.conclusion})`);
  }
  if (state.asked && now - Date.parse(state.asked.at) > LOST_MS) {
    note(state, now, `Round ${state.asked.label} was started but never appeared on GitHub`);
    state.asked = null;
  }
  const wanted = control.round;
  if (!wanted || wanted.at === state.rounded || wanted.at <= (control.stop || '')) return;
  state.rounded = wanted.at;
  if (state.tournament || state.asked) return note(state, now, 'A round is already running; the button was not carried out');
  const text = await gh.text(LAB, 'tournament/next-round.json');
  const plan = text && JSON.parse(text);
  if (!plan || plan.label !== wanted.label) return note(state, now, `Round ${wanted.label} is no longer the next one; nothing was started`);
  await gh.dispatch(LAB, 'tournament.yml', { label: plan.label, life: String(plan.life), sitting: String(plan.sitting), lives: JSON.stringify(plan.lives) });
  state.asked = { at: new Date(now).toISOString(), label: plan.label, after: latest?.id || 0 };
  note(state, now, `Round ${plan.label} was started`);
}

// Every run that is under way: the island, rounds and relays alike. When one has ended, the live state is asked for anew.
async function examined(gh, state, now) {
  const open = [];
  for (const workflow of [ISLAND, 'tournament.yml', 'relay.yml']) {
    for (const run of (await gh.runs(LAB, workflow, 10)).filter((r) => !ended(r))) open.push(run);
  }
  const running = [];
  for (const run of open.slice(0, 6)) running.push({ ...(await lives(gh, run, now)), island: run.display_title.startsWith('island ') });
  const gone = state.running.filter((r) => !open.some((run) => run.id === r.id));
  if (gone.some((r) => r.id !== state.scored)) await gh.dispatch('Aether', 'state.yml');
  state.running = running;
}

// Sees to it that both halves take over a successful session. True when both have.
async function record(gh, state, now) {
  const { id } = state.record;
  for (const [half, repo] of Object.entries(HALVES)) {
    const mine = state.record[half] ||= { state: 'none', tries: 0, at: 0 };
    if (mine.state === 'done') continue;
    const run = (await gh.runs(repo, 'world-record.yml', 10)).find((r) => r.display_title === `world-record ${id}` && Date.parse(r.created_at) >= mine.at - 60e3);
    if (run && !ended(run)) { mine.state = 'running'; continue; }
    if (run?.conclusion === 'success') { mine.state = 'done'; continue; }
    if (!run && mine.state === 'sent') {
      if (now - mine.at > LOST_MS) throw new Error(`recording the session in ${repo} did not start`);
      continue;
    }
    if (mine.tries >= RETRY) throw new Error(`recording the session in ${repo} failed twice`);
    await gh.dispatch(repo, 'world-record.yml', { lab_run_id: String(id) });
    Object.assign(mine, { state: 'sent', tries: mine.tries + 1, at: now + 60e3 }); // an older failed run is not looked at again
  }
  return Object.keys(HALVES).every((half) => state.record[half].state === 'done');
}

async function carryOutStop(gh, state, control, now) {
  for (const workflow of ['world-session.yml', 'world-compare.yml', ISLAND, 'tournament.yml', 'relay.yml']) {
    for (const run of (await gh.runs(LAB, workflow)).filter((r) => !ended(r))) {
      await gh.cancel(LAB, run.id);
      note(state, now, `Stopped: ${run.display_title}`);
    }
  }
  // a session that was asked for may appear only now
  if (state.sent && now - Date.parse(state.sent.at) < LOST_MS && !(await gh.runs(LAB, 'world-session.yml')).some((r) => r.id > state.sent.after)) return;
  Object.assign(state, { stopped: control.stop, series: null, sent: null });
  note(state, now, 'Stopped by the owner');
}

async function drive(gh, state, control, now) {
  const latest = (await gh.runs(LAB, 'world-session.yml'))[0];
  const stopping = control.stop && control.stop !== state.stopped;
  if (stopping) await carryOutStop(gh, state, control, now);
  const wanted = control.series;
  if (wanted && wanted.at > (control.stop || '') && wanted.at !== state.series?.at) {
    state.series = { ...wanted, done: 0, failed: 0 };
    state.error = null;
    if (state.record) for (const half of Object.keys(HALVES)) if (state.record[half]?.state !== 'done') state.record[half] = undefined;
  }
  state.run = latest && !ended(latest) ? await progress(gh, latest) : null;
  if (state.sent && latest && latest.id > state.sent.after) state.sent = null;
  if (state.run) return;
  if (latest && latest.id !== state.closed) {
    if (latest.conclusion === 'success') {
      if (state.record?.id !== latest.id) state.record = { id: latest.id };
      if (!(await record(gh, state, now))) return;
      note(state, now, 'A session was finished and recorded in both halves');
      if (state.series) Object.assign(state.series, { done: state.series.done + 1, failed: 0 });
    } else {
      note(state, now, `A session ended without a result (${latest.conclusion}); memory is unchanged`);
      if (state.series) state.series.failed += 1;
    }
    state.closed = latest.id;
  }
  const { series } = state;
  if (!series || stopping) return;
  if (series.failed >= RETRY) throw new Error('two sessions in a row failed; the series has ended');
  if (series.done >= series.count) {
    note(state, now, `The series of ${series.count} is complete`);
    state.series = { ...series, over: true };
    return;
  }
  if (series.over) return;
  if (state.sent) {
    if (now - Date.parse(state.sent.at) > LOST_MS) throw new Error('a session was started but never appeared on GitHub');
    return;
  }
  await gh.dispatch(LAB, 'world-session.yml', { note: `series ${series.done + 1} of ${series.count}` });
  state.sent = { at: new Date(now).toISOString(), after: latest?.id || 0 };
}

const lines = (text) => (text || '').split('\n').filter(Boolean).map((line) => JSON.parse(line));

// How the agent's own evolution goes (Lab island/evolution.json), without the changes themselves.
export function evolution(made) {
  if (!made) return null;
  const rounds = (made.rounds || []).filter((r) => r.base === made.base);
  const up = made.up && { stage: made.up.stage, generation: made.up.generation, islands: made.up.islands };
  return { round: made.round, tried: made.sets.length, ready: rounds.at(-1)?.ready || 0, rounds: rounds.slice(-30).map(({ round, day, best }) => ({ round, day, best })), up, paused: !!made.paused };
}

// What the repositories say. Read after a new commit, after a deployment (a new page may need what the old one did not
// keep) and once an hour in any case, so that nothing stays wrong because a change was missed.
async function look(gh, state, now, build) {
  const hour = Math.floor(now / 3600e3);
  if (state.sources?.build !== build || state.sources?.hour !== hour) state.heads = {};
  const main = (await gh.get('Aether/commits/main')).sha;
  if (state.heads.aether !== main || !state.scoreboard || !state.goals) {
    state.progress = JSON.parse(await gh.text('Aether', 'AETHER_PROGRESS.json', main));
    state.scoreboard = JSON.parse((await gh.text('Aether', 'AETHER_SCOREBOARD.json', main)) || 'null');
    state.goals = JSON.parse((await gh.text('Aether', 'control-center/goals.json', main)) || 'null');
    state.heads.aether = main;
    state.sources = { ...state.sources, aether: main, build, hour };
  }
  const lab = (await gh.get(`${LAB}/commits/main`)).sha;
  if (state.heads.lab !== lab) {
    const plan = JSON.parse((await gh.text(LAB, 'tournament/next-round.json', lab)) || 'null');
    state.next = plan && { label: plan.label, title: plan.title, why: plan.why, lives: plan.lives.length, hours: plan.hours };
    const register = JSON.parse((await gh.text(LAB, 'tournament/register.json', lab)) || '{}');
    state.ideas = Object.fromEntries(Object.entries(register).filter(([, v]) => v.for).map(([name, v]) => [name, v.for]));
    state.days = JSON.parse((await gh.text(LAB, 'island/days.json', lab)) || 'null');
    delete state.days?.screens; // the page reads what was made from them, in `focus`
    // the page needs how many variants were tried, not their names
    for (const d of Object.values(state.days?.days || {})) if (d.work) d.work = { lives: d.work.lives, variants: d.work.candidates.length };
    state.agent = JSON.parse((await gh.text(LAB, 'agent/passport.json', lab)) || 'null');
    state.agent &&= { name: state.agent.core, generation: state.agent.generation, learner: state.agent.learner };
    state.evolution = evolution(JSON.parse((await gh.text(LAB, 'island/evolution.json', lab)) || 'null'));
    state.sources = { ...state.sources, lab };
    state.heads.lab = lab;
  }
  for (const [half, repo] of Object.entries(HALVES)) {
    const head = (await gh.get(`${repo}/commits/main`)).sha;
    if (state.heads[half] === head) continue;
    const version = JSON.parse(await gh.text(repo, 'champion/VERSION.json'));
    const challenger = (await gh.text(repo, 'challenger/__init__.py')) !== null;
    state.halves[half] = { version: version.version, note: version.note, comparison: version.last_comparison, challenger };
    if (half === 'genesis') {
      state.sessions = lines(await gh.text(repo, 'journal/sessions.jsonl')).slice(-200).map((row) => ({
        number: row.session, goals: row.totals.goals, solved: row.totals.matches - row.totals.by_the_way,
        by_the_way: row.totals.by_the_way, refuted: row.totals.refuted, questions: row.totals.questions,
        forecast_error: row.forecast_error,
      }));
      const solutions = lines(await gh.text(repo, 'champion/memory/solutions.jsonl'));
      state.solved = solutions.length;
      state.findings = solutions.filter((row) => row.size >= 5).slice(-8).reverse().map(({ id, program }) => ({ id, program }));
    }
    const names = (await gh.get(`${repo}/contents/journal`)).map((f) => f.name).filter((n) => /^cmp-\d{4}\.json$/.test(n)).sort().slice(-10);
    const read = await Promise.all(names.map(async (name) => {
      const made = JSON.parse(await gh.text(repo, `journal/${name}`));
      const mean = (side) => (made.pairs.length ? made.pairs.reduce((s, p) => s + p[side], 0) / made.pairs.length : null);
      return {
        half, id: made.id, question: made.question, measure: made.measure, set: made.set, verdict: made.verdict,
        champion: mean('champion'), challenger: mean('challenger'), confirmation: made.confirmation, lesson: made.lesson,
      };
    }));
    state.comparisons = [...state.comparisons.filter((c) => c.half !== half), ...read].sort((a, b) => b.id.localeCompare(a.id));
    state.heads[half] = head;
    return; // the other half a minute later: a Worker may make only 50 requests in one go
  }
}

// A failure that passes by itself asks nothing of the Owner: GitHub away or busy, or a list of runs refused for a while
// (403 is also how GitHub limits the rate).
const passing = (text) => /: 5\d\d$|: 429$|fetch|network|\/runs\?\S*: 403$/i.test(text);

export async function tick(gh, control, saved, now, build = null) {
  const state = structuredClone({ ...newState(), ...saved });
  const asked = `${control.series?.at}|${control.stop}|${control.round?.at}`;
  const failed = state.error?.asked === asked && !passing(state.error.text) ? state.error : null;
  if (!failed) state.error = null; // a button was pressed since
  try {
    // after an error nothing goes on by itself: the owner presses a button first
    if (!failed) {
      await drive(gh, state, control, now);
      state.trouble = null;
    }
    await rounds(gh, state, control, now);
    await examined(gh, state, now);
    const compare = (await gh.runs(LAB, 'world-compare.yml', 1))[0];
    state.comparing = compare && !ended(compare) ? await progress(gh, compare) : null;
    await look(gh, state, now, build);
  } catch (error) {
    const text = String(error.message || error).slice(0, 200);
    if (passing(text)) state.trouble = text; // GitHub is not reachable: try again next minute
    else if (state.error?.text !== text) {
      state.error = { text, asked, at: new Date(now).toISOString() };
      note(state, now, `Problem: ${text}`);
    }
  }
  return state;
}
