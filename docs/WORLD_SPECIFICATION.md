# World specification: number sequences and the language of programs

> **Closed line (29.12.2026).** This describes the world of number sequences. Its code is kept and checked, not developed. The work is in the
> [plan](DEVELOPMENT_PLAN.md).

**Topic owner:** this document. **Parent:** [Agent development strategy](AGENT_DEVELOPMENT_STRATEGY.md), sections 6 and 7.
**Status:** contract of the world. Everything in it is built and tested. In use: pack 2 (section 12) and pack 4 (section 14),
language 2 (section 4). Language 3 belongs to the [tournament](https://github.com/ecooorg/Aether_Lab/blob/main/tournament/README.md)
and is described there; the champion does not know it.

## 1. What was measured before writing this

On 2026-12-26 a plain search was tried on a random sample of 600 entries of the encyclopedia, of which 302 passed the
filter. It listed all short programs built from the basic operations and looked each result up among the sequences.

| Fact | Consequence |
| --- | --- |
| 1,033,340 programs with different results were built in 11 seconds | Listing programs is cheap. The baseline must use this, or every later gain is an illusion |
| 13 of 302 sequences (4%) were matched on all 24 terms | Room to grow is large; success is rare, so signals finer than solved or not solved are needed |
| A short linear recurrence matched 9 more | Rules that use earlier terms belong in the language from the start |
| With 12 terms shown, 37 programs fitted and only 13 were right on the hidden terms | Two of three matches were false. Doubt and questions are a necessity, not a decoration |
| With 15 terms shown, 18 fitted and 13 were right | Three more terms removed most false matches: a well-placed question is worth much |

The sample is small and the search was a sketch. Step 00.6 of the plan repeats the measurement properly.

## 2. Data pack

| Item | Rule |
| --- | --- |
| Source | [Official GitHub export](https://github.com/oeis/oeisdata) of the encyclopedia at one recorded commit |
| Filter | At least 24 terms; the first 24 smaller than 10^12 in size; none of the keywords `dead`, `word`, `cons`, `tabl`, `tabf`, `dumb`, `less`, `fini` |
| Size | 60,000 sequences drawn at random with a recorded seed, up to 40 terms each and only up to the first term of 10^12 or more, 12 MB |
| Groups | Sequences that are equal, shifted by up to three places, negated or multiplied by a constant form one group (54,704 groups) |
| Split | By a hash of the group: practice 42,352 (of these 2,000 probe), tuning 8,734 in three parts, final test 8,914 |
| Names | Titles, formulas and comments are removed. The agent gets a number and terms, nothing else |
| Fixing | A manifest with the source commit, script version, seed, counts and SHA-256 of every part |

**Why 60,000.** The first plan said 20,000. One tuning part would then have held about 1,000 sequences and, at 4 to 7% solved, some
50 matches: a gain of 5 to 10% would drown in chance. The size was changed on 2026-12-26 before the pack was frozen and before
anything was measured on it.

**Where it lives.** Shared Core allows public Aether_Lab to keep only its already documented public data. The pack is therefore
stored in private `Aether-data` under `lab/world-pack/<version>/`, the place of all stores of the Lab. Aether_Lab holds the script that
builds it and the manifest, so anybody can rebuild the same pack from the public source.

**Licence.** The encyclopedia is published under CC BY-SA 4.0. The pack keeps attribution, the licence text and a note of the
changes. Before any larger extract is published, it is checked whether the same licence must apply to it.

**A new version** of the pack is made only for a reason written down first. Results of different versions are never
compared with each other.

## 3. What the agent may see

| Part | Shown at once | On request | Answer of the checker |
| --- | --- | --- | --- |
| Practice | 12 terms | up to 3 further terms, one per question | at once: `match` or `refuted` |
| Tuning | 12 terms | up to 3 further terms | after the session, only as totals per version |
| Final test | 12 terms | up to 3 further terms | after a gate decision, only as totals |

At least 9 terms always stay hidden. A refuted answer on a practice sequence may be followed by one more answer in a later
session; the number of answers is recorded, so luck by repetition can be seen.

## 4. Language

A program gives the term at position `n`, where `n` starts at 0. It is written as nested lists in text form.

| Form | Meaning |
| --- | --- |
| `n` | position |
| `0`, `1`, `2` | constants; larger ones are built from them |
| `(add x y)`, `(sub x y)`, `(mul x y)` | arithmetic on whole numbers |
| `(div x y)`, `(mod x y)` | whole division rounded down and its remainder; division by 0 fails |
| `(if x y z)` | `y` when `x` is greater than 0, otherwise `z` |
| `(sum x)`, `(prod x)` | sum or product of `x` over all positions from 0 to `n` |
| `(a k)` | the term `k` positions earlier, for `k` from 1 to 6 (language 1: 1 or 2) |
| `(first k)` | shown term number `k`, for `k` below 6 (language 1: below 2): starting values of a rule that uses earlier terms |
| `(loop x y z)` | start with `z`, apply `x` as often as `y` says; inside `x`, `s` is the running value and `i` the round, counted from 1. `x` may not contain `sum`, `prod`, `loop`, `(a k)` or `(first k)` |
| `(piece name x ...)` | a learned piece with up to two inputs, called `p` and `q` in its definition |

Example: `(if n (add (mul 2 (a 1)) 1) (first 0))`.

**Exact behaviour.**

- Only whole numbers. A value above 10^12 in size is a failure at that position.
- Every part is computed at every position. A failure counts only where its value is used: `if` ignores a failure in the branch
  it does not take. A `sum` or `prod` that met a failure stays failed at all later positions.
- Terms before the start do not exist: `(a 1)` at position 0 fails.
- `(a 1)` reads a known term where there is one, otherwise the program's own result. Up to its first wrong position this makes no
  difference, so a verdict is not affected.
- **Step:** one operation carried out at one position; a loop also counts every operation of every round. A loop whose rounds
  times operations would exceed 10,000 at one position fails.
- A failure is a normal result with a reason: `too_big`, `too_long`, `no_term`, `zero_division`.
- **Size:** number of operations and values. A piece counts as 1 plus its inputs where it is used, and its full size
  counts once in memory.
- **Cost:** size plus the logarithm to base 2 of the average steps per position. Of two programs with equal results
  the cheaper one stays.

**Fixing the language.** The list above is frozen, dated and tested before the final test exists. A later addition is a
change of the world: it needs a new version number, a new baseline and is listed as outside work, unless the agent itself
proposed it.

**Language 2 (Owner decision of 27.12.2026).** Earlier terms reach back six positions instead of two. Measured beforehand on
practice rows of pack 2: 4,061 of 84,357 rows (4.8%) that neither the school nor a rule over two earlier terms reached follow
a linear rule over three to six earlier terms, found from the 12 shown terms and confirmed by 3 more. The addition was chosen
outside the agent and is listed as outside work. The Lab offers a priced tool that solves such a rule from the shown terms
(`longer_recurrences`: at most one rule for a row, whole weights up to 20 in size, a constant allowed). B0 does not use it
and measures as before; thresholds are unchanged. Earlier results were measured in language 1 and stay as recorded.

## 5. Two ways to search

1. **Shared table.** Programs without earlier terms do not depend on a sequence. Each is computed once and compared with
   all sequences together. A program may thereby solve a sequence nobody was working on; this is recorded as `by_the_way`.
2. **Directed search.** Programs with earlier terms, and longer programs, are searched for one sequence, guided by what
   the agent has learned.

Both ways pay from the same step budget.

## 6. Families

A family is computed from the shown terms only: growth (constant, slow, polynomial, exponential, irregular), signs, how
often terms repeat, remainders by 2 and 3, and whether differences become simpler. Sequences with the same signs form a
family. Families with fewer than 200 practice sequences are joined with their nearest neighbour, because progress is measured
over windows of 100 attempts. Pack 1 has 33 families. The rule is fixed with the
data pack. In phase 3 and later the agent may propose a different grouping, which is then compared like any change.

## 7. Closeness: a finer signal than solved

For an unsolved sequence, closeness is the share of the 12 shown terms reproduced without a break from the start by the
best program found. It is used for learning progress, never as a success in a report.

## 8. Checker

- Input: sequence number, program, version of pack and language. Output: `match`, `refuted` with the first wrong
  position, or `failed` with the reason.
- It runs the program again itself and never trusts results sent by the agent.
- On tuning and final test it returns only totals.
- It counts all questions and answers, and refuses a fourth question.
- **Planted cases:** a fixed set of 200 programs that fit the shown terms and are wrong later, and 200 correct ones. All must
  be judged correctly before the checker is used.

## 9. Baselines

| Name | What it does | Used for |
| --- | --- | --- |
| **B0** | Short linear recurrences and a shared table filled by size, no memory, no questions | The bar for every later version |
| **B1** | B0 with questions on random positions | The bar for asking |
| **Random goals** | Sequences drawn at random in place of the Explorer | The bar for choosing |
| **Plain solver** | B0 on the goals of the Explorer, in place of the Solver | The bar for solving |

All get the same step budget as the version they are compared with. Measured values are in the
[evaluation protocol](EVALUATION_PROTOCOL.md), section 3.

## 10. What this world cannot show

It is a world of short exact rules. Success here says nothing about language, physical things or people. It was chosen
because it answers quickly and cannot be persuaded. The second world (phase 6) tests whether the mechanisms carry over.

## 11. Experiments asked for by the agent

Agreed on 2026-12-26, built in steps 02.4 and 02.5; the accepted champion does not use it, since `cmp-0019` was lost. The world still answers only what it can know: it never invents an example
for a real sequence, because nobody could say whether it is right.

**Check of a link.**

| Item | Rule |
| --- | --- |
| Claim | "Term `n` of B is this program", where the program may use the terms of A (written `x`) beside `n`. Examples: B is the sum of A, the differences of A, every second term of A |
| Test | The world runs the program with *all* known terms of A and compares with all terms of B |
| Answer | `holds`, or `refuted` without the position, so no hidden term leaks out |
| Allowed | A and B both practice, neither from the probe |
| Not counted | Links the shown terms already refute; B equal to A, shifted or multiplied by a constant. The pack groups such pairs |
| Limit | 200 checks a session; steps are charged as for an answer |
| Use | A link that holds is verified knowledge. B counts as solved only when a program without A's hidden terms passes as an answer |

**Own task.**

| Item | Rule |
| --- | --- |
| Making | The Dreamer combines pieces and confirmed programs into a new program, without looking at an unsolved sequence |
| Showing | The Solver gets the first 12 terms, as with a real sequence, and may ask up to 3 more. It does not get the program |
| Judge | The interpreter: the answer must give the same 24 terms |
| Refused | Programs that fail, repeat a constant, are found by the shared table, or behave like an earlier task |
| Hardness | Only tasks with a forecast between 0.1 and 0.9; others teach nothing |
| Limit | 15% of the steps of a session |
| Kept apart | Own file and own numbers. Never part of matches, false share, random-goal success, families or `solutions.jsonl` |
| Teaches | Habits and forecasts, in separate counts that are weighed against real experience |

**Danger and guard.** An agent that sets its own tasks can grow good at its own riddles and at nothing else. Only comparisons on real
tuning sequences decide whether own tasks stay.

## 12. Pack 2

With pack 1 all practice sequences have been tried once after about 38 sessions, and second tries solve almost nothing. The Owner
decided on 2026-12-26 to enlarge the pack after phase 2; pack 2 was built the same day, from the same source commit, with the
recorded seed `aether-world-2`.

| Set | Pack 1 | Pack 2 |
| --- | --- | --- |
| Practice, of these 2,000 probe | 42,352 | 88,357 |
| Tuning A, B, C | 2,969 / 2,834 / 2,931 | 3,480 / 3,510 / 3,383, all new |
| Final test | 8,914 | 8,914, unchanged |

- 60,000 more sequences were drawn. 3,622 of them fall into a group that is closed to practice in pack 1 and were left out.
- Tuning and final test of pack 1 stay closed to practice, whole groups included.
- The agent keeps its memory, and its version is measured on the new pack before anything else changes. The planted answers of
  the Critic stay those of pack 1.
- Results of the two packs are never compared with each other.

## 13. Pack 3: the ladder of made tasks

The ladder is a second pack beside pack 2, for learning. Its sequences are not from the encyclopedia: the Lab computes each one by a program of the world's language (`world/pack/ladder.py` in `ecooorg/Aether_Lab`, manifest `world/pack/manifest-3.json`, data in `ecooorg/Aether-data` at `lab/world-pack/3/`). Numbers from `A900000` on mark made tasks.

- **Rungs 1 to 5.** A task of rung k is a short program with k operations put on it. Terms are cut as in pack 2 (below 10^12, 24 to 40 terms), with at least five different values among the twelve shown.
- **No repeats.** No task may equal, shifted, negated or multiplied, another task or a sequence of pack 2. So no exam task is ever practised.
- **Above rung 1, beyond plain search.** A task on rungs 2 to 5 stays only if the plain search (B0) does not solve it.
- **Sets per rung.** 8,000 practice, 400 probe, 600 in each of tuning A, B, C and the final test. In all: 40,000 practice and 2,000 probe tasks, 3,000 tasks in each tuning set and 3,000 in the final test.
- **Same judge and rules.** Sessions, exams and comparisons work as on any pack. The ladder has no planted cases, so the Critic's doubts are not measured on it.
- **The generator belongs to the world.** No version of the agent may contain it or read the exam sets.

## 14. Pack 4: the ladder with shared blocks

Pack 4 is built like pack 3 (`world/pack/ladder.py --shared`, manifest `world/pack/manifest-4.json`, data at `lab/world-pack/4/`), with one difference: its tasks are made from parts that they share.

- **1,500 hidden blocks**: programs of two operations that do not read earlier terms, so that they compute the same inside any task.
- **Tasks**: a block with one or two operations put on it; the second operand may be another block. The bare blocks are practice tasks, so that they can be found.
- **Sets**: 40,000 made practice tasks and the bare blocks, 2,000 probe tasks, 3,000 in each tuning set and 3,000 in the final test. Tasks with operations that the plain search solves are left out.
- **What it is for**: a world in which finding a part pays off again. It is a test bench for learning; the encyclopedia stays the outside exam.

## 15. Priced tools for a half's own network

A half may carry weights of its own, trained outside the session in a school job. The Lab gives the arithmetic and prices it; the weights and what is read into them belong to the half.

| Tool | What it does | Price in steps |
|---|---|---|
| `score(net, names, numbers)` | for every row: the sum of the vectors of its names beside its numbers, one hidden layer with GELU, one output | 1 per 32 multiply-adds; refused when the budget does not reach |
| `best_pairs(first, second, keep)` | the `keep` pairs with the largest sum of the two values | 1 per pair kept |
| `meet(..., extra, chosen)` | meeting around further parts with single chosen operations | every computed row costs its number of first terms |
