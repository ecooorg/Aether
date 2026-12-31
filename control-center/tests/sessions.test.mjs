import assert from 'node:assert/strict';
import test from 'node:test';
import { applyAction, defaultControl } from '../control.js';
import { HALVES, newState, tick } from '../scheduler/sessions.js';
import { due, PLAN, runLoop } from '../scheduler/worker.js';

const T0 = Date.parse('2026-12-26T10:00:00Z');
const press = (action, value, at = T0, control = defaultControl()) => applyAction(control, { action, value }, at);

// A pretend GitHub: a workflow runs until `finish` is called; `ends` says how the next ones end.
function fake({ ends = {}, appear = true, files = {} } = {}) {
  const runs = [];
  const calls = [];
  let id = 100;
  const gh = {
    now: T0,
    calls,
    add(repo, workflow, title) {
      const at = new Date(gh.now).toISOString();
      runs.push({ id: (id += 1), repo, workflow, display_title: title, status: 'in_progress', conclusion: null, html_url: 'u', created_at: at, run_started_at: at });
    },
    finish() {
      for (const run of runs.filter((r) => r.status !== 'completed')) {
        run.status = 'completed';
        run.conclusion = (ends[run.workflow] || []).shift() || 'success';
      }
    },
    runs: async (repo, workflow) => runs.filter((r) => r.repo === repo && r.workflow === workflow).reverse(),
    dispatch: async (repo, workflow, inputs) => {
      calls.push([repo, workflow, inputs]);
      if (appear) gh.add(repo, workflow, workflow === 'world-record.yml' ? `world-record ${inputs.lab_run_id}` : inputs?.note || `tournament ${inputs?.label}`);
    },
    cancel: async (_repo, wanted) => {
      calls.push(['cancel', wanted]);
      Object.assign(runs.find((r) => r.id === wanted), { status: 'completed', conclusion: 'cancelled' });
    },
    get: async (path) => {
      if (path.includes('/jobs')) return { jobs: [{ name: 'prepare', status: 'completed', conclusion: 'success' }, { name: 'run', status: 'in_progress', conclusion: null }] };
      if (path.endsWith('/commits/main')) return { sha: 'x' };
      return Object.keys(files).filter((n) => n.startsWith('journal/')).map((n) => ({ name: n.slice(8) }));
    },
    text: async (_repo, file) => files[file] ?? (file === 'AETHER_PROGRESS.json' ? '{"phase":2}' : null) ?? (file === 'champion/VERSION.json' ? '{"version":0,"note":"n","last_comparison":null}' : null),
  };
  return gh;
}

// Lets minutes pass; whatever runs ends after a minute.
async function pass(gh, control, state, minutes, finish = true) {
  for (let k = 0; k < minutes; k += 1) {
    state = await tick(gh, control, state, gh.now);
    if (finish) gh.finish();
    gh.now += 60e3;
  }
  return state;
}

const started = (gh, workflow) => gh.calls.filter((c) => c[1] === workflow).length;
const sessions = (gh) => started(gh, 'world-session.yml');
const records = (gh) => started(gh, 'world-record.yml');
const cancels = (gh) => gh.calls.filter((c) => c[0] === 'cancel').length;

test('a series runs its sessions one after another and records each in both halves', async () => {
  const gh = fake();
  const state = await pass(gh, press('start', 10), newState(), 80);
  assert.equal(state.error, null);
  assert.equal(state.series.done, 10);
  assert.equal(sessions(gh), 10);
  assert.equal(records(gh), 20);
  const order = gh.calls.map((c) => c[1]);
  for (let k = 0; k < 30; k += 3) assert.deepEqual(order.slice(k, k + 3), ['world-session.yml', 'world-record.yml', 'world-record.yml']);
});

test('nothing starts without a button', async () => {
  const gh = fake();
  await pass(gh, defaultControl(), newState(), 5);
  assert.equal(gh.calls.length, 0);
});

