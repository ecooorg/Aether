import assert from 'node:assert/strict';
import test from 'node:test';
import { growth, verdict } from '../ui/verdict.js';

const at = (hours) => new Date(Date.parse('2026-12-28T12:00:00Z') + hours * 3600e3).toISOString();
const now = Date.parse(at(0));
const champion = (hours, right) => ({ at: at(hours), right, who: 'champion' });

test('a difference that may be chance is a standstill', () => {
  assert.equal(verdict([champion(-30, 176), champion(-6, 171)], now).state, 'still');
  assert.equal(verdict([champion(-30, 176), champion(-6, 180)], now).state, 'still');
});

test('a new record is progress for two days, then a standstill', () => {
  const rows = [champion(-90, 176), { at: at(-10), right: 230, who: 'Analogy' }];
  assert.equal(verdict(rows, now).state, 'progress');
  assert.equal(verdict(rows, now + 60 * 3600e3).state, 'still');
  assert.equal(verdict(rows, now).record.right, 230);
});

test('small steps cannot add up to a record against the record itself', () => {
  assert.equal(verdict([champion(-9, 176), champion(-8, 180), champion(-7, 184)], now).state, 'still');
  assert.equal(verdict([champion(-9, 176), champion(-8, 180), champion(-7, 186)], now).state, 'progress');
});

test('a champion that lost ground is a regress; a weak prototype is not', () => {
  assert.equal(verdict([champion(-30, 176), champion(-6, 150)], now).state, 'regress');
  assert.equal(verdict([champion(-30, 176), { at: at(-6), right: 60, who: 'Analogy' }], now).state, 'still');
});

test('without a sign of life the page does not claim to know', () => {
  assert.equal(verdict([champion(-6, 176)], now, at(-1)).state, 'silent');
  assert.equal(verdict([champion(-6, 176)], now, at(-0.2)).state, 'still');
  assert.equal(verdict([], now).state, 'unknown');
});

test('growth looks at the second half of a life', () => {
  assert.equal(growth([10, 20, 30, 40, 50]), 'growing');
  assert.equal(growth([10, 40, 60, 65, 68]), 'slowing');
  assert.equal(growth([10, 40, 60, 60, 61]), 'flat');
  assert.equal(growth([10, 40, 60, 50, 45]), 'falling');
  assert.equal(growth([]), 'unknown');
});
