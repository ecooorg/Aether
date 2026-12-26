import assert from 'node:assert/strict';
import test from 'node:test';
import { readable } from '../ui/readable.js';

test('programs become formulas', () => {
  for (const [program, formula] of [
    ['(if n (add (mul 2 (a 1)) 1) (first 0))', 'a(n) = 2·a(n−1) + 1, first term given'],
    ['(if n (if (sub n 1) (add (a 1) (a 2)) (first 1)) (first 0))', 'a(n) = a(n−1) + a(n−2), first two terms given'],
    ['(mul n n)', 'a(n) = n²'],
    ['(mul (add n 1) (sub n (add 1 2)))', 'a(n) = (n + 1)·(n − 3)'],
    ['(sub n (sub 1 n))', 'a(n) = n − (1 − n)'],
    ['(div (mul n (add n 1)) 2)', 'a(n) = ⌊n·(n + 1) / 2⌋'],
    ['(mod (sum n) (mul 2 2))', 'a(n) = (Σ(n) mod 4)'],
    ['(add 1 (if (mod n 2) n 0))', 'a(n) = 1 + (n if (n mod 2) > 0, else 0)'],
    ['(loop (add s i) n 0)', 'a(n) = [from s = 0, n times: s → s + i]'],
    ['(piece p1 n 2)', 'a(n) = p1(n, 2)'],
  ]) assert.equal(readable(program), formula);
});

test('what is not a program is refused', () => {
  for (const text of ['', '(add 1', '(what 1 2)', 'n n']) assert.throws(() => readable(text));
});
