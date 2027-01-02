import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { agentOn, nameOf, standing, versions } from '../ui/agent.js';
import { defaultControl } from '../control.js';
import { evolution, newState, tick } from '../scheduler/sessions.js';

const marks = (held, of) => ({ 1: [[held, of], [of, of]], 2: [[of, of]] });
const won = { islands: 160, before: { exam: 0.9, islands: marks(100, 160) }, after: { exam: 1, islands: marks(158, 160) }, shares: { 'exam, day 7': [0.9, 1] } };
const book = {
  seeds: '62001-62040',
  days: { '2026-12-29': { result: { agent: 'third', exam: 0.8, islands: marks(20, 40) } }, '2027-01-01': { result: { agent: 'old', exam: 0.9, islands: marks(30, 40) } } },
  agents: [
    { generation: 0, name: 'Old', learner: 'old', since: '2026-12-31', daily: { day: '2027-01-01', exam: 0.9, islands: marks(30, 40) } },
    { generation: 11, name: 'New', learner: 'new', since: '2027-01-02', won },
  ],
  now: { generation: 11, name: 'New', learner: 'new', since: '2027-01-02', from: 'replacement', day: '2027-01-02', of: 160, ...won.after, shares: won.shares, before: { name: 'Old', ...won.before } },
};
const passport = { name: 'New', generation: 11, learner: 'new' };

test('a new agent is shown beside the one before it, on the same islands', () => {
  const agent = standing(book, passport, 0.9, 24);
  assert.deepEqual([agent.name, agent.known, agent.from, agent.of, agent.held], ['New', true, 'replacement', 160, 2]);
  assert.deepEqual([agent.before.name, agent.before.held, agent.before.by[1]], ['Old', 1, 0.625]);
});

test('numbers of another agent than the one of the passport are never shown as its own', () => {
  const agent = standing(book, { name: 'Newer', generation: 12, learner: 'newer' }, 0.9, 24);
  assert.deepEqual(agent, { name: 'Newer', generation: 12, known: false });
  assert.equal(standing({ now: { name: 'New', learner: 'new' } }, passport, 0.9, 24).known, false);
  assert.equal(standing(null, null, 0.9, 24), null);
});

test('every version is in the chart, a new one before its daily test too', () => {
  assert.deepEqual(versions([{ name: '1st' }], book).map((v) => [v.name, v.won]), [['1st', undefined], ['Old', null], ['New', 160]]);
});

test('each day names its agent', () => {
  assert.deepEqual(['2026-12-29', '2027-01-01', '2027-01-02', '2027-01-03'].map((d) => agentOn(d, book)),
    [{ name: '3rd', isNew: false }, { name: 'Old', isNew: false }, { name: 'New', isNew: true }, { name: 'New', isNew: false }]);
  assert.equal(nameOf('old', book), 'Old');
});

test('no agent is named in the code of the page', () => {
  const folder = new URL('../ui/', import.meta.url);
  for (const file of readdirSync(folder)) assert.doesNotMatch(readFileSync(new URL(file, folder), 'utf8'), /Alcor|Mizar/, file);
});

// A pretended GitHub: what is asked for, and files that can change.
function github(files) {
  const asked = [];
  return {
    asked,
    sha: { Aether: 'a1', Aether_Lab: 'l1' },
    runs: async () => [],
    dispatch: async () => {},
    async get(path) { return path.endsWith('/commits/main') ? { sha: this.sha[path.split('/')[0]] || 'x' } : []; },
    async text(repo, file, ref) {
      asked.push([file, ref]);
      if (file === 'champion/VERSION.json') return '{"version":0}';
      return files[file] ?? (file === 'AETHER_PROGRESS.json' ? '{"phase":1}' : null);
    },
  };
}
const passportOf = (core) => JSON.stringify({ core, generation: 1, learner: core });

test('the scheduler takes the agent from the passport and reads exactly the commit it names', async () => {
  const files = { 'agent/passport.json': passportOf('A') };
  const gh = github(files);
  const now = Date.parse('2027-01-02T10:00:00Z');
  let state = await tick(gh, defaultControl(), newState(), now, 'b1');
  assert.equal(state.agent.name, 'A');
  assert.deepEqual([state.sources.aether, state.sources.lab], ['a1', 'l1']);
  assert.ok(gh.asked.some(([file, ref]) => file === 'island/days.json' && ref === 'l1'));

  files['agent/passport.json'] = passportOf('B');
  gh.sha.Aether_Lab = 'l2';
  state = await tick(gh, defaultControl(), state, now + 60e3, 'b1');
  assert.deepEqual([state.agent.name, state.sources.lab], ['B', 'l2']);
});

test('everything is read again after a deployment and once an hour, even without a commit', async () => {
  const gh = github({ 'agent/passport.json': passportOf('A') });
  const now = Date.parse('2027-01-02T10:00:00Z');
  const read = () => gh.asked.splice(0).filter(([file]) => file === 'agent/passport.json').length;
  let state = await tick(gh, defaultControl(), newState(), now, 'b1');
  assert.equal(read(), 1);
  state = await tick(gh, defaultControl(), state, now + 60e3, 'b1');
  assert.equal(read(), 0);
  state = await tick(gh, defaultControl(), state, now + 120e3, 'b2');
  assert.equal(read(), 1);
  state = await tick(gh, defaultControl(), state, now + 3600e3, 'b2');
  assert.equal(read(), 1);
});

test("the agent's own evolution is told without the changes themselves, and only for the agent of today", () => {
  const best = { id: '1-3', gain: 0.03, islands: 48, errors: 2.1 };
  const made = { round: 3, base: 'new', sets: [{ id: '1-3', pieces: { ask: ['f', 'own'] } }, { id: '2-4' }], up: { stage: 'screen', generation: 12, islands: [1, 80], series: ['x'] },
    rounds: [{ round: 1, day: '2027-01-01', base: 'old', best, ready: 1 }, { round: 2, day: '2027-01-02', base: 'new', best, ready: 0 }, { round: 3, day: '2027-01-02', base: 'new', best, ready: 1 }] };
  const told = evolution(made);
  assert.deepEqual([told.round, told.tried, told.ready, told.rounds.length, told.up.stage], [3, 2, 1, 2, 'screen']);
  assert.ok(!JSON.stringify(told).includes('own'));
  assert.equal(evolution(null), null);
  assert.equal(evolution({ round: 0, base: 'new', sets: [] }).tried, 0);
});