test('stop cancels a running session and the next one does not start', async () => {
  const gh = fake();
  const start = press('start', 25);
  let state = await pass(gh, start, newState(), 3, false);
  assert.equal(state.run.step, 'run');
  const stop = press('stop', undefined, gh.now, start);
  state = await pass(gh, stop, state, 10);
  assert.equal(cancels(gh), 1);
  assert.equal(sessions(gh), 1);
  assert.equal(records(gh), 0);
  assert.equal(state.series, null);
  state = await pass(gh, press('start', 1, gh.now, stop), state, 8);
  assert.equal(sessions(gh), 2);
  assert.equal(state.series.done, 1);
});

test('stop catches a session that appears late, and a comparison', async () => {
  const gh = fake({ appear: false });
  const start = press('start', 10);
  let state = await pass(gh, start, newState(), 1);
  gh.add('Aether_Lab', 'world-compare.yml', 'world-compare cmp-0001');
  const stop = press('stop', undefined, gh.now, start);
  state = await pass(gh, stop, state, 1, false);
  gh.add('Aether_Lab', 'world-session.yml', 'series 1 of 10');
  state = await pass(gh, stop, state, 2, false);
  assert.equal(cancels(gh), 2);
  assert.equal(state.stopped, stop.stop);
});

test('a finished session is still recorded after stop, so both halves stay in step', async () => {
  const gh = fake();
  const start = press('start', 10);
  const state = await pass(gh, start, newState(), 1);
  await pass(gh, press('stop', undefined, gh.now, start), state, 5);
  assert.equal(sessions(gh), 1);
  assert.equal(records(gh), 2);
});

test('one failure is repeated, the second in a row ends the series until the owner starts again', async () => {
  const once = fake({ ends: { 'world-session.yml': ['failure'] } });
  let state = await pass(once, press('start', 1), newState(), 10);
  assert.equal(sessions(once), 2);
  assert.equal(state.series.done, 1);
  const twice = fake({ ends: { 'world-session.yml': ['failure', 'failure'] } });
  state = await pass(twice, press('start', 10), newState(), 20);
  assert.equal(sessions(twice), 2);
  assert.match(state.error.text, /two sessions/);
  state = await pass(twice, press('start', 1, twice.now), state, 10);
  assert.equal(state.series.done, 1);
  assert.equal(state.error, null);
});

test('no new session while one half has not recorded the last one', async () => {
  const gh = fake({ ends: { 'world-record.yml': ['failure', 'success', 'failure'] } });
  const state = await pass(gh, press('start', 10), newState(), 20);
  assert.equal(sessions(gh), 1);
  assert.equal(records(gh), 3);
  assert.match(state.error.text, /failed twice/);
});

test('a session that never appears is reported', async () => {
  const state = await pass(fake({ appear: false }), press('start', 1), newState(), 15);
  assert.match(state.error.text, /never appeared/);
});

test('a list of runs refused for a while asks nothing of the owner, not even one kept from before', async () => {
  const gh = fake();
  const text = 'Aether_Lab/actions/workflows/tournament.yml/runs?branch=main&per_page=5: 403';
  const kept = { ...newState(), error: { text, asked: 'undefined|undefined|undefined', at: '2026-12-31T07:45:18.000Z' } };
  const state = await pass(gh, defaultControl(), kept, 1);
  assert.equal(state.error, null);
});

test('GitHub being away is no error', async () => {
  const gh = fake();
  const { runs } = gh;
  gh.runs = async () => { throw new Error('Aether_Lab/x: 503'); };
  let state = await pass(gh, press('start', 1), newState(), 3);
  assert.equal(state.error, null);
  assert.match(state.trouble, /503/);
  gh.runs = runs;
  state = await pass(gh, press('start', 1), state, 8);
  assert.equal(state.series.done, 1);
  assert.equal(state.trouble, null);
});

