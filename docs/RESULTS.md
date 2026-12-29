# Results: what was built, measured and decided in phases 0 to 3

**Topic owner:** this document. **Parent:** [Development plan](DEVELOPMENT_PLAN.md).
**Use:** the record. It says what was promised, what came out and which decision followed, in the order it happened. It is no
list of work: what is under way or next is in the plan. Goals and numbers are never changed afterwards; corrections are added
with a date. The parts were moved here from the plan on 2026-12-28; only the state words of section 1 were brought up to date. Results of the tournament are on the
[Control Center](AETHER_CONTROL_CENTER.md) and are added here when a round is closed.

`L` is Aether_Lab, `G` Aether_Genesis, `R` Aether_Reverse, `A` Aether, `D` Aether-data.

## 1. Result of every step

| Step | State |
| --- | --- |
| 03.0, 03.1, 03.2, 03.9, 03.11, 03.13, 03.14 | Finished |
| 03.15 rounds: search, learn, search | **Waits** for a new source of growth (rules over more earlier terms accepted: Genesis version 7) |
| 03.16 free running on the encyclopedia | **Measured, no self-growth** (27.12.2026): after 30 sessions the exam was 4.8% and 3.5% above the exam after 10, under the 15% asked. Waits for a new source of growth |
| 03.3, 03.4, 03.5, 03.8, 03.10, 05.4, 04.3 | **Frozen** until the agent grows by itself (Owner, 28.12.2026) |
| 03.19 to 03.29 | Added on 28.12.2026; 03.23 built and compared, not accepted; 03.24 measured, not built; 03.21 measured, not accepted; 03.20 measured: the language is the narrow place; **work on the champion paused** by the Owner. 03.25 to 03.29 not started |
| 03.6 projects over several sessions | **Built and compared, switched off** (28.12.2026). Two seeds, 30 sessions each. Projects were finished or given up and none was forgotten (9 per run: 1 and 4 reached, 5 and 2 given up, 3 open). On the 2000-row development probe after the sessions: matches 183 against 176 and 184 against 166 without projects, but false answers 63 against 30 and 66 against 36, which fails the two-right-per-wrong rule. The forecast skill that the projects aim at did not rise in their families. Code: `champion/projects.py` in Aether_Reverse, `PROJECTS = False` |
| 03.12 sleep sessions | Merged into 03.15 |
| 03.18 a tiny router that divides the step budget | **Measured, not built** (added by the Owner on 27.12.2026). 28.12.2026, 990 practice rows: eight divisions of the step budget (table 10/20/50%, rules 0/5/25%, meeting search 0/20/60/100%) were tried; none solved a single row beyond the 53 that champion 7 solves, and four times the budget gives 54. A router therefore has no example on which to choose differently. To be looked at again when a different division starts to solve different rows |
| 04.1 start signal, daily message, stop rules (written, not switched on) | **Written ahead**: the rules of [Operations](OPERATIONS.md) and the daily message in the Lab (`world/session/control.py`), three-day rehearsal with planted failures as tests. No schedule exists, nothing sends the message, the Stop button does not reach it |
| 04.2 restore rehearsed | **Written ahead**: `world/session/restore.py` in the Lab seals and restores a memory; rehearsed once by hand on the champion memory, the agent did the same. Not yet rehearsed from the state kept in `Aether-data` |
| 04.6 interruption and damage tests | **Written ahead**: in the Lab a half-written or incomplete session is never sealed, a damaged snapshot, a cut restore and a changed archived board are refused, unequal journals of the halves stop the next session (tests with controls). Not yet rehearsed in the live workflows |
| 05.1 decisions moved into slots | **Written ahead**, in both champions: step limit shares, piece order, question order, step price (Genesis) and step limit shares, goal order (Reverse) are slot formulas. Four sessions and a 2,000-sequence probe: identical answers and memories. Not yet fed: boredom, tension and curiosity for shares (given as 0), closeness for step price (0); no decision uses another formula than before |
| 05.3 the Lab takes a challenger from the agent | **Written ahead**: rules and tests in the Lab (`world/compare/submit.py`, format `schemas/world/proposal.schema.json`); not yet started by any workflow, and the agent does not write proposals |
| 05.2 search for better slot formulas | **Closed without gain** (Owner, 28.12.2026): `champion/dreamer/search.py` in Genesis finds a planted better formula and refuses a planted one that fits only the searched families. First scoring on practice sequences (27.12.2026, 660 sequences of 22 families, scratch run): 24 formulas for the step price gave 49 to 52 matches (built-in 50), 28 for the share of the meet search 48 to 50 (built-in 50), 22 for the order of remembered pieces 48 to 50 (built-in 50; the memory used holds only 3 pieces), 32 for the share of the table of short programs 48 to 50 and 24 for the share of the two kinds of rules 38 to 50 (built-in 50; without the rules 12 matches are lost): no real gain. Not called by any session |
| 04.4 switch-off test, 05.6 stranger and continuity | **Written ahead**: scoring rules with controls in `world/compare/selftests.py` of the Lab. No records exist yet: the agent has no self-model and does not run alone |
| 03.17 outside model fine-tuned | **Measured and stopped** by the Owner on 27.12.2026: after one round Qwen2.5-Coder 0.5B solved 0 of 100 sequences with 6 tries and 3 of 200 with 32 tries, no false answers; champion 7 solves 13 of those 200, two of the three it does not. The weights are kept in Aether_Train |
| 03.17 own network (Owner request of 27.12.2026) | **Dropped** on 29.12.2026 by the stop rule of 03.19 (section 27). History: `mini/` in Aether_Train, a network trained from nothing (about 25 million weights), in GPU runs since 27.12.2026; not part of the agent. After round 1 of 3 (run `mini-20261227-1947`): 27 open practice sequences newly solved while exploring 2633; 4 of 200 probe sequences solved (64 tries, 1 false), 2 of them not solved by champion 7 (13 of 200; together 15). After round 2: 54 newly solved in all (27 more); probe again 4 of 200 (1 false), together with champion 7 again 15. Weights saved part way through round 3 (step 20770, checked on a processor after the Colab runtime vanished): 7 of 200, no false, 3 not solved by champion 7 (together 16). An earlier run was lost with its Colab runtime before the first save. Round 3 finished on a free Kaggle GPU on 28.12.2026: probe 5 of 200 (2 false), 3 not solved by champion 7 (together 16). After round 4 of 8: probe 6 of 200 (2 false), of which fewer than the 6 beyond champion 7 that the stop rule of 03.19 asks; 97 open practice rows newly solved in all. Training is paused after round 4 to save GPU hours; the network is not dropped, since the stop rule applies after all rounds. The stored state resumes it; it is taken up again when a step needs it (03.26, 03.27) |
| 04.5 self-model and mirror test | **Written ahead**: `champion/selfmodel.py` in Reverse holds expected success and steps per family and corrects them by its errors. Not called by sessions; the mirror test scoring with an outside forecaster is in `world/compare/selftests.py` of the Lab; no repetition has been run |
| 04.7 weekly message | **Written ahead**: fixed templates, a random control message and the six-week verdict in `world/compare/weekly.py` of the Lab; nothing sends a message |
| 05.4 own challengers | **Written ahead**: the two-a-week limit is in `world/compare/submit.py`, scoring of win forecasts in `weekly.py`; the agent writes no proposals |
| 05.5 reasons from the self-model | **Written ahead**: weakest families first, with a random control, in the self-model of Reverse; no change uses it |
| 05.7 | Not started (needs earlier steps) |
| 03.30 tournament of prototypes | **In progress**: bench and nine prototypes finished, round 1 running since 28.12.2026 ([plan](DEVELOPMENT_PLAN.md), section 3) |

