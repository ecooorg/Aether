# Twin experiment — preparatory stage, closed

> **History.** Retired on 2026-12-26: the twin experiment no longer exists. Its code is kept in `ecooorg/Aether-data` under
> `archive/twin-stage-2026-12-26/`. Current: [agent development strategy](AGENT_DEVELOPMENT_STRATEGY.md).

**Closed on 2026-12-26 (Owner decision).** The rounds were stopped at 04:45 UTC after 71 rounds with no kept improvement.
The current program is the [agent development strategy](AGENT_DEVELOPMENT_STRATEGY.md); where the two differ, the strategy
counts. This document stays as the record of what was tried and found. Until the old copies are taken out, its
description of their exam, promotion and rollback stays correct.

Owner decision, 2026-12-25. The development program of Aether_Genesis, Aether_Reverse and Aether_Lab consists of
one thing: experiments on the isolated copies (twins) of the two agents with the mechanisms built on 2026-12-24.
Every earlier research program and automatic process is retired.


## What is researched

Motivation, initiative and pseudo-consciousness inside the agents: an idea generator that notices, asks and
proposes by itself. Self-improvement tests and develops it. The agents keep two different mechanisms: Reverse
forecasts its own results and asks about its mistakes; Genesis combines parts into ideas, tries them and selects.
The goal is twins that are better than their parent agents.

## Goal and approach

Agreed with the Owner on 2026-12-25. Every plan and setting is measured against this.

**Goal.** Two agents, Genesis and Reverse, develop in competition a mechanism of initiative and motivation and,
through it, ideas of their own that improve their own algorithms and code. Meaningful autonomous behavior is the
aim. In the ideal course the agents continue on their own, under the Owner's control, improving their code with the
mechanisms they have.

**Now.** The agents are very weak when they start from nothing, so strong outside models build working mechanisms
into them, which the agents then test and develop further. Outside help is expected to bring most progress at this
stage; the agents' own initiative may give nothing yet.

**Rules that follow.**

1. Outside help aims at the goal itself: the idea generators and motivation, not only skill at tasks.
2. An agent must be able to change what was built into it, or it only uses somebody else's mechanism.
3. Independence is measured separately: how many of an agent's own ideas moved a score, and how many were kept.
   Today the agent chooses the direction of its own idea and a model writes the code.
4. Own cycles are never switched off: while outside ideas wait, at least one cycle in four is the agent's own.
5. Outside help is reduced as the results of the agents' own ideas grow.
6. Frugality (Owner, 2026-12-25). The goal is to be reached locally, by the agents' own algorithms, with no huge
   language model inside them. Outside models are builders for this early stage, not parts of the finished agent.
   A mechanism that needs no model call is preferred, and the model tokens an agent spends are counted. Today an
   agent's own idea is still written into code by Gemini; that dependence has to be removed.