test('the page gets sessions, findings and comparisons from the halves', async () => {
  const row = { session: 3, totals: { goals: 10, matches: 7, by_the_way: 5, refuted: 1, questions: 2 }, forecast_error: 0.1 };
  const pair = { champion: 100, challenger: 120 };
  const files = {
    'journal/sessions.jsonl': `${JSON.stringify(row)}\n`,
    'journal/cmp-0001.json': JSON.stringify({ id: 'cmp-0001', question: 'q', measure: 'matches', set: 'tuning-a', verdict: 'won', pairs: [pair, pair], confirmation: null, lesson: '' }),
    'champion/memory/solutions.jsonl': '{"id":"A000001","program":"n","size":1}\n{"id":"A000002","program":"(add n (mul n 2))","size":5}\n',
    'challenger/__init__.py': 'x',
  };
  const gh = fake({ files });
  // one half a minute, so that a Worker stays under its limit of requests
  const state = await tick(gh, defaultControl(), await tick(gh, defaultControl(), newState(), T0), T0 + 60e3);
  assert.equal(state.sessions[0].solved, 2);
  assert.deepEqual(state.findings, [{ id: 'A000002', program: '(add n (mul n 2))' }]);
  assert.equal(state.solved, 2);
  assert.equal(state.comparisons.length, Object.keys(HALVES).length);
  assert.equal(state.comparisons[0].challenger, 120);
  assert.equal(state.halves.genesis.challenger, true);
  assert.equal(state.progress.phase, 2);
});

test('buttons', () => {
  assert.throws(() => press('start', 1000), /length/);
  assert.throws(() => press('pause'), /unknown action/);
  assert.equal(press('stop').history[0].action, 'stop');
  assert.equal(press('round', 'round-2').round.label, 'round-2');
  for (const bad of ['', 'Round 2', '../x', 7, undefined]) assert.throws(() => press('round', bad), /unknown round/);
});

const PLANNED = { 'tournament/next-round.json': JSON.stringify({ label: 'round-2', title: 't', why: 'w', life: 9000, sitting: 60, hours: 3, lives: [{ world: 'sequences', participant: 'laws', arm: 'full', seed: 1 }] }) };
const of = (gh, workflow) => gh.calls.filter((c) => c[1] === workflow);

test('the round button starts exactly the prepared round, once', async () => {
  const gh = fake({ files: PLANNED });
  const state = await pass(gh, press('round', 'round-2'), newState(), 6, false);
  assert.equal(of(gh, 'tournament.yml').length, 1);
  assert.deepEqual(of(gh, 'tournament.yml')[0][2], { label: 'round-2', life: '9000', sitting: '60', lives: JSON.stringify(JSON.parse(PLANNED['tournament/next-round.json']).lives) });
  assert.equal(state.tournament.total, 0); // the pretend jobs are no lives
  assert.equal(state.next.lives, 1);
  assert.equal(state.asked, null);
});

test('a round that is not the prepared one, or a stop after the button, starts nothing', async () => {
  const other = fake({ files: PLANNED });
  await pass(other, press('round', 'round-3'), newState(), 3);
  assert.equal(of(other, 'tournament.yml').length, 0);
  const stopped = fake({ files: PLANNED });
  await pass(stopped, press('stop', undefined, T0 + 1000, press('round', 'round-2')), newState(), 3);
  assert.equal(of(stopped, 'tournament.yml').length, 0);
});

test('a finished round asks once for new numbers; stop cancels a running one', async () => {
  const gh = fake();
  gh.add('Aether_Lab', 'tournament.yml', 'tournament round-1');
  const state = await pass(gh, defaultControl(), newState(), 5);
  assert.equal(of(gh, 'state.yml').length, 1);
  assert.equal(state.tournament, null);
  const running = fake();
  running.add('Aether_Lab', 'tournament.yml', 'tournament round-1');
  await pass(running, press('stop'), newState(), 3, false);
  assert.equal(cancels(running), 1);
});

