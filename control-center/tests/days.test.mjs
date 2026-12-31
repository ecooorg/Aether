import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { week } from '../ui/days.js';

const result = (agent, held, exam = 0.9) => ({ agent, exam, islands: { 1: [[held, 40]], 2: [[30, 40]] } });
const book = (days) => ({ days: Object.fromEntries(Object.entries(days).map(([date, r]) => [date, { result: r }])) });
const ways = (made) => made.compared.map((c) => [c.name, c.way]);

test('an agent that did not change is standing still, and for how long is told', () => {
  const made = week(book({ '2026-12-30': result('a', 36), '2026-12-31': result('a', 36), '2027-01-01': result('a', 36) }), 0.9, 24);
  assert.deepEqual(ways(made), [['yesterday', 'same'], ['the first day', 'same']]);
  assert.equal(made.unchanged, 2);
});

test('a lost goal is a regress and a won one is progress', () => {
  const made = week(book({ '2026-12-30': result('a', 30), '2026-12-31': result('b', 38), '2027-01-01': result('c', 33) }), 0.9, 24);
  assert.deepEqual(ways(made), [['yesterday', 'regress'], ['the first day', 'progress']]);
  assert.equal(made.unchanged, 0);
});

test('each goal is told on its own, with what it moved since the day before', () => {
  const made = week(book({ '2026-12-30': result('a', 32), '2026-12-31': result('b', 36) }), 0.9, 24);
  assert.deepEqual(made.goals[1], { shares: [0.8, 0.9], moved: 10 });
  assert.deepEqual(made.goals[2], { shares: [0.75, 0.75], moved: 0 });
});

test('only the last seven days are shown, and a book without a measurement shows nothing', () => {
  const days = Object.fromEntries(Array.from({ length: 10 }, (_, k) => [`2027-01-${String(k + 1).padStart(2, '0')}`, result('a', 36)]));
  assert.equal(week(book(days), 0.9, 24).days.length, 7);
  assert.deepEqual(week(book(days), 0.9, 24).compared.map((c) => c.name), ['yesterday', 'a week ago']);
  assert.equal(week(null, 0.9, 24), null);
  assert.equal(week({ days: { '2027-01-01': { work: { lives: 1, variants: 0 } } } }, 0.9, 24), null);
});

test('the scheduler reads the days from their one source and the page shows them', () => {
  assert.ok(readFileSync(new URL('../scheduler/sessions.js', import.meta.url), 'utf8').includes('island/days.json'));
  assert.ok(readFileSync(new URL('../ui/app.js', import.meta.url), 'utf8').includes('state?.days'));
});