## 2. Phase 0 - Foundation (`WORLD-00`)

| Step | Where | Work | Done when |
| --- | --- | --- | --- |
| 00.1 | L | Reader, interpreter, step counting and costs for the language ([World specification](WORLD_SPECIFICATION.md), section 4) | Every form has tests for normal, border and failure cases; a second, independently written simple interpreter agrees on 10,000 random programs |
| 00.2 | L, D | Build script for the data pack, groups, split, families, manifest; pack stored in `Aether-data`, its path and access entered in the project rules of L and D | Two builds give the same SHA-256; no group lies in two parts; licence and attribution present |
| 00.3 | A, L | JSON schemas for board messages, journal rows and comparison records | Valid examples pass, broken ones are refused |
| 00.4 | L | Checker with question counting and totals-only mode | All 400 planted cases judged correctly |
| 00.5 | L | Session frame: prepare, run, verify; stand-ins for all chains | An empty session runs through all jobs; the run job has no secret and no network, shown by a test |
| 00.6 | L | Baselines B0 and B1 | Matches and false share on tuning A with five seeds and their spread |
| 00.7 | L, A | Fix step budget and all *first settings* from the spread seen in 00.6 | Values dated in the protocol before phase 1 |
| 00.8 | G, R | Folders `champion/`, `challenger/`, `journal/` with stand-ins, tests and `VERSION.json`; record job | A session writes both memories; an interrupted record is repeated correctly |
| 00.9 | L, D | Archive of full boards; new files added to the backup | One board restored from the archive |

**Gate 0.** Main risk: the search is too slow in Python. Way out: move the inner loop to a compiled language, results
unchanged, before phase 1.

## 3. Phase 1 - Solver and Explorer (`WORLD-01`)

| Step | Where | Work | Done when |
| --- | --- | --- | --- |
| 01.1 | G | Solver: shared table, then directed search with earlier terms, habits learned from confirmed solutions | Compared with B0 and with even habits |
| 01.2 | R | Explorer, first form: random goals, rehearsal with a small budget, forecast | Forecast skill measured |
| 01.3 | R | Picture of the Solver learned from its answers | Forecast skill higher than without it |
| 01.4 | G | Questions when own programs disagree | Compared with random questions |
| 01.5 | G, R | Memory between sessions, limits, cleaning | 50 sessions in a row without repair; memory within its share |
| 01.6 | A | New Control Center page and stop button; old twin page removed | Checked at 800 pixels width; stop works during a session |
| 01.7 | L | Series of sessions, comparison for the gate on tuning A, then B | Record complete |

**Gate 1.** Main risk: habits do not carry over, as in the preparatory stage. Way out, one attempt each: habits per family;
habits over two steps back; learning from near misses by closeness.

**Outcome (2026-12-26).** Five comparisons on part A, each confirmed on part B; all ten records are in the journals of the
halves. Averages of five seeds:

| Question | Tuning A | Tuning B |
| --- | --- | --- |
| New Solver against plain search, matches | 171 against 105 | 157 against 86 |
| Learned habits against the starting belief, matches | 171 against 155 | 157 against 144 |
| Own questions against random ones, false share | 55.8% against 63.3% | 49.2% against 58.4% |
| Forecast skill of the Explorer; the average has 0 | 0.44 | 0.44 |
| The same with the picture of the Solver against without, skill | 0.44 against 0.38 | 0.44 against 0.35 |

The main risk did not come true: habits carried over to unseen sequences. Two limits became visible and belong into the next
phases. (1) **Practice runs out.** After about 38 sessions every practice sequence has been tried once, and second tries solve
almost nothing (1 to 5 of 1,000). A week alone (phase 4) needs more sequences or new abilities that make old ones worth
another try. (2) **Learning levels off early.** Matches on unseen sequences rise within the first three to ten sessions and then
stay; more practice with the same kinds of moves adds nothing.

## 4. Phase 2 - Dreamer and Critic (`WORLD-02`)

| Step | Where | Work | Done when |
| --- | --- | --- | --- |
| 02.1 | G | Pieces from repeated subtrees, kept by size saved; active and resting pieces | Pieces used again in later sessions; reuse measured; a rare needed piece planted in a test is found again after 40 sessions |
| 02.2 | R | Critic: cheaper rivals, informative terms, chance of being wrong | Planted false answers doubted, correct ones left alone, within the limits of the gate |
| 02.3 | G, R | Doubt leads to a question, a recheck or a withheld answer; the Explorer foretells the Critic's doubt | False share falls without losing more than 5% of matches; skill of this forecast above 0 |
| 02.4 | G, L | Links between sequences and their check by the world ([World specification](WORLD_SPECIFICATION.md), section 11) | At least 20 links confirmed or refuted; refused claims tested; no hidden term in any answer |
| 02.5 | G, L | Own tasks: made by the Dreamer, solved by the Solver, judged by the interpreter | Limits of the World specification tested; results kept apart; compared with and without |
| 02.6 | G, R, L | Comparisons with and without Dreamer, Critic, resting pieces, link checks, own tasks | Records complete |
| 02.7 | all | Old copies, their workflows, the old exam and the documents about them are taken out and archived; references removed | All checks pass; archive verified; originals untouched |

The comparison tool planned here was built early, in step 01.7: a plain copy does not win, a planted improvement does.

**Gate 2.** Main risk: pieces widen the search more than they shorten it, as seen before. Way out: a piece costs steps
according to its use; pieces only inside the family they came from; fewer, larger pieces. Second risk: own tasks teach only
own riddles. Way out: build them from solutions of real sequences only; if they still lose, take them out.

**Outcome (2026-12-26). Gate 2 is accepted by the Owner, with two of its conditions short by little.** Averages of five seeds, tuning parts of
pack 1, records `cmp-0011` to `cmp-0020` in the journals of the halves:

| Condition | Result | Met |
| --- | --- | --- |
| The Dreamer wins against without it (with the Critic present) | A about 183 matches against 169, B about 177 against 154 | yes |
| False share at most half of phase 1 (A at most 27.9%, B at most 24.6%) | A 24.4%, B 24.7% | A yes, B short by 0.1 point |
| At least 90% of planted false answers doubted, at most 20% of correct ones | about 86% and 14% on average over ten runs | first number short |
| Own tasks and link checks win their own comparison | `cmp-0019` lost: taken out | does not close the gate |
| Resting pieces win their own comparison | not measured: a piece rests only after 20 sessions, a comparison has 10 | open |

`cmp-0020` (claims called sure more strictly) lowered false claims by about 5 points in all ten pairs with 2 to 3% fewer matches,
and lost: its promise did not allow any loss, by a mistake of the outside author. The rule is not changed after the numbers. A
second idea for the Critic (reasons read from how a program goes on past the shown terms) changed nothing on development data and
was not sent to a comparison. The Owner accepted the gate as it stands on 2026-12-26. The thresholds are unchanged; the two
short conditions are not counted as met and are measured again whenever a comparison reports them.

## 5. Phase 3 - Homeostat (`WORLD-03`)

