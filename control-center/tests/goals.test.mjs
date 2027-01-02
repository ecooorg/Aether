import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const { goals, agents, early, ...rest } = JSON.parse(readFileSync(new URL('../goals.json', import.meta.url), 'utf8'));

test('the page knows all seven goals and names only goals that exist', () => {
  assert.deepEqual(goals.map((g) => g.number), [1, 2, 3, 4, 5, 6, 7]);
  for (const agent of agents) {
    assert.ok(agent.passed.every((n) => n >= 1 && n <= 7) && new Set(agent.passed).size === agent.passed.length, agent.name);
    assert.ok(agent.exam > 0 && agent.exam <= 1 && Date.parse(agent.at) && agent.url.startsWith('https://'), agent.name);
  }
});

test('the early agents tell their exam and their islands for every goal', () => {
  assert.equal(early.length, 3);
  for (const agent of early) {
    assert.ok(agent.name && agent.exam > 0 && agent.exam <= 1, agent.name);
    assert.deepEqual(Object.keys(agent.islands), goals.map((g) => String(g.number)), agent.name);
    for (const parts of Object.values(agent.islands)) {
      for (const [held, of] of parts) assert.ok(held >= 0 && held <= of && of <= 40, agent.name);
    }
  }
});

test('nothing that changes is written down by hand here: the agent of today comes from the Lab', () => {
  assert.deepEqual(Object.keys(rest), ['about', 'note']);
});
