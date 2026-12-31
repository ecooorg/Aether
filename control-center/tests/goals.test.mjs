import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const { goals, agents, history, candidate, measured } = JSON.parse(readFileSync(new URL('../goals.json', import.meta.url), 'utf8'));

test('the page knows all seven goals and names only goals that exist', () => {
  assert.deepEqual(goals.map((g) => g.number), [1, 2, 3, 4, 5, 6, 7]);
  for (const agent of agents) {
    assert.ok(agent.passed.every((n) => n >= 1 && n <= 7) && new Set(agent.passed).size === agent.passed.length, agent.name);
    assert.ok(agent.exam > 0 && agent.exam <= 1 && Date.parse(agent.at) && agent.url.startsWith('https://'), agent.name);
  }
});

test('every agent of the progress chart tells its exam and its islands for every goal', () => {
  assert.ok(history.length && Date.parse(measured.on));
  for (const agent of history) {
    assert.ok(agent.name && agent.exam > 0 && agent.exam <= 1, agent.name);
    assert.deepEqual(Object.keys(agent.islands), goals.map((g) => String(g.number)), agent.name);
    for (const parts of Object.values(agent.islands)) {
      for (const [held, of] of parts) assert.ok(held >= 0 && held <= of && of <= 40, agent.name);
    }
  }
  if (candidate) assert.ok(candidate.from >= 0 && candidate.to <= 1 && candidate.name);
});
