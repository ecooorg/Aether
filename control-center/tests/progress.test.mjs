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