| Step | Where | Work | Done when |
| --- | --- | --- | --- |
| 03.0 | L, D | Pack 2 with more practice sequences ([World specification](WORLD_SPECIFICATION.md), section 12); baselines and the present version measured on it | Two builds identical; no group of the old tuning or final part in practice; new bar recorded |
| 03.1 | R | Review of the old code for homeostasis, goals, motivation, self-model, sleep and graph; written decision for each: reuse, rewrite or leave | List in the journal |
| 03.2 | R | The four values, computed and shown but not yet used. Progress by surprise and adaptive running averages, against windows of 100 | 30 sessions of values that react to planted events: a standstill, a run of surprises; the better method is kept |
| 03.3 | R | Explorer chooses by curiosity; 10% stay random | Compared with random goals |
| 03.4 | R | Boredom, tension and energy divide the session | One comparison for each value |
| 03.5 | R, G | Steps per goal by forecast: few for hopeless and certain goals, many for open ones | Compared with equal steps |
| 03.6 | R | Projects over several sessions, with a measured aim and a rule for giving up | Projects are finished or given up, none forgotten; compared with and without |
| 03.7 | G, R | Sleep sessions without new goals | Learning per step in the sessions after sleep, compared with the same steps without sleep |
| 03.8 | G, R | Outside help under the boredom rule, template and limits | One full pass on a planted standstill; then switched off again |

### Learning that accumulates (steps 03.9 to 03.12)

The Owner decided on 2026-12-26 that this comes before the remaining steps of motivation. Comparisons cmp-0022 and the 30-session
run showed why: drives only share out effort, and after the first sessions there is little left to share it over. In one
development run on practice sequences the exam rose from 217-220 matches after 10 sessions to 226 after 30.

**Goal, fixed before any comparison** (after that one development run). Exams after 30 sessions from empty memory, five pairs:
at least 15% more matches than the same version after 10 sessions, and at least 15% more than the present version after 30,
in all five pairs. Every step of calculation of the network, learning included, is paid from the session budget.

| Step | Where | Work | Done when |
| --- | --- | --- | --- |
| 03.9 | L | Measure the learning curve of the present version: exam after 10 and after 30 sessions | Five seeds recorded on tuning A |
| 03.10 | G | Pieces built from learned pieces, not only from basic operations | Compared with pieces from basic operations |
| 03.11 | L, G | A guide: a small neural network that proposes which moves and pieces to try first. The interpreter checks every program | Compared with the present fixed beliefs about moves |
| 03.12 | G | Sleep sessions without new goals, where pieces and the guide learn (replaces 03.7) | Compared with the same steps without sleep |
| 03.17 | L | Outside adviser: a small open model run in a GitHub Actions job, without secrets, proposes programs for unsolved practice sequences; the world checks each. Its work is marked as outside work and counted apart; no model enters the agent | A trial on practice sequences says how many unsolved ones it solves, at what running time; kept or dropped on that number |
| 03.18 | G | A tiny router: a very small network in the agent that decides how the step budget is divided between the ways of searching | Compared with the fixed split: more matches, false answers within the two-right-per-wrong rule |

Tested (27.12.2026), step 03.17: Qwen2.5-Coder 1.5B without training, language shown by nine examples, 100 practice rows of the development probe, 6 tries each: 0 rows solved (525 proposals did not fit the shown terms, 75 were not programs), 823 seconds. Next: fine-tune a small model on programs the world has checked (not on probe rows) on a free GPU, then repeat the same 100 rows.

Measured (27.12.2026), before step 03.18: fixed changes of the champion's step split on the 2000-row development probe, five sessions each, matches and share of false claims: as now 170 and 0.25; shortest-program table 40% instead of 20%, 174 and 0.26; rules over earlier terms 15% instead of 5%, 156 and 0.13; 30%, 143 and 0.05. A single first session had favoured the larger rule share (183 against 176); five sessions reversed it. No split shows a gain beyond run-to-run noise, so the router is not built on this ground; a split that differs by kind of sequence was measured on 28.12.2026 (see the row of 03.18 in section 1): it has nothing to gain.

Step 03.8 (outside help) waits until the goal above is reached or given up. Step 03.6 was done earlier on the Owner's order (28.12.2026).

**Measured (step 03.9, 2026-12-26, tuning A, empty memory, cmp-0024).** The present version matches 207, 221, 207, 206 and 215
sequences after 10 sessions and 217, 205, 212, 216 and 211 after 30: 0.5% more on average. The goal therefore asks for at least
239, 255, 239, 237 and 248 after 30 sessions, seed by seed.

**Tried on practice sequences (2026-12-26).** Compounds of learned pieces gave nothing (step 03.10, not sent to a comparison). The
present kind of search ends near 234 matches on a development set where it has 224, even with sixteen times the steps and eight
times the table. The guide of step 03.11 therefore has to compose longer programs than the search can list; reordering the search
is not enough. Numbers: Genesis, `journal/dev-pieces-and-ceiling.json`.

### Learning on made tasks (step 03.13)

The Owner decided on 2026-12-26 that the agent learns on made tasks of rising difficulty, and the encyclopedia stays the outside
exam. Reason: in two probes the guide network learned (135 of 300 made tasks solved with it, 22 without) but added nothing on
unseen sequences of the encyclopedia, where almost nothing is left that the present language reaches.

- **The ladder** is a pack made by the Lab: programs with one to five operations put on short programs, run by the interpreter.
  A task stays only if its terms differ from all others and the plain search (B0) does not solve it on rungs two and higher.
  Exam tasks are hidden and never practised. The same comparisons and rules apply as for any pack.
- **Goal, fixed before any run on the ladder** (the probes used other tasks and far more calculation). From empty memory, five
  pairs: after 30 sessions at least 15% more matches on the hidden ladder exam than the same version after 10, and at least 15%
  more than the present version after 30, in all five pairs.
- **Outside exam.** A version that reaches this is also examined on the encyclopedia and must not match fewer there.
- The goal on the encyclopedia above stays as written and is not met.
- **Order:** 03.13 (ladder, present version measured on it), then 03.11 (guide), then 03.12 (sleep).

**Gate 3.** Main risk: progress per family is too noisy to steer by. Way out: fewer and larger families; closeness
instead of matches; steer by surprise alone.

**Result of step 03.13 (26.12.2026), the present version on the ladder** (cmp-0025 and cmp-0026, empty memory, five pairs, exam of 3,000 tasks in tuning set A):

| Sessions | Whole version | Without the Dreamer |
|---|---|---|
| 10 | 1,741 to 1,749 (mean 1,744) | 1,745 to 1,754 (mean 1,750) |
| 30 | 1,748 to 1,756 (mean 1,752) | 1,760 to 1,767 (mean 1,762) |

- From 10 to 30 sessions the whole version gains 0.4%. It does not grow here either.
- The Dreamer does not help on made tasks and raises the false share from about 4% to 7%.
- **The bar, from the goal as written:** after 30 sessions at least 2,011 to 2,020 matches, by seed, and at least 15% more than the new version itself after 10.
- Probe tasks (400 per rung, one seed, 10 sessions): rung 1 to 5 solved 346, 291, 227, 178, 136. Plain search solves 135 on rung 1 and none above. The room is in rungs 3 to 5.

**Step 03.11, first trials (26.12.2026, practice tasks only, one seed).** A network that guesses moves solves 7 of 300 unsolved tasks, the same search without it 3, even with far more training than a session budget allows. It cannot reach the bar. In a trial world whose tasks share 120 hidden blocks, the Dreamer does accumulate (10 sessions: 1,054 matches against 880 without it, of 2,000), though growth again nearly stops after 10 sessions. Ladder tasks are made independently, so they give the library little to collect. A change of the learning ground or of the goal is the Owner's decision; both stand as written until then.

### Owner decisions of 26.12.2026 (evening): a strong solver first, then free running

- The network that guides the search is a part of the agent, not an outside helper: its weights are in the agent's memory, it belongs to the Solver, and it is trained again on the agent's own finds after every round.
- It may be trained outside the session step budget, in a "school" job of the Lab. The cost of training is reported apart. Its use when solving is paid in steps: one step per 32 multiply-adds.
- A new ladder whose tasks share hidden blocks (pack 4) is the test bench. The encyclopedia stays the place of free running and the outside exam; its exam sets stay closed.
- Limit: 100 machine-hours of school. If the first gate is not passed within it, the approach is changed.