7. Before an injection is prepared, open sources are checked for current work on initiative, motivation and idea
   generation in agents, and the best applicable method is tried. What was taken, and from where, is recorded below.
   Before it is queued, an injection into a solver is run on published tasks with the [injection check](https://github.com/ecooorg/Aether_Genesis/blob/main/scripts/check_injection.py)
   (Aether_Genesis): it must not raise, take over 1.25 times the current running time, or leave every answer as it was.

**Not there yet.** There is no real competition: each twin is compared only with its own parent. Competition between
the agents has to be designed separately. Moving anything into the live agents, or letting them work on their own,
needs a separate Owner decision.
8. Telling right from chance (Owner, 2026-12-25). At this stage this skill is delegated to strong outside models.
Fully self-directed improvement returns to the agents once, with that help, mechanisms that really work have been
built inside them. The exam runs candidates without network access, so the delegation takes the form of a model's
knowledge written into the agent ahead of time, not of a model called while it solves.

## Several ways to the goal

The Owner asks to approach the goal from more than one side and to try unusual methods, not only the current line.
Such a trial runs apart from the exam and changes no promotion rule until the Owner decides so. The first one is the
[code bench](https://github.com/ecooorg/Aether_Reverse/tree/main/codebench): ready-made rules that rewrite code. On 22
tasks they fully improved 12, partly 5 and left 5 as they were, with no test broken (2026-12-25).

The second trial is the [life bench](https://github.com/ecooorg/Aether_Reverse/tree/main/lifebench): free actions with no
task between easy and hidden tasks. Blocks built from its own solutions raised the hidden tasks solved from 12.4% to
21.7%; choosing what to do in free time added almost nothing over doing it at random (300 worlds, 2026-12-25).

A third bench, [askbench](https://github.com/ecooorg/Aether_Reverse/tree/main/askbench), gives the agent a world that answers: it chooses an input and sees what a hidden rule makes of it. On 300 worlds, asking the input on which the still possible rules disagree most solved 87.2% of rules with one question each, against 76.0% for a random ordinary input; with 18 questions shared by 12 rules, moving on once sure solved 99.7% against 93.4% for an even split. The method is a known one, written by us, and it needs the full list of possible rules, which real tasks do not give. Nothing was moved into an agent.

Without the list of possible rules, holding only 12 guesses of its own, the agent gained just 1 to 3 points from choosing questions on 300 worlds. Raising the tries for inventing guesses from 300 to 10000 per answer took it from 42% to 94% to 98% (60 worlds, 4 questions per rule): the limit is inventing the right guess, not asking.

With memory of pairs of steps taken from its own answers, the same agent improved as it went in worlds whose rules share pieces: 75.5% against 57.7% without memory on the last ten of 30 mysteries (200 worlds), while random pairs gave nothing and worlds without shared pieces lost 0.7 points. Knowing the true pairs gave 88.5%. The shared pieces were put there by us, and nothing was moved into an agent.

### Injection plan, 2026-12-25 evening to 2026-12-26 morning

Owner approved: 24 checks, one every 30 minutes (at :10 and :40 UTC, first 21:40, last 09:10), up to 12 injections per
agent, at most one per agent per hour. At each check the author reads the verdicts, repairs failures, and may change
this plan and the next items according to the results (Owner permission, 2026-12-25). At least one cycle in four stays
the agent's own.

Owner permission, 2026-12-25, for these 12 hours: actions in the four twin folders of the two agent repositories and
in Aether_Lab need no further confirmation. The exam, the promotion rules and the originals stay as they are.

| Twin | Item | Up to | Part |
| --- | --- | --- | --- |
| Genesis | G1 pairs of steps from solved published tasks, written into the code ahead of time | 3 | solving |
| Genesis | G2 search order: what was right more often is tried first | 3 | solving |
| Genesis | G3 joining two found solutions | 2 | solving |
| Genesis | G4 choosing parents by difference, not only by the total score | 4 | parents |
| Reverse | R1 acceptance forecast calibrated on its own past records | 4 | history |
| Reverse | R2 strength of trust in a task family fitted to data instead of set by hand | 4 | archives |
| Reverse | R3 task choice by Thompson sampling | 4 | choice |

Queued only if it changes answers or forecasts on published or own past data and takes at most 1.25 times as long. If
it does not pass, the cycle is left to the agent. After three injections into one part with no score moved, the next
item is taken. No promised gains.

Check 1 (21:40 UTC): nothing queued. G1 is held: the solved programs are in the Lab's private store, and statistics
from them do not go into a public repository without the Owner's yes. G2 with a hand-written order (plain constants,
short programs) gave no more correct answers on published tasks than the present order. R1, a calibration layer on the
acceptance forecast, gave no gain on 999 own records (squared error 0.1040 against 0.1035 on the later half).

Check 2 (22:10 UTC): 45 rounds so far, none kept; 24 left every score exactly as before, 15 gave no measurable gain,
4 could not be judged, 2 produced no candidate. Adjustment: an injection must change what the examined entry function
returns (`solve`, `forecast`, the choice), not a helper beside it. Next in line are the items that can be tested before
queueing: G3 (joining two solutions, on published tasks) and R2 (forecast trust and half-life, replayed on own records).
G4 moves later: there is no open data to test parent choice on.

Check 3 (22:40 UTC): `inj-join-1` queued for Genesis (when no program fits, a number from pairs or segments is joined
with a plain one). On published tasks it changes answers on 5 tasks at 1.04 times the running time; with one example
held out it is right 162 times in 210 against 161, which is a very small gain. R2 was not queued: trust and half-life
chosen on the earlier half of 999 own records made the later half worse (squared error 0.1117 against 0.1035).

Check 4 (23:10 UTC): `inj-join-1` left every score exactly as before. Filling places only when nothing fits seems not
to reach the examined tasks. The one positive sign so far is a small rise from reordering fitting programs by how many
others agree with them (not kept). Next for Genesis: a stronger form of that reordering, checked on published tasks
with one example held out before queueing.

Check 5 (23:40 UTC): three stronger orderings by agreement were all clearly worse on published tasks (112 to 123 right
first answers of 210 against 138), so nothing was queued for Genesis. R3 queued for Reverse as `inj-thompson-1`: in a
replay of 40 choices on own records it picks another task in 39, over 33 different tasks instead of 13, at 1.03 times
the running time. Whether that is better cannot be told from records; the exam decides.

Check 6 (00:10 UTC): `inj-thompson-1` reached the examined choice: the choice score rose from 0.2588 to 0.2617, which the
exam counts as no measurable gain, and nothing was kept. Choice is a place where a change does move a score. Next for
Reverse: one more form of it (how wide the draw is). At most two such follow-ups, because picking variants by the
exam's own numbers would fit the exam rather than improve the agent.

Check 7 (00:40 UTC): queued `inj-thompson-2` for Reverse (a wider draw; in a replay 35 of 40 choices differ from the
present ones, 1.05 times the running time) and `inj-parts-1` for Genesis (two more reducers: spread, last minus first).
The latter changes answers on 22 published tasks at 1.22 times the running time, close to the limit of 1.25, and gives
no more right answers there (161 of 210); the exam's unseen tasks decide. Fuller forms with more parts took 1.31 to
1.38 times as long and were not queued.

Check 8 (01:10 UTC): `inj-thompson-2` moved the choice score slightly down (0.2479 to 0.2458), so the wider draw is not
better and this line is closed. `inj-parts-1` has not been examined yet. 57 rounds so far, none kept. Next for Reverse:
the history score, by a form of the forecast that first passes a replay on own records.

Check 9 (01:40 UTC): `inj-parts-1` gave the largest rise so far, composed tasks 0.3325 to 0.3917 and solving 0.3463 to
0.3733 (families 0.3600 to 0.3550), which the exam still counts as no measurable gain, so it was not kept. More parts is
the line to follow for Genesis, made cheap enough to stay under 1.25 times the running time. The same change is not sent
again in the hope of a luckier draw. For Reverse, simple forms of the forecast gave nothing on own records, so `history`
is left; queued `inj-trust-1` (fitness of a pair leans less on the average; replayed error 0.1180 to 0.1156 on the later
half of 766 own attempts, within noise on the earlier half).

Check 10 (02:10 UTC): `inj-trust-1` moved the archives score slightly down (-0.3664 to -0.3700): the gain replayed on own
records did not carry over, as with the first Reverse injection. Reverse's history, archives and choice forms have now
each been tried; a further Reverse injection is queued only for an idea that is new in kind, otherwise its cycles stay
its own. Next: more parts for Genesis within 1.25 times the running time.

Check 11 (02:40 UTC): queued `inj-parts-2` for Genesis: `inj-parts-1` plus two more numbers
made from a list (count of the largest, count of the smallest), for short derivations only. On the
published tasks: 19 answers change, 1.12 times the running time, and no rise in held-out answers.
Two wider sets took 1.26 and 1.25 times and were not queued.

Check 12 (03:10 UTC), analysis: `inj-parts-2` waits for the round of 03:18; no round has ended since
check 11. More parts now cost time, so the next step is speed. A profile on five made-up tasks shows
that most of the search goes into building full programs that are then thrown away because their
first answer is already wrong. Next for Genesis: test the first answer before building the program,
and spend the time saved on more parts, still within 1.25 times.

### Second half of the night: a game between the copies

Owner decision, 2026-12-26 (after check 12): twelve checks of small changes gave no kept improvement, so the second
half uses strong, direct changes in the copies, made with the external model. The exam, the promotion rules and the
originals stay as they are. Code placed directly in a copy is an injection, not a kept improvement.

First direct change: Reverse's copy got `curiosity.py`, Genesis' copy got `habits.py` and
`play_session.py`. Reverse invents tasks by building on earlier ones that proved interesting, forecasts whether
Genesis will solve them, and prefers tasks that are neither certain nor hopeless. Genesis sees only examples, solves
within a fixed budget and learns from its own solutions which step to try after which. No language model is used. Both
remember between sessions (`twin_generations/play/` in Aether_Genesis). Sessions are started at the checks, not by a
workflow.

Known ideas behind it: stepping stones kept in an archive ([Darwin Gödel Machine](https://arxiv.org/abs/2505.22954)),
a proposer and a solver without outside data ([Absolute Zero](https://arxiv.org/abs/2505.03335)), learning from one's
own solutions ([DreamCoder line of work](https://arxiv.org/abs/2310.19791)).

Results on new tasks, same budget: over 8 separate games of 400 rounds, 47.1% solved with learned habits, 26.2%
without, 25.8% with the same habits under shuffled names (8 x 60 tasks). On randomly drawn tasks 69.0%, 66.5% and
67.9%, a small difference that may be chance. An earlier form, in which Genesis kept whole groups of steps as new
steps, gave no gain and was dropped. Limits: the steps were chosen by hand, and Reverse shapes its tasks around the
Genesis that has habits, which favours that side. Whether anything carries over to the exam is not known.

`inj-parts-2` was not kept (03:18 UTC round): composed 0.3833 to 0.4167, solving 0.3792 to 0.3958, families and
parents unchanged. Both forms of this change moved the same two scores up, each time within noise.

Next steps for checks 13 to 24, in this order, changed by results: (1) Genesis asks: when several answers fit, it
chooses an input and asks for its result, because 21 to 27% of its answers in the game fit the examples and are still
wrong; (2) Reverse forecasts better: its error in the game is 0.24, no better than always saying one half; (3) both
sides invent and solve, with a score for each; (4) habits learned in the game go into Genesis' real solver and take the
normal exam; (5) near misses of the exam become stepping stones for later ideas instead of being thrown away. A longer
game session runs at each check and its row goes into the journal.

Check 13 (03:40 UTC), step 1 done: Genesis asks. While its own answers disagree, it asks for the result on the input
where they disagree most, at most three times per task. Over 8 games with 80 new tasks each: no questions 47.5%, as
many extra examples on random inputs 53.6%, its own questions 60.2%, with 0.48 questions per task on average. Asking
costs extra search time: four times the search budget without any question gives 62.2%. Now in Genesis' copy and used
in every session. No round ran since check 12.

Third session in the copies (400 tasks): tasks grew from 4.0 and 4.6 steps in the first two sessions to 5.9, close to
the ceiling of 6 set by hand. On 100 new tasks Genesis solved 30% with habits, 17% without, 23% with shuffled ones, 42%
with its own questions and 34% with random extra examples. On randomly drawn tasks habits did not help (54% and 55%).
Next: Reverse forecasts by keeping its own picture of what Genesis has learned.

Check 14 (04:10 UTC), step 2 done: Reverse forecasts by rehearsal. Before giving a task it tries the task itself, with
a third of Genesis' tries and with the habits it has seen in Genesis' answers, and learns how much its own success
says about Genesis'. On the same 8 games of 400 tasks the squared error fell from 0.234 to 0.162 (0.25 is always
saying one half); a picture of the habits alone gave 0.211, 100 tries 0.205, 300 tries 0.195. In whole games of its
own (6 of 300 tasks) it was 0.16 to 0.18 against 0.22 to 0.24. Side effect: these games grew less deep, 4.2 steps
against 4.8. Now in Reverse's copy; the ceiling on steps rose from 6 to 10.

Fourth session showed tasks padded with steps that cancel out (reverse twice); such tasks are now refused. Fifth
session, 400 tasks: 148 solved, forecast error 0.15, 3.9 steps on average. On 100 new tasks: habits
19%, none 12%, shuffled 18%, own questions 33%, random examples 24%. Randomly drawn tasks: habits 60%, none 64%.
Round of 03:48 UTC: both agents' own ideas left every score as before (69 rounds, none kept).

## Outside research

Methods worth testing here. An entry is a candidate, not a result of this project.

| Seen | Work | What could be taken | Model needed |
| --- | --- | --- | --- |
| 2026-12-25 | [Intrinsically motivated goal exploration](https://arxiv.org/pdf/1708.02190) (IMGEP) | the agent invents goals and picks those where its competence is improving fastest | no |
| 2026-12-25 | [MAGELLAN](https://arxiv.org/html/2502.07709v3) | predict learning progress for goals never tried, from similar ones | the original uses one; the estimate need not |
| 2026-12-25 | [Stitch library learning](https://arxiv.org/abs/2211.16605v2) | turn repeated fragments of solved programs into new building blocks | no |
| 2026-12-25 | [Darwin Gödel Machine](https://arxiv.org/abs/2505.22954) | keep an archive of different variants, not only the best one | yes, to write the changes |
| 2026-12-25 | [Hyperagents](https://arxiv.org/pdf/2603.19461) | let the procedure that proposes changes be changed too | yes |

### Review of 2026-12-25

Chosen for the agents, in this order. A small form of (1) with (2) is queued for Genesis (`inj-selftask-1`) and of (3)
for Reverse (`inj-progress-1`). On published tasks `inj-selftask-1` changed no answer, so a refusal is expected: its
self-made tasks only reach one step past the present parts. On a replay of old records `inj-progress-1` changed 6 of 42
task choices with the same later acceptance.

1. Self-invented tasks ([PowerPlay](https://arxiv.org/pdf/1112.5309)): the agent looks for the simplest task it cannot
   yet solve, then for a change that solves it without losing earlier ones. Tasks can be made locally by running a
   program built from known parts, so each has a checked solution and needs no model.
2. A growing library of parts ([Stitch](https://arxiv.org/abs/2211.16605v2)): fragments that recur in solved programs
   become new building blocks, which widens what (1) and the solver can reach.
3. Motivation by learning progress ([IMGEP](https://arxiv.org/pdf/1708.02190)): work goes where results improve
   fastest. For Reverse this can be the drop in its forecast error.
4. Competition through tasks ([POET](https://arxiv.org/pdf/1901.01753), minimal criterion coevolution): each agent
   invents tasks it can solve and the other cannot. Needs a separate Owner decision, since it goes beyond twins.

Put aside for now: a bandit choosing among mutation operators
([a study on program repair](https://arxiv.org/html/2306.05792v2) found no more bugs fixed than with random choice),
and variant archives, which need a different promotion gate.

Risk for all four: success on self-made tasks may not raise the exam score. Each is judged by the exam.

### New parts (loop invention), 2026-12-25

`inj-invent-1` (kept in Aether_Genesis, not queued) lets the solver build small loops with memory from a grammar and
keep those that open the most self-invented tasks. On 105 published tasks, given three examples each, solved tasks went
from 75 to 73 and none was gained. Some new loops are right: for 30 unsolved tasks one fitting all examples exists in a
few cases. But a few examples are matched by chance by many loops, and neither the simplest loop nor a majority vote
picks the right one. The limit is telling right from wrong, not making parts. Next: use what a task states in words
(its description and declared constants) to choose among fitting programs.

### Checking programs against the words of a task, 2026-12-25

`inj-reading-1` (first in Genesis' queue) reads properties out of a task's description (the value for an empty list,
the range of a count, whether order matters, whether a longest length can shrink) and puts programs that break them
behind the others. The rules were written by Claude; correct reference solutions of all 30 published task families
pass them. On 105 published tasks with three examples each, solved tasks went from 75 to 78 with none lost. The
published tasks were seen while writing the rules, so only the exam's tasks are a clean test.

The exam could not judge `inj-reading-1`: the changed copy returned no answer. It ran 1.8 times as long as the current
solver, the likely cause (not confirmed). `inj-reading-2` searches each task once, falls back to the old answers on any
error and runs 1.11 times as long, with the same solved tasks; it is queued first.

### Reverse: factor analysis of past attempts, 2026-12-25

A small logistic model over counts of earlier successes and failures
([Performance Factors Analysis](https://arxiv.org/pdf/1501.02732)) was tried on 999 Reverse records as a correction of
its acceptance forecast. On the later half its squared error was 0.1031 against 0.1035 now, which is noise, so nothing
was queued.

## The chain

1. Candidate: `twin-round.yml` (agent's own idea, code written by Gemini); by hand also
   `strategic-injection-intake.yml` or `twin-candidate.yml` (reviewed patch).
2. Exam: `siie-behavior-evaluate.yml` in Aether_Lab, the only place where candidate code runs.
3. Promotion into a twin: `twin-promote.yml`, only for a candidate judged better.
4. Post-check: Lab's `siie-behavior-evaluate.yml`, then `twin-post-check.yml`.
5. Undo: `twin-rollback.yml`. Weekly generations: `twin-pair-sync.yml`.

Live agent sources are never changed. Self-evolution of the live agents needs a later Owner decision.

## The loop

`control-center/scheduler/` (Worker `ecooorg-scheduler`) runs the chain by itself. For each agent: its idea
generator (`twin-round.yml`) proposes one change, the model writes the code, the Lab examines it, a candidate
judged better goes into the twin, is examined again and is kept or rolled back. The verdict returns to the
generator; a change that leaves every score exactly as before is reported as having had no effect, and the
model is told so for the next one. Attempts and comparisons are kept in `ecooorg/Aether-data`,
`lab/twin-history/`. One exam runs at a time. Every 6 hours, and on request, twins are compared with their parents.

The Owner starts and stops it in the Control Center (`docs/AETHER_CONTROL_CENTER.md`). Nothing starts until a
button is pressed; a run lasts 72 hours.

## Outside ideas

While the agents' own generators are weak, ideas may come from outside: Gemini (button), a chat assistant (the
request waits in the agent repository, see the rule in `AGENTS.md`), or text the Owner pastes from any model.
They wait in `twin_generations/outside.json`; an outside idea takes a whole cycle in place of the agent's own, at most
three in a row, passes the same exam and is counted separately. These files and the brief are public like the
repository: they hold code, scores and ideas, never hidden tasks or private data.

## Injections

Owner decision 2026-12-25: while the agents are weak, an outside model may also write working code into a twin, not
only suggest it. An injection is a file `twin_generations/injections/<id>.json` (new files and exact edits) queued
under the same id (`inj-...`). Its cycle uses no model call: the file becomes the candidate and meets the same exam,
promotion, post-check and rollback. It is shown and counted as ready-made code, never as the agent's own result. A
kept injection is carried into later twin generations; the originals do not change. The author does not read the
exam tasks or exam code.

First injections (both by Claude, 2026-12-25):

| Twin | What it adds | Author's own check, not the exam |
| --- | --- | --- |
| Genesis `inj-fold-1` | loop synthesis: builds recurrences over the list and keeps the most agreed one | published tasks with one example held out: 79 of 105 solved, 75 before |
| Reverse `inj-experts-1` | mixture of experts for forecasts and expected fitness | replay of its own lab records, later half: fitness error 0.057 from 0.125, validation error 0.103 from 0.136 |

## Idea generators

Built by Claude, so none of it counts as the agents' own work. Since 2026-12-25 both keep a short journal of judged
changes and tell the model that writes the next one what was already refused. Genesis builds ideas only from code the
exam can reach and credits each verdict to the place, the move and the ingredients of an idea. Reverse turns its
attention to the parts whose scores react to changes, and its question names its score there and what the last
refusal suggests. The generators are the experiment's own code in `scripts/`, not twin files: the exam cannot judge
them, so these changes did not pass through it. They are covered by tests; their worth shows only in the
independence count.

## State

- The loop, both generators and the injection route are built (2026-12-25) and covered by tests.
- A candidate written by an agent's own generator has not yet passed the exam.
- Both first injections were judged and refused on 2026-12-25 (`inj-fold-1`: solving 0.396 against 0.401;
  `inj-experts-1`: archives worse, history slightly better). The authors' own checks did not carry over to the exam.
- Careful versions are queued (`inj-fold-2`: the synthesized answer only takes the last place; `inj-experts-2`: only
  the acceptance forecast changes).
- The generators are simple first versions; many candidates may be rejected.

## What is retired

Lab submissions of the agents, the Lab session and ledger rounds, ACE, the Arena and continuity monitor, the
Reverse pulse, sleep, measurement, digest, self-repair, old evolution rollback and owner chat console, the Genesis
Stage A matrix and Gemini research. Their last workflows and documents are in the private repository
`ecooorg/Aether-data` under `archive/retired-workflows/` and `archive/superseded-docs/`. Code stays in the
repositories and in Git history; bringing a process back needs a new Owner decision.

## Still in place

Code checks on push, version and size guards, the Stage B containment checks of Genesis, and the health check,
data archive and log archive, which are started by hand.
