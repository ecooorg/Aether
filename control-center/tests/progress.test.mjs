import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

test('the progress file is honest: a finished step has a result and a proof, only one step is under way', () => {
  const file = JSON.parse(readFileSync(new URL('../../AETHER_PROGRESS.json', import.meta.url)));
  assert.equal(file.schema, 'aether-progress@1');
  assert.ok(Date.parse(file.updated) <= Date.now() + 60e3);
  assert.ok(file.steps.filter((s) => s.state === 'now').length <= 1);
  for (const step of file.steps) {
    assert.ok(['done', 'dropped', 'now', 'next', 'later'].includes(step.state), step.id);
    assert.ok(step.text.length <= 140, step.id);
    if (step.state === 'done' || step.state === 'dropped') {
      assert.ok(step.text, step.id);
      assert.match(step.evidence, /^https:\/\/github\.com\/ecooorg\//);
    }
  }
});

test('the progress file covers every phase, the subtasks and the work written ahead', () => {
  const file = JSON.parse(readFileSync(new URL('../../AETHER_PROGRESS.json', import.meta.url)));
  assert.deepEqual(file.overview.map((p) => p.phase), [0, 1, 2, 3, 4, 5, 6, 7]);
  for (const step of [...file.steps, ...file.ahead]) {
    for (const part of step.sub || []) assert.ok(['done', 'now', 'later'].includes(part.state) && part.text, step.id);
  }
  for (const step of file.ahead) assert.ok(['written', 'progress'].includes(step.state) && step.text.length <= 140, step.id);
});

test('the page and the scheduler read the plan and the marks from their one source', () => {
  const scheduler = readFileSync(new URL('../scheduler/sessions.js', import.meta.url), 'utf8');
  for (const source of ['AETHER_PROGRESS.json', 'control-center/goals.json']) assert.ok(scheduler.includes(source), source);
  const page = readFileSync(new URL('../ui/app.js', import.meta.url), 'utf8');
  assert.ok(page.includes('state?.progress') && page.includes('state?.goals'));
});