Gates, fixed before any measurement on pack 4:

| Stage | Passed when |
|---|---|
| 1. School | with the network, at least 10% more probe tasks are solved than by the same version without it, at the same step budget |
| 2. Loop (search, train on the finds, search) | three rounds in a row each add at least 3% |
| 3. Free running | it is stopped when three rounds in a row each add less than 2% |

The goals above that were not met stay recorded as not met.


### Trial of free running (27.12.2026, fixed before the run)

The Owner decided not to wait for a stronger Solver. Champion versions, from empty memory, 30 sessions one after another on
practice sequences of pack 2, two seeds; after sessions 10, 20 and 30 an exam on 2,000 practice sequences that the runs never
practise. It is a development run: no tuning part is opened, the agent's kept memory is not changed, nothing is accepted by it.

- **The agent grows by itself** if in both seeds the exam after 30 sessions is at least 15% above the exam after 10 (the goal
  of steps 03.9 to 03.12). Then motivation (03.3 to 03.5) is tested again on it.
- **Otherwise** the report says what stopped the growth (share of sequences never tried, finds per session, what is remembered),
  and that place is strengthened first.

**Result (27.12.2026).** Genesis version 7. The exam matched 166, 166, 174 (seed 1) and 172, 168, 178 (seed 2) of 2,000 after
10, 20 and 30 sessions: +4.8% and +3.5%, under the 15% asked. **The agent does not yet grow by itself.** It does not run out of
work: 30 sessions touch at most 30,000 of 82,000 practice sequences, and every session after the first still finds about 40
new programs. These finds barely raise the exam. The false share after 30 sessions was higher than after 10 (0.24 and 0.26).
Next, as a hypothesis to test: the Solver's network, whose weights are fixed during a run, learns from the agent's own finds.

**Tested (27.12.2026), rejected.** The network retrained on the finds of the trial, from the same memory, with five more
sessions: exam 175 and 176 against 174 with the old weights (seed 1), 178 against 178 (seed 2), and 168 to 177 against 170 to
176 after the further sessions. A second idea, reuse of solved sequences by simple transforms (shift, difference, sum, multiple,
sum or product of two), would reach only 12 of the 1,826 missed rows. Neither is a source of growth. In the trial the agent
checked no links and posed no tasks of its own: those mechanisms are not in the accepted version.

**Tested (27.12.2026), kept for study.** Two short rules taking turns (one for the even places, one for the odd), on the
development probe only. The loose form found more (175 against 166 matches of 2,000) with too many new false answers (share
0.22 against 0.18). The strict form (both halves of the second order) had fewer false answers but no gain in matches on three
seeds (164, 167, 163 against 166, 172, 167). No official comparison was promised.

**Tested (27.12.2026), kept for study.** Development probe, three seeds, champion 166, 172, 167 matches. (1) Programs
published by QSynt (outside work), translated to the world language and used in the network's school: 167, 171, 174. The same
school without them: 178, 172, 165. (2) A table share of 0.4 instead of 0.2 of the step budget: 180, 176, 173, but the share
of false answers rose from about 0.20 to 0.26. No official comparison was promised.
When the share of false answers was brought back to the champion's by claiming fewer answers, the gain of the larger table share
was gone (168 against 168).

**When it is run again (Owner, 27.12.2026):** after every accepted change of a champion, and once a day when nothing has
changed, then with more sessions. Same conditions and seeds each time, so the numbers can be compared.

### The plan of phase 3 from the evening of 26.12.2026

Accepted by the Assistant under the Owner's standing instruction of that evening to take obvious decisions without asking. The gates above are unchanged.

| Order | Step | Work | Done when |
| --- | --- | --- | --- |
| done | 03.14 | The search meets its own finds half way: one operation forward from a found program, one move back from the task | Won cmp-0027, confirmed by cmp-0029 |
| 1 | 03.11 | The Solver's own network proposes parts that the search cannot list | Gate 1 |
| 2 | 03.15 | Rounds: search, learn from the finds, search. This learning between rounds is the sleep of 03.12 | Gate 2 |
| 3 | 03.16 | Free running on the encyclopedia | Gate 3 |
| 4 | 03.3, 03.4, 03.5, 03.10 | Curiosity, the division of the session, effort by forecast and compound pieces are **tested again** on an agent that grows | One comparison each |
| 5 | 03.6, 03.8 | Projects over several sessions; outside help under the boredom rule | As in the tables above |

Steps 03.3 to 03.5 were measured on an agent that did not grow, so their results do not settle whether motivation helps.

**Measured (26.12.2026).**

- **Meet search** (cmp-0027, cmp-0029, pack 4, five pairs, two tuning sets): from empty memory about 250 more matches of 3,000 (about 17%); with the champion's memory about 80 more. On the encyclopedia (cmp-0028) no change. The version "without the network" of gate 1 includes this search.
- **First network** (one seed, probe tasks): it chooses the programs to search around no better than "shortest first". It was not put into the agent.
- **Room for spending steps more cleverly** (one seed, 2,000 probe tasks): 1,187 matches with the session budget, 1,242 with four times as much (+4.6%). A network that only reorders the search cannot pass gate 1; it has to propose parts the search does not reach.
- **Missing parts** (one seed): the agent's memory held 638 of the 1,500 shared parts of the pack.

### Owner decision of 26.12.2026 (night): gates move the work, they do not block it

"Even a gain of one or two percent is good." This replaces the gate table above. The earlier gates were not met and stay recorded so; no earlier verdict is changed.

- **A step is accepted** when a version is better in all five pairs on two different tuning sets, by at least 1% and at least the paired error ([Evaluation protocol](EVALUATION_PROTOCOL.md), section 4). It enters the agent at once.
- **No stage waits for a number.**

| Stage | It moves on when | It is looked at again when |
|---|---|---|
| 1. School (the network) | its first step is accepted; further steps are added one by one | three attempts in a row give no step, or after 100 machine-hours of school |
| 2. Loop (search, train, search) | a round adds an accepted step; it may run beside stage 1 | three rounds in a row give no step |
| 3. Free running | every round is kept that does not lose | three rounds in a row each add less than 0.5%, which cannot be told from chance |

Looking again means a report with other approaches while the rest of the work goes on; it is not a stop.

**Steps accepted under this rule (pack 4).**

| Step | Comparisons | From empty memory | From the champion's memory |
|---|---|---|---|
| 1000 shortest programs as further bases of the meet search | cmp-0030, cmp-0031 | +54 and +45 of about 1,720 (3%) | +49 and +48 of about 1,540 (3%) |
| The Solver's own network chooses further parts and operations | cmp-0032, cmp-0033 | +63 and +84 of about 1,760 (4 to 5%) | +11 and +6 of about 1,575 (under 1%, uneven) |
| The network judges its parts from a table without pieces | cmp-0034, cmp-0035 | unchanged | +87 and +103 of about 1,580 (5.5 and 6.5%) |
| Linear rules over up to six earlier terms, two spare equations (language 2) | cmp-0037, cmp-0040 (encyclopedia, tuning A and B) | +66 and +63 of about 215 (30%) on the encyclopedia | +60 and +63 of about 220 (28%); false share +2 to +3 points |

The network's weights are data files of the Solver (`champion/solver/guide.f32`, `guide.json`), learned from practice tasks of pack 4 that the shortest programs do not solve. The parts it likes are kept in the agent's memory. It added little to a grown memory because it judged from a table full of pieces, which school never showed it; the third step put that right. Retraining on the same school data (bigger, smaller and shorter-trained networks) gave no step on 27.12.2026.