test('the lives of a round are counted over all pages, with a guess of the time left', async () => {
  const gh = fake();
  gh.add('Aether_Lab', 'tournament.yml', 'tournament round-1');
  const get = gh.get;
  const jobs = [{ name: 'prepare', status: 'completed', conclusion: 'success' },
    ...Array.from({ length: 129 }, (_, k) => ({ name: `live (${k})`, status: 'x', conclusion: k < 60 ? 'success' : k < 64 ? 'failure' : null }))];
  gh.get = async (path) => {
    const page = /jobs\?per_page=100&page=(\d)/.exec(path);
    return page ? { total_count: jobs.length, jobs: jobs.slice(100 * (page[1] - 1), 100 * page[1]) } : get(path);
  };
  const { tournament } = await tick(gh, defaultControl(), newState(), T0 + 64 * 60e3);
  assert.deepEqual([tournament.done, tournament.failed, tournament.total, tournament.left], [60, 4, 129, 70]);
});

test('the plan keeps the other projects and starts nothing of the retired stage', () => {
  assert.ok(!PLAN.some(([, , , workflow]) => workflow.startsWith('twin')));
  assert.ok(due(new Date('2026-12-26T05:51:00Z')).some(([, , repo]) => repo === 'JobSprache'));
  assert.equal(PLAN.filter(([, , repo]) => repo === 'Mosaic').length, 4);
});

test('the state is written only when it changes, or as a sign of life', async () => {
  const store = {};
  let writes = 0;
  const env = { AETHER_CC: { get: async (k) => store[k] ?? null, put: async (k, v) => { store[k] = v; writes += 1; } } };
  const gh = fake();
  // the two halves are read in the first two minutes
  for (let k = 0; k < 15; k += 1) await runLoop(env, T0 + k * 60e3, gh);
  assert.equal(writes, 2);
  await runLoop(env, T0 + 16 * 60e3, gh);
  assert.equal(writes, 3);
});

test('every run of the tournament that is under way is shown, relays too, and Stop cancels them', async () => {
  const gh = fake({ files: { 'tournament/register.json': '{"gardener":{"for":"goals of its own"}}' } });
  gh.add('Aether_Lab', 'relay.yml', 'relay own-goals link 3');
  gh.get = ((get) => async (path) => (path.includes('/jobs')
    ? { jobs: [{ name: 'prepare', conclusion: 'success' }, { name: 'live (blocks, gardener, full, 1)', conclusion: 'success' }, { name: 'live (blocks, chance, chance, 1)', conclusion: null }] }
    : get(path)))(gh.get);
  let state = await tick(gh, defaultControl(), newState(), gh.now);
  assert.deepEqual(state.running.map((r) => [r.title, r.done, r.total, r.names]), [['relay own-goals link 3', 1, 2, ['gardener']]]);
  assert.equal(state.ideas.gardener, 'goals of its own');
  gh.finish();
  state = await tick(gh, defaultControl(), state, gh.now + 60e3);
  assert.equal(state.running.length, 0);
  assert.equal(started(gh, 'state.yml'), 1);
  gh.add('Aether_Lab', 'relay.yml', 'relay own-goals link 4');
  await tick(gh, press('stop', undefined, gh.now), state, gh.now + 60e3);
  assert.equal(cancels(gh), 1);
});

test('lives on the island are shown, ask for a new live state when they end, and Stop cancels them', async () => {
  const gh = fake({ files: { 'control-center/goals.json': '{"goals":[],"agents":[]}' } });
  gh.add('Aether_Lab', 'island.yml', 'island ideas-groups');
  let state = await tick(gh, defaultControl(), newState(), gh.now);
  assert.deepEqual(state.running.map((r) => [r.title, r.island]), [['island ideas-groups', true]]);
  assert.deepEqual(state.goals, { goals: [], agents: [] });
  gh.finish();
  state = await tick(gh, defaultControl(), state, gh.now + 60e3);
  assert.equal(state.running.length, 0);
  assert.equal(started(gh, 'state.yml'), 1);
  gh.add('Aether_Lab', 'island.yml', 'island ideas-more');
  await tick(gh, press('stop', undefined, gh.now), state, gh.now + 60e3);
  assert.equal(cancels(gh), 1);
});
