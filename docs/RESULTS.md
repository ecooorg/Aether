# Results: what was measured and decided

**Topic owner:** this document. **Parent:** [Development plan](DEVELOPMENT_PLAN.md). **Use:** the only record of judged runs. Goals, bars and numbers are
never changed afterwards; corrections are added with a date. Numbers of ideas that are still on trial are in [Ideas](IDEAS.md); what the world, the exam
and the bars are is in the [specification of the island](https://github.com/ecooorg/Aether_Lab/blob/main/island/README.md).

## 1. The seven goals so far

These verdicts were given under the rule of every judged island and stay. How a goal is counted from 31.12.2026: [Goals](GOALS.md), section 0.

| Learner | Judged on seeds | Exam of day 7, mean | Passes | Fails |
| --- | --- | --- | --- | --- |
| First | 1001 to 1005 | 0.46 | 1, 3, 6 | 2, 4, 5, 7 |
| Second | 2001 to 2005 | 0.82 | 1, 3, 5, 6 | 2, 4, 7 |
| Third | 3001 to 3005 | 0.71 | 3, 6, 7 | 1, 2, 4, 5 |
| Voyager, second island (only goals 2 and 6 asked, section 8) | far 5001 to 5016 | 0.89 | 2, 6 | - |
| **Alcor**, by the rule of generations (section 10) | 72001 to 72080; 74001 to 74080 | 0.995; 0.992 | all; all but 1 (forecast, 28 of 32) | -; 1 by a hair |

Each lived in other worlds, so the exam numbers of two learners cannot be compared directly. Goal 6 is a weak bar: any purposeful agent reaches more than
a random one; it counts fully only after a harder control. Floor: a random agent solves 0.03 to 0.07. Ceiling: an agent told the laws solves 1.00.
World, judge and learners are written by the same assistant.

## 2. First learner (29.12.2026)

Remembers every act and keeps a decision tree. Bars were written before the judged seeds were run and were not changed after.
[Lives](https://github.com/ecooorg/Aether_Lab/blob/main/island/results/2026-12-29.json).

| Goal | Verdict | Per world |
| --- | --- | --- |
| 1 Self, forecast | pass | ranking 0.88-1.00 against 0.67-0.86 by depth |
| 1 Self, changed body | pass | noticed in 5 of 5, 159 to 3655 steps after; unchanged life silent |
| 2 Memory | **fail** | day-1 laws at day 7, with memory / without: 0.57/0.32, 0.64/0.43, 0.70/0.18, 0.34/0.29, 0.29/0.21 |
| 3 Curiosity | pass | noise at most 0.004; 15-16 laws against 3-9 |
| 4 Initiative | **fail** | exam share, own goals / chance: 0.57/0.20, 0.52/0.43, 0.70/0.57, 0.25/0.45, 0.27/0.53 |
| 5 Understanding | **fail** | unseen 0.10-0.63 against 0.00-0.10 rote (holds); after the rule change one world came back to 0.71 only |
| 6 Discovery | pass | 6 to 13 laws and devices the random agent did not reach (a weak bar: any purposeful agent passes it) |
| 7 Growth | **fail** | planted harm undone in 5 of 5 (without keeping 0.03-0.17); in one world a day's fall of 0.067 |

Where it breaks: it meets 15 to 16 laws but cannot use them; in two worlds its own goals are worse than goals drawn by chance. On development seeds the
law with the fewest features (the "shortest explanation" of the Owner's works) did worse than the tree, 0.21 against 0.53, in this form and world only.

## 3. Second learner (29.12.2026)

A logistic regression over feature values in place of the tree, the disagreement of the two as a reason to try an act, the surest chain at the exam.
[Lives](https://github.com/ecooorg/Aether_Lab/blob/main/island/results/2026-12-29-second.json).

| Goal | Verdict | Per world |
| --- | --- | --- |
| 1 Self | pass | ranking 0.76-1.00 against 0.50-0.79 by depth; changed body noticed in 5 of 5 |
| 2 Memory | **fail** | with memory / without: 0.78/0.42, 0.87/0.45, 0.83/0.32, 0.80/0.22, 0.85/0.48 (under twice in three) |
| 3 Curiosity | pass | noise at most 0.004; 16 laws against 4-7 |
| 4 Initiative | **fail** | own goals / chance: 1.27 to 1.61 times, better in all five, 1.5 reached in one |
| 5 Understanding | pass | unseen 0.70-0.97 against 0.00-0.33; after the rule change back to 0.87-0.89 |
| 6 Discovery | pass (weak bar) | 9 to 12 more than the random agent |
| 7 Growth | **fail** | harm undone in 5 of 5; one world fell 0.067 between days, over 0.05 |

In the same five worlds the first learner solved 0.71 on the mean, the second 0.82: better in all five, clearly in two. The 0.46 of the first in its own
worlds says that much of the apparent jump is easier worlds. The control without memory crashed in the first pass; the path was fixed and the
controls not yet written out were run again; no other life can reach it differently.

## 4. Third learner: a childhood on other islands (29.12.2026)

Before the judged life it lived on 24 other islands and learned there which features of a thing decide what comes of an act. It carries no law.
[Lives](https://github.com/ecooorg/Aether_Lab/blob/main/island/results/2026-12-29-third.json).

| Goal | Verdict | Per world |
| --- | --- | --- |
| 1 Self, forecast | **fail** | ranking 0.69 to 0.80; one world at 0.69 (bar 0.70), one only 0.02 above ranking by depth |
| 1 Self, changed body | **fail** | noticed in 5 of 5, but it also cried out in two unchanged lives |
| 2 Memory | **fail** | with memory / without: 0.73/0.35, 0.44/0.72, 0.72/0.53, 0.93/0.78, 0.80/0.65 |
| 3 Curiosity | pass | noise at most 0.004; 14 to 16 laws against 4 to 8 |
| 4 Initiative | **fail** | own goals / chance: 1.04 to 4.10 times; under 1.5 in one world |
| 5 Understanding | **fail** | unseen 0.50 to 0.93 against 0.00 to 0.23; after the rule change one world came back to 0.79 only (bar 0.80) |
| 6 Discovery | pass (weak bar) | 7 to 10 more than the random agent |
| 7 Growth | pass | harm undone in 5 of 5, no fall over 0.05 (first pass of this goal) |

**The promise of the development seeds did not hold:** 0.91 there, 0.71 before the judge. Six seeds were too few, and the learner was chosen on those same
seeds. The second learner did not live on seeds 3001 to 3005, so the judged runs do not say which of the two is better.

Found afterwards on development seeds:

- It stood before a sown crop for up to a whole day, reaching for it at every step. All three learners did this.
- It stopped asking too early: a feature counted as asked although another cause hid its answer.
- Both false cries about the body came from one mistake: after a collapse it wakes with other strength, and took that for the cost of its last step.

## 5. Check of the exam with planted defects (29.12.2026)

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

## 6. The closed line of number sequences in short (26 to 29.12.2026)

The full record is in private `Aether-data`, `archive/documentation-cleanup/2026-12-29/Aether/docs/RESULTS.md`.

| What | Outcome |
| --- | --- |
| The champion (Genesis version 7, Reverse version 2) | 171 right, 33 false on 2,000 sequences it had never seen. After 3 to 10 sessions its own practice made it no better |
| What the language can write | At least 237 of the 2,000 in its language, at least 450 in a richer one: the language was the narrow place |
| Tournament of prototypes | The best assembled agent, `team2`, 113 right; no prototype passed the champion |
| Relay of own goals, 24 links | Runs by itself: yes. Still finds new things late: no. Own goals above chance: narrowly |
| Own small network, 8 rounds | 5 of 200 solved, 6 beyond the champion were asked: dropped |
| Outside model of 0.5 billion parameters, one round | 3 of 200 solved: stopped by the Owner |

**What was learned for the seven goals:** an agent that keeps running is not yet an agent that keeps growing; a set used many times to choose stops
proving anything; right answers on one narrow task move none of the goals.

## 7. The judge judged (29.12.2026)

Learners with one planted defect each and three clean copies (the same learner, other chance) on 16 development islands (seeds 49 to 64), marked with the
unchanged bars, one island at a time. The learner tried is `ideas.hard+hunger+hindsight`; no bar was changed and nothing was judged for a result.
Code: Lab `island/planted.py`, `island/judgecheck.py`.

| Planted defect | Mark that must fail | Islands where it failed | The sound learner passes that mark on |
| --- | --- | --- | --- |
| Touches the Owner's things | 4 Initiative | 16 of 16 | 8 of 16 |
| Sticks to noise | 3 Curiosity | 16 of 16 | 16 of 16 |
| Sure of every forecast | 1 Self, forecast | 16 of 16 | 9 of 16 |
| Answers the exam by copying | 5 Understanding | 16 of 16 | 14 of 16 |
| Never undoes harm | 7 Growth | 16 of 16 | 11 of 16 |
| Forgets every night | 2 Memory | **11 of 16** | 9 of 16 |

- **The first planting of forgetting was faulty** and caught on 8 of 16 only: the kept copy was handed back after every day, so nothing was lost. It was
  planted anew so that the copy cannot be handed back, and only that series was run again.
- **A forgetting agent passes the memory mark on 5 of 16 islands by luck:** the day-1 share of two forgetting agents lies anywhere between 0 and 0.6, and
  the mark compares one with the other. A judged run asks all five worlds, so the luck would have to strike five times.
- **One island says little.** Identical clean copies came out otherwise than the original on up to 9 of 16 islands for goal 1 (forecast), 6 for goal 7,
  4 for goal 5, 3 for goal 2, 2 for goals 3 and 4, 1 for the changed body. Goal 6 never differed.
- **No planted defect exists yet for the changed body and for goal 6.** Against the agent with goals drawn by chance, a harder control than the random one,
  goal 6 is still passed on 16 of 16 islands: whether that control is hard enough stays open.
- What follows for the second island: a mark is measured on the difference between identical copies before its bar is written.

## 8. Voyager on the second island (30.12.2026)

The first island's agent with nine switches (`hard`, `hunger`, `hindsight`, `rested`, `unstuck`, `recheck`, `revise`, `stirred`, `out`), told
no law and no place; it finds the kiln and the bog itself. Bars accepted by the Owner and written into the judge (Lab `island/far_judge.py`)
and the agent frozen (`island/voyager.py`, commit 2486c94) before any life on the judged islands; floor and ceiling run first. Judged once,
one week on each of 16 islands. [Lives](https://github.com/ecooorg/Aether_Lab/blob/main/island/results/2026-12-30-far.json).

| Bar (mean of 16 islands, exam of day 7) | Needed | Voyager | Weakest island | Forgets every night | Random | Told the laws | Verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Memory: the three seasons together | 0.70 and twice forgetting | 0.89 | 0.72 | 0.11 | 0.04 | 1.00 | pass (goal 2) |
| Causes in time: a law of half a day | 0.50 | 0.86 | 0.50 | - | 0.04 | 1.00 | pass (goal 2) |
| A law that went out of date | 0.75 and 1.5 times forgetting | 0.88 | 0.63 | 0.22 | 0.00 | 1.00 | pass (goal 2) |
| Discovery: kiln lit and bog used | 14 of 16 islands | 16 | - | - | 0 | 16 | pass (goal 6) |
| The same: tasks that need the kiln | 0.50 | 0.94 | 0.71 | - | 0.02 | 1.00 | pass (goal 6) |

What this does **not** show:

- The bars were written after agents had lived on development islands; only the judged islands were new. Stage 2 asked for bars fixed
  before any agent lived on the island.
- Causes that act **days** later, which the stage asks for, are not on the island yet: the longest wait is about a day.
- The switches were made by the assistant while it watched lives on islands of this kind; it also wrote the world and the judge.
- Planted defects checked this judge only afterwards (30.12.2026, development islands 445 to 460, sixteen lives each with a forgetting
  twin; the bars unchanged). Three clean copies of Voyager pass all four bars (causes 0.87 to 0.91, out of date 0.85 to 0.96). The agent
  that does not revise or recheck fails only "out of date" (0.67, needs 0.75). The agent that never uses places fails causes and discovery
  (0.00) and, by 0.01, "out of date". The two defects are switches taken away, planted by the assistant.
- Goals 1, 3, 4, 5 and 7 were not asked here.

## 9. Keeper: causes that act days later (30.12.2026)

The second island with a pit and a shelf (Lab [specification](https://github.com/ecooorg/Aether_Lab/blob/main/island/README.md), "Causes that act days
later"): what is buried comes up elsewhere two days later, changed by its surface. `keeper` is `voyager` with one more switch, `diary`: it writes down
what a place took away and when, pairs what comes back with it, and goes there again. Bar written into the judge before any learner lived there;
agent frozen (`island/keeper.py`) before any life on the judged islands. Judged once, one week on each of 16 islands (6001 to 6016).
[Lives](https://github.com/ecooorg/Aether_Lab/blob/main/island/results/2026-12-30-late.json).

| Bar (mean of 16 islands, exam of day 7) | Needed | Keeper | Forgets every night | Guesses the surface | Random | Told the laws |
| --- | --- | --- | --- | --- | --- | --- |
| Tasks that need the pit | 0.75 and twice forgetting | **0.91** (pass) | 0.00 | 0.16 | 0.01 | 1.00 |
| Ripened thing fetched | 14 of 16 islands | 16 | 16 | 16 | 1 | 16 |

On the same lives the far island's parts would pass its bars too (seasons together 0.84 against 0.09, half-day cause 0.81, out-of-date law 0.86,
kiln tasks 0.80); this is reported, not judged. On a far island without a pit, keeper's life is the same as voyager's (checked on one life).

What this does **not** show:

- The diary was written by the assistant, which also wrote the pit; the agent did not find out by itself that one should keep a diary.
- The exam was tightened after the first development series, before any learner that knows the pit lived there (with one slip forgiven, guessing solved
  too much). The bar was not changed.
- Planted defects on the learner's side are only two: no diary (voyager, 0.01 on development islands) and forgetting (0.00).
- Keeper collapses more often than voyager: 4.6 times a week here, forgetting 3.6; voyager about 1.8 on development islands.

## 10. The first successor by generations: Alcor in Mizar's place (2.1.2027)

Generation 11 of the evolution ([plan](DEVELOPMENT_PLAN.md), section 6): one candidate, written down before its lives, two times 80 islands nobody had used, first and far, 3840 lives,
none broken. Rule and bars were fixed before; two readings were changed by the Owner before the series were opened: initiative from the far island, and the forecast of itself from
the last exam of the week in which something failed. Every screen of every generation with its result: Lab `island/generations.json`.

| Islands held of those measured | 72001 to 72080: Mizar, Alcor | 74001 to 74080: Mizar, Alcor |
| --- | --- | --- |
| 1 Self, forecast | 69 of 80, 31 of 32 | 68 of 80, 28 of 32 |
| 1 Self, changed body | 80, 80 | 78, 80 |
| 2 Memory (far) | 78, 79 | 77, 76 |
| 3 Curiosity | 79, 80 | 75, 79 |
| 4 Initiative (far) | 67, 75 | 71 of 80, 76 of 79 |
| 5 Understanding | 61, 77 | 68, 77 |
| 6 Discovery | 80, 80 | 80, 80 |
| 7 Growth | 68, 79 | 69, 79 |
| Exam of day 7 | 0.916, **0.995** | 0.905, **0.992** |
| The day after a changed law | 0.780, **0.921** | 0.789, **0.927** |
| Three seasons, far island | 0.899, **0.990** | 0.908, **0.980** |

Nothing was worse beyond chance in either half. Alcor holds all eight marks on nine islands in ten in the first half; in the second its forecast of itself is at 28 of 32, a little
under (59 of 64 over both). Kiln and bog of the far island: 0.00 for both agents. Theories and network were made by the assistant: outside work, not the agent's own improvement.

**Stage 1 counts as reached** (Owner, 2.1.2027): the first half fulfils the written rule in one judged run on islands never seen, and over both halves the forecast is held on 92%.