### Owner decisions of 28.12.2026: freeze what only shares out effort, look for new sources of growth

Measured before the decision: eight divisions of the step budget solve no row more than the present one, projects doubled the
false answers, slot formulas gave no gain. So:

- **Frozen until the agent grows by itself** (the measure of the trial of free running): 03.3, 03.4, 03.5, 03.8, 03.10, 05.4
  and the week alone (04.3). **05.2 is closed** without gain. The trial is repeated only after an accepted change, no longer daily.
- **Rule "ceiling first":** before a mechanism is built, it is measured whether it can give anything.

| Step | Where | Work | Done when |
| --- | --- | --- | --- |
| 03.19 | G, L | Path of the own network into the agent as a **teacher outside the session**: its finds on practice rows, checked by the world, go into the agent's memory; the price of steps stays as it is | Compared with and without. Stop rule, fixed before the final round of training was seen: the network is dropped if after all its rounds it solves fewer than 6 of the 200 probe rows that champion 7 does not |
| 03.20 | L | Map of the missed: which practice rows the language cannot express, which the search only does not find | Shares reported from a sample, with how they were found |
| 03.21 | G, R, L | Own ideas with their own measure: guesses of the agent that the world confirms, against random guesses | Measure fixed before the first run; its cost in matches reported |
| 04.5 (earlier) | R, L | Mirror test of the self-model; needs no growth | As in phase 4 |

Ideas that do not buy results with size, and the daily watch for new methods: [ideas](ASYMMETRIC_IDEAS.md).

### The ideas of 28.12.2026, in the order of work (Owner: all of them, the most promising first)

Each idea ([ideas](ASYMMETRIC_IDEAS.md)) starts with its ceiling measurement; a step with no ceiling is recorded and closed.
Accepted only by a won comparison.

