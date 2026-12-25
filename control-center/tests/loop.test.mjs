import assert from 'node:assert/strict';
import test from 'node:test';
import { deflateRawSync } from 'node:zlib';
import { applyAction, defaultControl } from '../control.js';
import { unzipJson } from '../scheduler/github.js';
import { experimentActive, newState, tick } from '../scheduler/loop.js';
import { due, runLoop } from '../scheduler/worker.js';

const T0 = Date.parse('2026-12-26T10:00:00Z');

// A pretend GitHub: a dispatched workflow is a finished, successful run on the next look.
function fake({ verdict = 'IMPROVED', report = 'candidate', post = 'passed', part: given, queue } = {}) {
  const calls = [];
  const runs = [];
  let clock = T0;
  let id = 100;
  const titles = {
    'twin-round.yml': (i) => `twin-round ${i.round_id}`,
    'siie-behavior-evaluate.yml': (i) => (i.post_check ? `post-check ${i.executor} ${i.post_check}` : i.executor ? `exam ${i.executor} ${i.run_id}` : 'compare'),
    'twin-promote.yml': (i) => `twin-promote ${i.lab_run_id}`,
    'twin-post-check.yml': () => 'twin-post-check',
    'twin-rollback.yml': () => 'twin-rollback',
    'twin-history.yml': (i) => `twin-history ${i.key}`,
    'outside-ideas.yml': (i) => `outside-ideas ${i.key}`,
  };
  const gh = {
    calls,
    setClock: (t) => { clock = t; },
    api: async (method, path, body) => {
      calls.push(`${method} ${path}`);
      const workflow = path.match(/workflows\/([^/]+)\//)?.[1];
      if (path.endsWith('/dispatches')) {
        runs.push({ id: (id += 1), workflow, display_title: titles[workflow](body.inputs), status: 'completed', conclusion: 'success', created_at: new Date(clock).toISOString(), html_url: 'u', inputs: body.inputs });
        return { status: 204 };
      }
      if (path.includes('/actions/runs?')) return { status: 200, json: { workflow_runs: [{ name: 'CI', display_title: 'push', status: 'in_progress', created_at: new Date(T0).toISOString(), html_url: 'u' }] } };
      if (path.includes('/runs?')) return { status: 200, json: { workflow_runs: runs.filter((r) => r.workflow === workflow).reverse() } };
      if (path.includes('/contents/twin_generations/outside') || path.includes('/contents/twin_generations/ideas.json')) {
        const file = path.includes('ideas.json') ? '{}' : path.includes('.md') ? '# brief' : queue && JSON.stringify(queue);
        return file ? { status: 200, json: { content: Buffer.from(file).toString('base64') } } : { status: 404 };
      }
      if (path.includes('/contents/')) {
        const receipt = runs.some((r) => r.workflow === 'twin-post-check.yml') ? { post_check: post, reason: 'worse' } : { post_check: 'pending' };
        return { status: 200, json: { content: Buffer.from(JSON.stringify(receipt)).toString('base64') } };
      }
      if (path.includes('/commits?')) return { status: 200, json: [{ sha: 'abc', commit: { message: 'twin: promote a candidate' } }] };
      return { status: 202, json: null };
    },
    artifact: async (_repo, run, name) => {
      if (name.startsWith('twin-round-')) {
        return { 'round.json': { status: report, idea: { id: 'g1', text: 'try it', component: 'solving' }, tree: 'a'.repeat(64), tokens: 7, rationale: 'why', files: ['x.py'] } };
      }
      const part = given || { verdict: 'better', stages: { screen: { gain: 0.05, baseline: 0.4, candidate: 0.45 }, confirm: { gain: 0.03, baseline: 0.42, candidate: 0.45 } } };
      return { 'behavior.json': { status: verdict, components: { solving: part } }, 'genesis__twin_genesis.json': { components: { solving: part } }, run };
    },
    runs,
  };
  return gh;
}

async function drive(gh, control, state, minutes) {
  for (let m = 0; m < minutes; m += 1) {
    gh.setClock(T0 + m * 60e3);
    await tick(gh, control, state, T0 + m * 60e3);
  }
  return state;
}

const running = (extra = {}) => ({ ...applyAction(defaultControl(), { action: 'start' }, T0), interval_min: 240, ...extra });

test('a candidate that wins both checks is kept and feeds the next idea', async () => {
  const gh = fake();
  const state = await drive(gh, running({ agents: { genesis: true, reverse: false } }), newState(), 20);
  const [round] = state.rounds;
  assert.equal(round.outcome, 'accepted');
  assert.equal(round.components.solving.gain, 0.04);
  assert.equal(state.agents.genesis.feedback.status, 'PASSED');
  assert.equal(state.agents.genesis.last_promotion.commit, 'abc');
  assert.equal(state.error, null);
});

test('a candidate without a gain is not moved into the twin', async () => {
  const gh = fake({ verdict: 'NOT_IMPROVED' });
  const state = await drive(gh, running(), newState(), 20);
  assert.deepEqual(state.rounds.map((r) => r.outcome), ['rejected', 'rejected']);
  assert.ok(!gh.runs.some((r) => r.workflow === 'twin-promote.yml'));
});

test('the second check can undo a promotion', async () => {
  const state = await drive(fake({ post: 'rolled_back' }), running({ agents: { genesis: true, reverse: false } }), newState(), 20);
  assert.equal(state.rounds[0].outcome, 'rolled_back');
});

test('only one exam runs at a time', async () => {
  const gh = fake();
  const control = running();
  const state = newState();
  for (let m = 0; m < 12; m += 1) {
    await tick(gh, control, state, T0 + m * 60e3);
    const exams = Object.values(state.agents).filter((a) => ['exam', 'postcheck'].includes(a.round?.phase)).length;
    assert.ok(exams + (state.compare ? 1 : 0) <= 1);
  }
});

test('start begins at once, also right after a single attempt', async () => {
  const gh = fake();
  const state = newState();
  for (const slot of Object.values(state.agents)) slot.last_start = T0 - 60e3;
  await tick(gh, running(), state, T0);
  assert.ok(state.agents.genesis.round && state.agents.reverse.round);
});

test('finished attempts and comparisons are saved outside Cloudflare, once', async () => {
  const gh = fake();
  const state = await drive(gh, running({ agents: { genesis: true, reverse: false } }), newState(), 30);
  const sent = gh.runs.filter((r) => r.workflow === 'twin-history.yml').flatMap((r) => JSON.parse(r.inputs.records));
  assert.equal(sent.length, new Set(sent.map((r) => r.id)).size);
  assert.ok(sent.some((r) => r.type === 'attempt') && sent.some((r) => r.type === 'comparison'));
  assert.ok(state.rounds.every((r) => r.saved) && state.compares.every((c) => c.saved));
});

test('a change that moves no score is called so', async () => {
  const same = { verdict: 'same', stages: { screen: { gain: 0, baseline: 0.4, candidate: 0.4 } } };
  const gh = fake({ verdict: 'NOT_IMPROVED', part: same });
  const state = await drive(gh, running({ agents: { genesis: true, reverse: false } }), newState(), 20);
  assert.equal(state.rounds[0].outcome, 'no_effect');
  assert.equal(state.agents.genesis.feedback.status, 'NO_EFFECT');
});

test('the owner cancels one attempt and only a listed run', async () => {
  const gh = fake();
  let state = await drive(gh, running({ agents: { genesis: true, reverse: false } }), newState(), 2);
  assert.ok(state.agents.genesis.round);
  state.running = [{ repo: 'Aether_Lab', id: 7 }];
  const posts = [];
  const api = gh.api;
  gh.api = async (method, path, body) => {
    if (path.endsWith('/cancel')) { posts.push(path); return { status: 202, json: {} }; }
    return api(method, path, body);
  };
  const requests = { cancel_attempt: { genesis: 'a' }, cancel_run: { at: 'b', repo: 'Aether_Lab', id: 8 } };
  state = await drive(gh, running({ agents: { genesis: true, reverse: false }, requests }), state, 1);
  assert.equal(state.rounds[0].outcome, 'stopped');
  assert.ok(!posts.some((p) => p.includes('/runs/8/')));
});

test('an outside idea takes its own cycle and never two in a row', async () => {
  const queue = { request: { status: 'answered' }, ideas: [{ id: 'o1', component: 'solving', text: 'first' }, { id: 'o2', component: 'solving', text: 'second' }, { id: 'bad', component: 'nope', text: 'x' }] };
  const gh = fake({ verdict: 'NOT_IMPROVED', queue });
  const state = await drive(gh, running({ agents: { genesis: true, reverse: false }, interval_min: 30 }), newState(), 100);
  const sent = gh.runs.filter((r) => r.workflow === 'twin-round.yml').map((r) => r.inputs.outside && JSON.parse(r.inputs.outside).id);
  assert.deepEqual(sent, ['o1', '', 'o2', '']);
  assert.deepEqual(state.rounds.map((r) => r.source).reverse(), ['outside', 'own', 'outside', 'own']);
  assert.equal(state.error, null);
});

test('ready-made code is counted apart from outside ideas', async () => {
  const queue = { request: { status: 'answered' }, ideas: [{ id: 'inj-x-1', component: 'solving', text: 'code' }] };
  const gh = fake({ verdict: 'NOT_IMPROVED', queue });
  const state = await drive(gh, running({ agents: { genesis: true, reverse: false }, interval_min: 30 }), newState(), 20);
  assert.equal(state.rounds.at(-1).source, 'injected');
});

test('the owner asks for ideas and pastes them', async () => {
  const gh = fake({ queue: { request: { status: 'open', how: 'chat' }, ideas: [] } });
  let control = applyAction(running({ mode: 'paused' }), { action: 'ask_outside', agent: 'reverse', value: 'gemini' }, T0);
  control = applyAction(control, { action: 'add_ideas', agent: 'genesis', value: 'solving: try' }, T0);
  const state = await drive(gh, control, newState(), 3);
  const sent = gh.runs.filter((r) => r.workflow === 'outside-ideas.yml').map((r) => [r.inputs.action, r.inputs.how]);
  assert.deepEqual(sent.sort(), [['add', ''], ['ask', 'gemini']]);
  assert.equal(state.agents.genesis.outside.brief, '# brief');
  assert.throws(() => applyAction(control, { action: 'drop_idea', agent: 'genesis', value: '$(x)' }, T0));
});

test('nothing starts while stopped, paused or unreadable', async () => {
  for (const control of [defaultControl(), { ...running(), mode: 'paused' }, { mode: 'nonsense' }, null]) {
    const gh = fake();
    await drive(gh, control, newState(), 3);
    assert.equal(gh.runs.length, 0);
  }
});

test('one round runs while stopped, once', async () => {
  const control = applyAction(defaultControl(), { action: 'one_round', agent: 'genesis' }, T0);
  const state = await drive(fake(), control, newState(), 30);
  assert.equal(state.rounds.length, 1);
});

test('stop cancels the open round and no new one starts after 72 hours', async () => {
  const gh = fake();
  const state = await drive(gh, running({ agents: { genesis: true, reverse: false } }), newState(), 2);
  await tick(gh, applyAction(running(), { action: 'stop' }, T0 + 120e3), state, T0 + 120e3);
  assert.equal(state.rounds[0].outcome, 'stopped');
  assert.equal(state.agents.genesis.round, null);
  const late = newState();
  await tick(gh, running(), late, T0 + 73 * 3600e3);
  assert.equal(late.agents.genesis.round, null);
});

test('a comparison with the parents becomes a point of the chart', async () => {
  const control = applyAction(defaultControl(), { action: 'compare' }, T0);
  const state = await drive(fake(), control, newState(), 3);
  assert.equal(state.compares[0].genesis.solving.gain, 0.04);
  assert.equal(state.compares[0].genesis.solving.baseline, 0.41);
  assert.equal(state.running.length, 4);
});

test('buttons reject what they do not know', () => {
  assert.throws(() => applyAction(defaultControl(), { action: 'delete' }, T0));
  assert.throws(() => applyAction(defaultControl(), { action: 'one_round', agent: 'live' }, T0));
  assert.throws(() => applyAction(defaultControl(), { action: 'interval', value: 1 }, T0));
  assert.ok(experimentActive(running(), T0 + 3600e3));
});

test('the loop writes KV only on change and the schedule is unchanged', async () => {
  const store = { 'loop:control': JSON.stringify(defaultControl()) };
  let writes = 0;
  const env = { AETHER_CC: { get: async (k) => store[k] || null, put: async (k, v) => { writes += 1; store[k] = v; } } };
  for (let m = 0; m < 30; m += 1) await runLoop(env, T0 + m * 60e3, fake());
  assert.equal(writes, 2);
  assert.ok(due(new Date('2026-12-26T03:07:00Z')).some(([, , r, w]) => r === 'Mosaic' || w === 'twin-pair-sync.yml'));
});

test('artifact zips are read', async () => {
  const name = Buffer.from('out/round.json');
  const body = deflateRawSync(Buffer.from('{"a":1}'));
  const local = Buffer.alloc(30);
  local.writeUInt32LE(0x04034b50, 0);
  local.writeUInt16LE(name.length, 26);
  const central = Buffer.alloc(46);
  central.writeUInt32LE(0x02014b50, 0);
  central.writeUInt16LE(8, 10);
  central.writeUInt32LE(body.length, 20);
  central.writeUInt16LE(name.length, 28);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(1, 10);
  end.writeUInt32LE(30 + name.length + body.length, 16);
  const zip = Buffer.concat([local, name, body, central, name, end]);
  assert.deepEqual(await unzipJson(zip), { 'round.json': { a: 1 } });
});