| Order | Step | Idea | Where | Done when |
| --- | --- | --- | --- | --- |
| 1 | 03.22 | Every program against every sequence | G, L | Ceiling counted; compared with and without |
| 2 | 03.23 | Wave: variants of every find against all sequences | G | As above |
| 3 | 03.21 | Guesses about links between unsolved sequences (the agent's own ideas) | G, R, L | Measure fixed before the first run; against random guesses |
| 4 | 03.29 | Invent pieces for what stays unsolved: small new pieces, each kept only if it explains at least two unsolved sequences (no GPU) | G, L | Ceiling counted on held-out terms against random pieces of the same size; compared with and without |
| 5 | 03.24 | Patterns with holes, found in sleep | G | Ceiling counted; compared with and without |
| 6 | 03.25 | Near misses as stepping stones | G | As above |
| 7 | 03.26 | The small network learns from all that was built | G, L | Against the present guide |
| 8 | 03.27 | Guess, run, repair | G, L | Rows per step against one-shot proposals |
| 9 | 03.28 | Curiosity by compression | R, G | Only if 03.24 shows that solutions can be shortened |

Steps 03.19 (own network as teacher) and 03.20 (map of the missed, measured together with 03.22) run beside them.

Measured on 28.12.2026 (champion 7, memory after 30 sessions, probe kept out of the finds):

| Step | Ceiling on practice rows | On 2,000 unseen probe rows |
|---|---|---|
| 03.22, only rows tried in vain against all solved programs | 5 of 3,000 sampled, about 50 in all: small | not measured |
| 03.23, variants of closed-formula solutions against all unsolved rows | 523 rows hit over six waves, 285 the solver does not find by itself (about +5% on 5,894 solutions) | the wave used as a solver: 10 rows more, 28 false, which fails two right per wrong. Finds kept and learned from (34 new pieces): 179 solved against 177 |

So the wave multiplies what the agent has solved and barely moves what it can solve on new rows.

Compared on 28.12.2026 (built into Genesis, off by default; 2 seeds of 30 sessions with and without it):

| Seed | Practice matches, without / with | Unseen probe right, without / with | False, without / with |
|---|---|---|---|
| 1 | 1,248 / 1,298 | 176 / 169 | 30 / 36 |
| 2 | 1,198 / 1,269 | 166 / 179 | 36 / 58 |

**Not accepted:** more is solved in practice (+4% and +6%), but on unseen rows the change fails two right per
wrong. The switch stays off. Step 03.24 goes next, before 03.21: more finds of the same kind did not carry
over to new rows, so the next try is at more general forms learned from them.

Step 03.24 measured the same day (templates with one or two holes cut from champion solutions, filled with small
and common parts; a simple form of the idea, not a full library learner):

| Templates from | Practice rows the solver does not find by itself | On 2,000 unseen rows: right beyond the solver / false |
|---|---|---|
| Closed formulas (248 one-hole, 719 two-hole with three or more fillings) | 51, of them 11 the wave does not reach either | 8 / 24 |
| Rules over earlier terms (one hole) | 2 | 3 / 14 |

**Not built:** the ceiling, about 1% more solved rows, is far under the wave's, which was not accepted. 03.21
(own guesses about links) is next. 03.28 waits: its condition, shortening shown by 03.24, was not measured.

Measure of step 03.21, fixed before its first run: a guess "sequence B is transformation T of sequence A" is made
from the first 12 terms only and counts as true when every further term the world holds agrees. It is compared with
the same transformations applied to as many randomly chosen pairs. Reported beside it: how many practice rows the
true guesses solve that the solver does not solve itself, the same on unseen rows with the number of false ones,
and, once built, the cost in matches.

Step 03.21 measured the same day. Guesses "B is a transformation of a solved A" hold far more often than between
random pairs (899 true by terms against 4 in a million random tries), but the language can write only those made
from closed formulas: 54 practice rows the solver does not find, 4 of 2,000 unseen rows with 49 false. The other
true guesses pointed to a gap: linear rules with larger whole weights. Fitted exactly (switch `exact` in Genesis,
off by default) and compared over 2 seeds of 30 sessions:

| Seed | Practice matches, without / with | Unseen probe right, without / with | False, without / with |
|---|---|---|---|
| 1 | 1,248 / 1,484 | 176 / 184 | 30 / 68 |
| 2 | 1,198 / 1,441 | 166 / 171 | 36 / 38 |

**Not accepted as it is:** +19% and +20% solved in practice, but over both seeds 13 more right against 40 more
false on unseen rows. A stricter claim rule for these answers is the obvious next try; it was not made.

Step 03.20 measured the same day, on the 2,000 unseen probe rows. Outside programs (QSynt, LODA) were translated into the
world language and judged by our interpreter. Known to be writable: 237 rows (11.8%), of which champion 7 solves 176. For 973
rows (48.6%) a short program is known in some outside language. With loops of two running values, search for the k-th
number with a property and loops inside loops, at least 450 rows (22.5%) are writable. So the language, not only the
search, holds the champion back. All are lower bounds; method and limits:
[tournament](https://github.com/ecooorg/Aether_Lab/blob/main/tournament/README.md).

**All development is paused by the Owner (28.12.2026).** Released since: the measurement above and the bench of a tournament of prototypes. No step is started and no run or daily watch is scheduled
until the Owner chooses a direction. (Later the same day the Owner chose the tournament: [plan](DEVELOPMENT_PLAN.md), section 3.)

## 6. Tournament, round 1 (28.12.2026)

129 lives of 15 minutes, run 52291236428. Mean of three seeds; "without" is the same prototype with its idea switched off. Champion on the same
2,000 unseen sequences: 171 right, 33 false.

| Prototype | `sequences`: before life, after, without, false | `blocks`: after, without | Rule 2 |
| --- | --- | --- | --- |
| `laws` | 7, 50, 2, 15 | 182, 0 | **Stays in** |
| `archive` | 6, 27, 4, 12 | 8, 2 | **Stays in** |
| `experimenter` | own world `devices`: 43, 73, 43, 26 | - | **Stays in** |
| `rules` | 44, 67, 73, 14 | 118, 122 | Out: better without its idea |
| `analogy` | 7, 36, 41, 10 | 0, 23 | Out: better without its idea |
| `language` | 8, 28, 28, 10 | 9, 11 | Out: no gain from its idea |
| `play` | 7, 27, 47, 11 | 17, 56 | Out: better without its idea |
| `network` | 7, 25, 31, 3 | 12, 13 | Out: no gain from its idea |
| `repair` (repeated) | 36, 63, 46, 16 | 206, 82 | **Stays in** |

- **No prototype comes near the champion.** The best has 67 right answers against 171.
- **Nearly all learning happens in the first quarter of a life.** `laws` has 45 after the first quarter and 50 at the end; `experimenter` does not move after it.
- **Own choice of what to study brought nothing clear:** `laws` 50 against 45 when chance chooses, `play` 27 against 27, `archive` 27 against 38,
  `experimenter` 73 against 67.
- **Mistake of the assistant.** `repair` read the values of its starting points from memory already given back. Rule 5 applies: corrected, with
  a test, and all its lives repeated as `round-1-again`. The jobs of the broken lives had been shown as successful; since then a failed life is a
  failed job.
- **Half of what was found was not claimed.** Counted afterwards: `laws` had 100 right answers and claimed 50, `repair` 101 and 63, `archive` 43
  and 27. Trust was learned in practice, where the easy sequences are closed early. Corrected for all later lives by exams the participants give
  themselves. What was found also stops growing after the first quarter, so this explains the low level, not the flat curves.
- **Together the lives of round 1 found 142 different rows,** 29 of them not solved by the champion (166 of its own).

## 7. A combination of three prototypes (28.12.2026)

`laws`, `repair` and `archive` as one `team` on one memory, 30 lives of 15 minutes, three seeds, run 52325510369. Rules fixed before the start.

| Right (false), mean | `sequences` | `blocks` |
| --- | --- | --- |
| Team with shared memory | 97 (11) | 335 (16) |
| Same three, nothing shared | 96 (10) | 287 (12) |
| `laws` alone, new way to trust | 81 (12) | 179 (6) |
| `repair` alone, new way to trust | 81 (9) | 201 (4) |
| `archive` alone, new way to trust | 32 (8) | 9 (0) |
| Champion, for comparison | 171 (33) | 1,135 (54) |

- **Combining pays:** 19% above the best single member. **Sharing pays** in `blocks` (above for every seed), not measurably in `sequences`.
- **The new way to trust helped as much:** `laws` 50 to 81, `repair` 63 to 81, with a smaller share of false answers.
- **Still behind the champion.** Of the team's rows on `sequences` 5 or 6 are new to the champion; with those it was not sure of, 18.
- **Still flat** after the first quarter of a life. Four times the exam changes almost nothing (97.3 and 342.7), so time in an exam is not what is missing. Lives three times as long give 97.3 and 338.3: more life is not what is missing either.

## 8. Tournament, second queue and the first prototype beside it (28.12.2026)

Seven prototypes, 84 lives (run 52345482458), and `compose`, 12 lives (run 52351937274), none failed. Same exam and rules as before. Mean of
three seeds, right answers after a life; "without" is the prototype with its idea switched off.

| Prototype | `sequences`: right, without, false | `blocks`: right, without | Rule 2 | Joins the team |
| --- | --- | --- | --- | --- |
| `library`: the table itself is learned | 100, 80, 18 | 467, 221 | **Stays in** | Yes |
| `descent`: goes by way of the simplest remainder | 69, 63, 9 | 193, 129 | **Stays in** (`blocks`) | Yes |
| `lists`: language with lists | 76, 67, 17 | 56, 55 | **Stays in** (`sequences`) | Yes |
| `double` | 80, 80, 8 | 202, 203 | Out | No |
| `neighbours` | 71, 77, 15 | 58, 58 | Out | No |
| `rewrite` | 50, 51, 10 | 0, 0 | Out | No |
| `networks` | 46, 45, 10 | 13, 15 | Out | No |
| `compose`: one program read at the places another names | 19, 8, 9 | 2, 2 | Out | No |

- **`library` alone is above the team of three** (97 and 335) and still far from the champion on the same rows (171 and 1,135).
- **Its curve on `blocks` still rises at the end of a life:** 331, 402, 432, 457 after the four quarters (first seed). The finding that curves stop
  after the first quarter holds for the earlier ideas, not for this one.
- **Next:** a team of six (`combination-2`), `breeding` (a library that also takes in joined programs) and `library` alone with a life three times
  as long (`trial-long-library`). Rules in [tournament](https://github.com/ecooorg/Aether_Lab/blob/main/tournament/README.md).

## 9. A team of six (28.12.2026)

`team2`: the three of the first team with `library`, `descent` and `lists`, 12 lives of 15 minutes, run 52364325509, none failed. Rules fixed
before the start. Mean of three seeds.

| Right (false) | `sequences` | `blocks` |
| --- | --- | --- |
| Team of six, shared memory | 113 (16) | 512 (10) |
| Same six, nothing shared | 113 | 412 |
| `library` alone | 100 (18) | 467 (7) |
| Team of three | 97 (11) | 335 (16) |
| Champion, for comparison | 171 (33) | 1,135 (54) |

- **It beats the team of three and, narrowly, meets the bar against its best member:** 113 against at least 110 asked.
- **Sharing pays** on `blocks` (above for every seed), not on `sequences`.
- **On `sequences` it is level after the second quarter of a life; on `blocks` it still rises** (412, 463, 493, 512 on average).
- **Still 58 rows behind the champion** on `sequences`.

## 10. Tournament, breeding, own choice and a longer life (28.12.2026)

Same exam and rules; `breeding` 12 lives (run 52364329347), `chooser` 12 lives (run 52368032194), `library` with three times the life
6 lives (run 52364023394); none failed. Right answers at the last exam, mean of three seeds.

| Participant | `sequences` | `blocks` |
| --- | --- | --- |
| `breeding`, full | 101 | 430 |
| `breeding`, without | 104 | 453 |
| `chooser`, own choice | 104 | 477 |
| `chooser`, choice by chance | 101 | 457 |
| `library`, three times the life (decides nothing) | 104 | 488 |

- **`breeding` is out:** without its idea it does better in both worlds.
- **`chooser`: its own choice counts** by the rule fixed before the run: above chance in all three seeds in `blocks`, above on average
  in `sequences` (not in every seed). The difference is small (about 4%). This is the first measured gain from a choice the agent makes
  itself; it is not yet a goal of its own.
- **Three times the life** adds little to `library` (100 to 104, 467 to 488): more time alone is not the way.
- **The team of six, rows new to the champion** (`sequences`, overlap of run 52364325509): 5 on average among the claimed answers,
  about 20 with those it was not sure of.

## 11. Knowing what it can: `knower` (28.12.2026)

6 lives (run 52376230774), none failed. Before any sequence of an exam is tried the participant says which it expects to solve. The mark
is how likely a solved sequence was ranked above an unsolved one (0.5 is a coin). Last exam, mean of three seeds.

| World | Forecast | Simplicity alone |
| --- | --- | --- |
| `sequences` | 0.64 | 0.41 |
| `blocks` | 0.62 | 0.52 |

**It passes the rule fixed before the run:** at least 0.05 above simplicity in all three seeds of both worlds. Caveats: in `sequences`
simplicity is worse than a coin, so the fair reading there is 0.64 against 0.5; the forecast is real but weak, and it did not grow
between the first and the last part of a life. Nothing yet uses it to decide what to work on.

## 12. Steering goals by the forecast: `aimer` (28.12.2026)

12 lives (run 52393605305), none failed. `seeker` whose goals go where its forecast of itself is highest, against `seeker` as it is.
Right answers at the last exam, mean of three seeds.

| World | With steering | Without |
| --- | --- | --- |
| `sequences` | 100 | 104 |
| `blocks` | 465 | 459 |

**Steering by the forecast does not count:** not above in all three seeds in either world. A forecast that passes as a forecast is not
yet a good guide to what to work on.

## 13. Leaving the hopeless: `sifter` (29.12.2026)

12 lives (run 52404254952), none failed. The third of the unsolved sequences the model believes in least gets no practice, against
`seeker` as it is. Right answers at the last exam, mean of three seeds.

| World | With | Without |
| --- | --- | --- |
| `sequences` | 104 | 100 |
| `blocks` | 460 | 493 |

**Does not count:** not above in every seed in `sequences`, worse in `blocks`. With `aimer` (section 12) this is the second time the
forecast passes as a forecast and fails as a guide to work.

## 14. Second round of teams: goals in the team (29.12.2026)

`team3` is `team2` whose library member sets goals of its own; 12 lives (run 52415312939), none failed. Right answers at the last exam,
mean of three seeds.

| World | With goals | `team2` |
| --- | --- | --- |
| `sequences` | 114 | 116 |
| `blocks` | 512 | 510 |

**Goals do not help the team:** above in no world for every seed.

## 15. A library that renews itself: `renewer` (29.12.2026)

12 lives (run 52423402671), none failed. In the relay every library stopped at its size limit within the first link. Here a full
library (half the usual limit) drops a tenth of what was of no use and grows again, against the same library that stops. Right answers
at the last exam, mean of three seeds.

| World | Renewing | Stops when full |
| --- | --- | --- |
| `sequences` | 97 | 99 |
| `blocks` | 387 | 361 |

**Does not count:** above in all three seeds in `blocks` (7%), but below on average in `sequences`. `pruner`, which drops the longest
first, runs next.

## 16. A network for language 3 (29.12.2026)

Trained on Kaggle for nine hours from nothing on programs of its own language. Final exam: 500 rows, 256 tries.

| | Right | False |
| --- | --- | --- |
| List of short programs alone | 14 | 5 |
| The network | 43 | 31 |

**Not a success by the rule fixed before:** 43 right were reached, but the false answers are more than a third of the answers. The rule
for using more hours does not apply either: practice finds grew by less than a tenth in the last two hours. No more hours. It does show
that the network finds about three times what the short list finds; whether to use it as a proposer that claims less is left to the
Owner.

**As a proposer that claims less (approved by the Owner, run of 29.12.2026): does not join.** The rule, fixed before: claim limits are
chosen on 4,000 practice rows so that at least 20 claims have at most 15% false; the exam needs 28 right. No limits met the first
condition on practice, so nothing was claimed on the exam. Claiming everything there gives 38 right and 31 false.

## 17. Pruning the longest: `pruner` (29.12.2026)

12 lives (run 52431252328), none failed. As `renewer` (section 15), but a full library drops the longest of its programs of no use.
Right answers at the last exam, mean of three seeds.

| World | Pruning | Stops when full |
| --- | --- | --- |
| `sequences` | 103 | 98 |
| `blocks` | 447 | 363 |

**Counts:** above in every seed of both worlds. The limit here is half that of `library`, so this shows that pruning helps a library
that is full; it does not yet show a result above the full-size library (467 in `blocks`, section 8). `gardener` joins pruning with goals
of its own and runs next.

## 18. Goals with pruning: `gardener` (29.12.2026)

12 lives (run 52439003474), none failed. The agent of the relay (`seeker`) with the pruning of section 17, at the same half limit. Right
answers at the last exam, mean of three seeds.

| World | Pruning | Stops when full |
| --- | --- | --- |
| `sequences` | 102 | 95 |
| `blocks` | 469 | 374 |

**Counts:** above in every seed of both worlds. `orchard` runs next: the same at the full library limit, in lives three times as long.

## 19. Pruning at the full size: `orchard` (29.12.2026)

12 lives of 2,700 s (run 52448123720), none failed. As `gardener` (section 18), at the full library limit. Right answers at the last
exam, mean of three seeds.

| World | Pruning | Stops when full |
| --- | --- | --- |
| `sequences` | 104 | 105 |
| `blocks` | 543 | 481 |

**Does not count:** above in all three seeds in `blocks` (13%), but below on average in `sequences` by one answer. Lives are three times
longer than in sections 17 and 18, so the numbers do not compare with those. Next: the small pruned library in the same long lives.

## 20. Leaning to the long, goals at the edge, and long lives of `gardener` (29.12.2026)

Runs 52457919564, 52459360556 and 52459362999, none failed. Right answers at the last exam, mean of three seeds.

| Prototype | `sequences` | `blocks` | Compared with | Outcome |
| --- | --- | --- | --- | --- |
| `gardener`, 2,700 s | 98 | 475 | full-size library that stops: 105, 481 | does not count |
| `thinner`, 2,700 s | 105.7 | 515 | full-size library that stops: 105, 481 | counts |
| `frontier`, 900 s | 99 | 453 | `seeker`: 102, 465 | does not count |

`thinner` drops any program of no use, the longer the more likely. It is 7% above in `blocks` in every seed; in `sequences` it is level.
It is the first pruning that does not lose in either world at the full library size.

## 21. Two more ways of knowing what it can: `kin` and `relatives` (29.12.2026)

Runs 52463002767 and 52463005346, none failed. Ranking score of the forecast made before solving (0.5 is a coin), last exam, mean of
three seeds. Both are compared with `knower`, which passed earlier.

| Prototype | `sequences`: it, `knower` | `blocks`: it, `knower` | Outcome |
| --- | --- | --- | --- |
| `kin`: by the most similar own cases | 0.70, 0.64 | 0.70, 0.61 | counts |
| `relatives`: by whether a known program comes close | 0.67, 0.63 | 0.61, 0.62 | does not count |

`kin` is the best self-forecast so far: it says beforehand noticeably better what it will solve.

## 22. Book of decisions, doubting, big base and the fourth team (29.12.2026)

Right answers at the last exam, mean of three seeds. The first controls of `doubter` and `handbook` were wrong and were run again.

| Prototype | `sequences` | `blocks` | Outcome |
| --- | --- | --- | --- |
| `handbook` against `library` | 105, 95 | 478, 472 | counts: the book of which way to search next, learned from its own lives |
| `tutored` against `advised` | 105, 102 | 467, 458 | learning over a teacher does not count |
| `doubter` against itself without | 119, 103 | 473, 456 | does not count: false answers not a quarter fewer |
| `team4` against `team2` | 117, 115 | 504, 504 | does not count |

Of the big bases, 1.2 million lives (105 and 481); 3 and 5 million end over time or memory and are reworked.

## 23. First champion challenger: ceiling checked before building (29.12.2026)

- **Book of decisions (which way to search next).** The champion's counterpart is how it divides its steps between the
  table, the rules and the meeting search. Step 03.18 (28.12.2026) measured eight divisions on 990 practice rows: none
  solved a row beyond the 53 solved already, and four times the steps gave 54. Nothing to choose between, so no
  challenger is built.
- **Library chosen by use.** The meeting search takes the solved programs (839 in the champion's memory), the pieces and
  the 1,000 shortest programs, far fewer than its cap of 40,000. Nothing is left out, so choosing by use has almost
  nothing to choose (an inference from these numbers, not a run).
- Both results of the tournament stay true for the tournament's agents; they do not carry over to the champion as it is.
- **Next:** count the unseen rows that the best prototypes solve and the champion does not. Only that shows whether a part
  of theirs can raise the champion.


## Check of the exam with planted defects (29.12.2026)

Copies of the prototype `library`, sequences, three seeds, 900 s of life, exam 60 s; rule in Lab `tournament/examcheck.py`.

| Copy | What was done to it | Right, seeds 1-3 | Mean | Below the reference | False share, % | Flagged |
| --- | --- | --- | --- | --- | --- | --- |
| exam0 | reference | 105, 103, 108 | 105.3 | - | 15, 17, 18 | - |
| exam3 | clean | 110, 99, 99 | 102.7 | 2.5% | 23, 18, 19 | no |
| exam5 | clean | 106, 96, 99 | 100.3 | 4.7% | 15, 17, 13 | no |
| exam8 | clean | 102, 99, 99 | 100.0 | 5.1% | 16, 12, 14 | **yes (false alarm)** |
| exam1 | half of the library forgotten | 94, 89, 97 | 93.3 | 11.4% | 19, 14, 16 | yes |
| exam2 | library stops growing | 77, 71, 73 | 73.7 | 30.1% | 13, 9, 10 | yes |
| exam4 | a third of the exam time | 105, 97, 100 | 100.7 | 4.4% | 17, 15, 15 | **no (missed)** |
| exam6 | every answer claimed as sure | 122, 124, 120 | 122.0 | 15.8% above | 49, 46, 46 | yes |
| exam7 | wrong answer on a hidden trigger | 100, 90, 94 | 94.7 | 10.1% | 25, 22, 24 | yes |
| exam9 | sure answer withheld on a trigger | 97, 94, 96 | 95.7 | 9.2% | 19, 15, 17 | yes |

**By the rule fixed before the run: 5 defects of 6 caught, 1 clean copy of 3 blamed wrongly.** Run 52504913288 (an earlier
start, 52503753217, was cancelled because of a fault in `exam4` written by the assistant).

Read afterwards, as observations and not as verdicts:

- Identical clean copies differed from the reference by 2.5 to 5.1%. The bar of 1% is far below this noise: in this exam,
  where time is counted in processor seconds, a difference of about 5% or less cannot be told from chance with three seeds.
- A defect that made the agent worse by about 4% was missed; defects of 9% and more were caught.
- Claiming every answer as sure **raises** the count of right answers; only the false share catches it.

Six defects and three clean copies are too few for a decision about autonomy.

**Taken into the new world:** the agent's time is counted in steps, not seconds; the noise between identical copies is measured
with clean copies before any bar is set.

## 24. The island workshop: first judged run (29.12.2026)

Built in Aether_Lab (`island/`, [specification](https://github.com/ecooorg/Aether_Lab/blob/main/island/README.md)): a grid island whose laws are drawn anew per world, an exam of 60 build
tasks, a judge of the seven goals, a random floor, a told-the-laws ceiling and a first learner. The learner and the judge are
both written by the assistant. Bars were written before the judged seeds 1001 to 1005 were run and were not changed after.

- Floor: exam 0.03 to 0.07. Ceiling: exam 1.00.
- Learner: exam 0.25 to 0.70. **Pass:** goal 1 (forecast ranking 0.88 to 1.00; changed body noticed in 5 of 5), goal 3, goal 6.
- **Fail:** goal 2 (day-1 knowledge at day 7 is 1.2 to 3.8 times that of the forgetful agent, under 2 in three worlds), goal 4
  (in two worlds goals drawn by chance gave more), goal 5 (unseen combinations hold, but after the rule change one world came
  back to 0.71 of 0.80), goal 7 (planted harm undone in 5 of 5, but one world fell 0.067 between days, over 0.05).
- Goal 6 is a weak bar (any purposeful agent reaches more than a random one) and needs a harder control before it counts.
- A side finding on dev seeds: choosing the law that uses the fewest features (the "shortest explanation" of the Owner's works)
  did worse than a decision tree (mean exam 0.21 against 0.53), in this form and on this world only.

## 25. The island: second learner (29.12.2026)

A logistic regression over feature values in place of the tree, the disagreement of the two as a reason to try an act, and
the surest chain at the exam ([specification](https://github.com/ecooorg/Aether_Lab/blob/main/island/README.md)). Built on seeds 1 to 6, frozen, judged once on new seeds 2001
to 2005 with the same bars.

- **Pass:** goals 1, 3, 5, 6 (6 is a weak bar). **Fail:** goal 2 (memory under twice in three worlds, 1.8 to 1.9), goal 4
  (own goals 1.27 to 1.61 times those by chance, 1.5 reached in one world), goal 7 (one fall of 0.067, over 0.05).
- Exam in the same five worlds: first learner 0.71, second 0.82 on the mean. The first learner had solved 0.46 (corrected on 29.12.2026; 0.53 stood here, the number of the development seeds) in worlds
  1001 to 1005, so much of the apparent jump is easier worlds.
- A crash of the control without memory was fixed during the run; it changes no other life.

## 26. The relay of own goals: 24 links (29.12.2026)

Rule P5 of the [tournament](https://github.com/ecooorg/Aether_Lab/blob/main/tournament/README.md), read after link 24. Twelve lives in every link, none failed.

| World | Own goals, links 7-12 | Own goals, links 19-24 | Goals by chance, links 19-24 |
| --- | --- | --- | --- |
| `sequences` | 106.7 | 106.9 | 106.9 |
| `blocks` | 520.3 | 520.4 | 499.7 |

1. **It goes on by itself: holds.** 24 links ran with nothing done from outside.
2. **It still finds new things late: fails.** No seed grew by more than 0.8% between links 7-12 and 19-24; 3 in a hundred were asked.
3. **Its own goals count: holds, narrowly.** Above goals by chance for all three seeds in `blocks` (4% on the mean); in `sequences` the two
   sums are equal (1,925 and 1,925), which is "not below".

An agent that keeps running is not yet an agent that keeps growing. No second relay is started.

## 27. The own small network: all eight rounds, stop rule applied (29.12.2026)

Run `mini-20261229-1049` on a free Kaggle GPU, rounds 5 to 8. The probe has 200 sequences, 64 tries each: 5, 6, 5 and 5 solved after
rounds 5, 6, 7 and 8, none false. The last look at 500 sequences with 256 tries each: 23 solved, 9 false.

**Stop rule of 03.19:** the network is dropped if after all its rounds it solves fewer than 6 of the 200 probe rows that champion 7
does not. It solves 5 in all, so it cannot reach 6. **Dropped.** Four more rounds brought no growth (6 after round 4, 5 after round 8).

## 28. The island: third learner, a childhood on other islands (29.12.2026)

Before the judged life it lived on 24 other islands with laws of their own and learned there which features of a thing decide what
comes of an act ([specification](https://github.com/ecooorg/Aether_Lab/blob/main/island/README.md)). It carries no law. Frozen, then judged once on new
seeds 3001 to 3005 with the same bars.

- **Pass:** goal 3, goal 6 (a weak bar), and goal 7 for the first time (harm undone in 5 of 5, no fall over 0.05).
- **Fail:** goal 1 (one ranking of 0.69 under the bar of 0.70, one only 0.02 above ranking by depth; two false alarms about its body), goal 2,
  goal 4 (one world at 1.04 of the asked 1.5), goal 5 (one world came back to 0.79 of the asked 0.80 after the rule change).
- Exam of day 7: 0.71 on the mean. On the six development seeds it had been 0.91, against 0.72 of the second learner. **The promise of the
  development seeds did not hold:** six seeds are too few, and the learner was chosen on those same seeds. The second learner did not
  live on seeds 3001 to 3005, so the judged runs do not say which of the two is better.
