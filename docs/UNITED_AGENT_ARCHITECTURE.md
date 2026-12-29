# Architecture of the united agent Aether

> **Closed line (29.12.2026).** This describes the champion of number sequences. Its code is kept and checked, not developed. The work is in the
> [plan](DEVELOPMENT_PLAN.md).

**Topic owner:** this document. **Parent:** [Agent development strategy](AGENT_DEVELOPMENT_STRATEGY.md), sections 4, 5, 8, 9 and 12.
**Applies to:** the champion (Genesis version 7, Reverse version 2), paused 28.12.2026 and open to challengers again since 29.12.2026. The prototypes of the
[tournament](https://github.com/ecooorg/Aether_Lab/blob/main/tournament/README.md) are built differently and are described there; what each part is for in the new agent is in the
[agent map](AGENT_MAP.md).
**Status:** built and in use are the session frame, board, recording, archive, Solver with its own network, Explorer, Dreamer
with pieces, and Critic. The homeostat computes the four values and decides nothing. Built but switched off: projects, wave, exact rules,
the self-model (called by nothing). Not in the accepted version: link checks and own tasks (`cmp-0019` lost). Not built: sleep sessions,
goals chosen by drives, steps by forecast. Results: [Results](RESULTS.md).

## 1. Overview

```text
              Reverse                                Genesis
   what is worth studying, is it true?      how is it done, what does it teach?

   homeostat --> Explorer --goal--> board --goal--> Solver
       ^                             ^  |              |
       |                             |  +--answer------+
       |            Critic <--answer-+
       |              |  doubt --> Solver asks for a term
       |              +--opinion--> board
       |                                     Dreamer (between sessions)
       +------------ results <---- checker      pieces, links --> board
                                      |
                                world (Aether_Lab)
```

- A **chain** reads the board and writes to the board. It never calls another chain.
- The **checker** belongs to the world, not to the agent. The Critic is part of the agent and does not know hidden terms.
- The **homeostat** reads results and sets how the next session is divided.

## 2. Chains

| Chain | Reads | Writes | Must be able to do without |
| --- | --- | --- | --- |
| Explorer | homeostat values, results per family, own picture of the Solver | `goal` with forecast | Critic, Dreamer |
| Solver | `goal`, pieces, habits | `answer`, `question` | Dreamer, homeostat |
| Critic | `answer`, shown terms, cheaper programs with the same start | `doubt`, `opinion` | Dreamer |
| Dreamer | confirmed solutions, refuted answers, graph | `piece`, `link`, `task` | Explorer, Critic |

If a chain is switched off, a stand-in takes over: random goals, plain search, no doubt, no pieces.

**Explorer.** Rehearses each goal with a small part of the steps (5%), as the Solver would do it, and forecasts the chance of
success from what it saw: whether something fitted, how short that was for what it explains, how the family went so far. Its
picture of the Solver comes only from confirmed answers. First and repeated tries are weighed apart. The forecast is fixed
before the Solver starts. Until the homeostat exists goals are drawn at random among the sequences tried least often; later it
takes them from the families the homeostat asks for.

*Inner rehearsal, extended (steps 02.3 and 03.5).* From phase 2 the Explorer foretells two things before any large effort: whether
the Solver will find a program, and whether the Critic will doubt it. In phase 3 the forecasts also decide how many steps a goal
gets: hopeless and certain goals get few, open ones many. Today all goals get the same. This is a way to spend steps well. It is
not called a self; that is decided only by the tests of [Autonomy and self](AUTONOMY_AND_SELF.md), section 4.

**Solver.** Looks every goal up in the shared table of short programs first (20% of its steps). Then it takes something simple
away from the sequence - subtracts, adds, divides or multiplies by a small program - and looks the rest up, one or two such
moves deep. The order of the moves comes from habits: which moves led to confirmed solutions, in this family and in all, with a
fixed share of belief kept for the rest. It keeps up to eight programs that fit. It asks first where they disagree most, then
about the answers it believes least. The five kinds of moves were given from outside; which of about 700 single moves and 40,000
pairs are worth trying is learned.

**Critic.** Looks for reasons not to believe an answer: a cheaper program that also fits but continues differently, too
few informative terms, a size close to the number of terms it explains. It states a chance that the answer is wrong. A
high chance makes the Solver ask, or withhold the answer.

**Dreamer.** Runs after the session. (1) Finds repeated subtrees in confirmed solutions and keeps those that save the most
size over all solutions. (2) Proposes links: two solved sequences whose programs differ in one place, or a sequence that may
follow from another. (3) Puts pieces to rest that were not used for 20 sessions. (4) Makes tasks for the Solver out of its
own programs (section 4a).

*Active and resting pieces.* What a piece costs is not its place in memory but the wider search, so only active pieces enter
the search. A piece is never deleted while a confirmed solution uses it.

| State | Which | In the search |
| --- | --- | --- |
| Active | used in the last 20 sessions | always |
| Resting | unused for longer | only in a small trial share (5% of the Solver's steps) when boredom is above 0.7, or for goals of a family it helped before |
| Needed | a mark on either: without the piece the same number of steps does not find at least one of its solutions again | a needed piece is tried first when resting pieces are woken |

The mark is measured, by searching again without the piece during sleep (section 7a). High tension at the moment of finding is
not used as a sign of value: it describes the agent's state, not the piece.

## 3. Board

One text file per session, one JSON message per line, only ever extended.

| Field | Meaning |
| --- | --- |
| `id`, `session`, `from`, `kind` | number, session, chain, kind of message |
| `to` | message it answers, if any |
| `at_step` | steps used so far in the session |
| `source` | `own` or `outside` |
| `body` | content by kind, below |

| `kind` | `body` |
| --- | --- |
| `goal` | sequence, family, forecast 0 to 1, reason: `progress`, `new_family`, `recheck` or `random` |
| `question` | sequence, position asked, number of programs that disagreed |
| `answer` | sequence, program or null, size, cost, steps used, closeness, `by_the_way` |
| `doubt` | answer, chance that it is wrong, rival program |
| `opinion` | answer, `trusted` or `doubtful` |
| `result` | answer, verdict of the checker; written by the world |
| `piece` | name, program, solutions it came from, size saved |
| `link` | two sequences, the difference, expected consequence that can be checked |
| `task` | a program of the agent's own as a riddle for the Solver, with a forecast (not in the accepted version) |
| `check` | a link the agent wants tested by the world (not in the accepted version) |
| `drive` | the four values and what they were computed from |
| `idea` | proposed change of the agent, predicted effect (see [Autonomy and self](AUTONOMY_AND_SELF.md)) |

The formats of messages, journal rows and comparisons are JSON schemas in `schemas/world/`; the publisher mirrors them to the
Lab, which checks every message. An unknown or malformed message stops the session. The kinds marked as planned are added to
the schemas in their step, with a new board version.

## 4. Homeostat

Computed at the end of a session. A *result value* is 1 for a match, otherwise closeness divided by 2.

| Value | Formula | Safeguard |
| --- | --- | --- |
| Progress of a family | A fast minus a slow running average of *surprise* and result value, below | Zero until 50 first tries exist and unless it exceeds its standard error |
| Curiosity of a family | Progress divided by the largest progress of any family | Unknown families get the average |
| Boredom | `b = 0.8 * b + 0.2 * (1 - largest progress / 0.05)`, cut to 0 to 1 | The value 0.05 is a first setting for the tuning part |
| Tension | `t = 0.8 * t + 0.2 * mean((p - y)^2 - p * (1 - p)) / 0.1`, cut to 0 to 1 | Uses only forecasts fixed before solving |
| Energy | Steps left divided by steps given | Resets every session |

**How progress is measured.** Success is rare: about 5% of random goals. Among 100 attempts that is 5 with a standard error of 2,
and the difference of two such windows has an error of 3, as large as most real progress. A session gives a family only about
30 attempts, so two windows of 100 also look back over six sessions. A different average alone does not help, because it
adds no information. Therefore:

1. **A denser signal.** *Surprise* is result minus forecast (`y - p`). The forecast already explains why some goals are easy, so
   less noise is left. Closeness is the second signal. Repeated tries do not count.
2. **Running averages.** Each family keeps counts that fade from session to session, one fast and one slow
   (`count = g * count + new`, first settings `g` = 0.7 and 0.95). Families with few tries lean on the average of all.
3. **Fading that adapts.** The factor is taken from a few fixed values by which one foretold the following sessions best. More
   noise therefore leads to slower fading, not to faster.
4. **Doubt stays visible.** Progress counts only above its standard error, as before.

The windows of 100 are the bar for this method: step 03.2 compares both on planted standstills and surprises.

**Nothing new is not boredom.** The share of practice sequences never tried is reported beside the drives. When it runs out,
progress stops for a reason outside the agent; then more sequences or new abilities are needed, not a new mood.

**Division of a session** at the start, in shares of the step budget:

| State | Explorer | Solver | Critic | Random goals |
| --- | --- | --- | --- | --- |
| Normal | 10% | 65% | 15% | 10% |
| Tension above 0.6 | 10% | 45% | 35%, rechecks first | 10% |
| Boredom above 0.7 | 25%, half of it on little-known families | 55% | 10% | 10% |

The Dreamer has its own budget: 20% of the session's steps, 40% when boredom is above 0.7. In every comparison its steps are
counted.

**No drive is a punishment.** Energy is only the share of steps left. A failed attempt never takes steps away from later
sessions: that would teach the agent to avoid bold ideas and give it a reason to protect its own running, which
[Autonomy and self](AUTONOMY_AND_SELF.md), section 7, excludes. Bold changes are limited in another way (section 8).

## 4a. Experiments the agent asks for

Agreed by the Owner on 2026-12-26: the agent may also ask the world and set itself tasks. Built and compared in phase 2; the
comparison was lost (`cmp-0019`), so the accepted version does not use them. Exact rules and limits are in the [World specification](WORLD_SPECIFICATION.md), section 11.

| Kind | Who asks | The world answers |
| --- | --- | --- |
| **Check of a link** | Dreamer: "sequence B follows from sequence A by this program" | `holds` or `refuted`, tested on terms the agent has not seen |
| **Own task** | Dreamer: a program built from its pieces, shown to the Solver only by its first terms | whether the Solver's answer gives the same further terms |

A check brings knowledge about real sequences. An own task brings practice where real sequences have run out, but it says nothing
about the real world. Its results are therefore kept apart everywhere, and it stays only if the agent then solves more *real*,
unseen sequences than without it.

## 5. Memory

Each half owns its memory in `champion/memory/`.

| File | Half | Content | Class of knowledge |
| --- | --- | --- | --- |
| `solutions.jsonl` | Genesis | confirmed programs, cost, session, pieces used | verified |
| `pieces.json` | Genesis | pieces, origin, use counts, state: active or resting, mark `needed` | verified use |
| `own_tasks.jsonl` | Genesis | own tasks with forecast and outcome, never mixed with solutions | observation of itself |
| `habits.json` | Genesis | how often each move led to a confirmed solution, per family and in all | derived |
| `refuted.json` | Genesis | fingerprints of refuted answers, so none is given twice | rejected |
| `graph.jsonl` | Genesis | checked links: `solved_by`, `uses_piece`, `shift_of`, `differs_by_program` | verified |
| `hypotheses.jsonl` | Genesis | links and ideas not yet checked, with a fading weight | hypothesis |
| `families.json` | Reverse | attempts, result values, progress | observation |
| `attempted.json` | Reverse | how often each sequence was tried, and which are solved | observation |
| `forecasts.json` | Reverse | weights of the forecast, for first and for repeated tries | derived |
| `other_half.json` | Reverse | its picture of the Solver, learned from answers | derived |
| `drives.json` | Reverse | the four values and their history | observation |
| `doubts.jsonl` | Reverse | what the Critic doubted, why, and what came of it | rejected or verified |
| `self.json` | Reverse | what the agent predicts about itself, and its projects | hypothesis until tested |

Not written by the accepted version: `own_tasks.jsonl`, `graph.jsonl`, `hypotheses.jsonl` and `self.json`.

**Projects (step 03.6).** A goal lasts one session, a project several. `projects.json` holds at most three open ones (built in step 03.6, switched off):

| Field | Example |
| --- | --- |
| Aim that can be measured | forecast skill in family f07 above 0.5; ten confirmed links between f03 and f12 |
| Start value, target, last session | 0.31, 0.50, session 60 |
| Reason | the drive or finding that led to it |
| Give up when | no change above its error for five sessions |
| Outcome | reached, given up with reason, or still open |

Projects may claim up to 30% of the goals; the 10% random goals are never touched. Aims use *skill*, not raw forecast error:
with 5% success always naming the average already has an error of 0.05, so a small error proves nothing.

Classes of knowledge:

| Class | Meaning |
| --- | --- |
| Observation | A recorded event or measurement; `derived` when computed from observations |
| Hypothesis | An unverified guess; only an input for tests |
| Verified | Confirmed by the world, reusable within its limits |
| Rejected | Failed a valid test; kept so that it is not repeated. A technical fault is no refutation |

A record is never rewritten to improve a conclusion; a correction is added. `state.json` beside them holds the last session
number and the pack version. Hypotheses lose 5% of their weight per session without use and are dropped below
0.1. Verified entries are not faded; when space runs out, the oldest full records move to `Aether-data` and a short entry
stays.

## 6. Folders

```text
Aether_Genesis/                       Aether_Reverse/
  champion/                             champion/
    solver/  dreamer/                     explorer/  critic/  homeostat/
    standin/   plain replacements         standin/
    memory/                               memory/
    tests/                                tests/
    VERSION.json                          VERSION.json
  challenger/     one change            challenger/
  journal/                              journal/

Aether_Lab/world/
  language/     reader, interpreter, costs
  pack/         build script, manifest, families
  checker/      verdicts, planted cases
  baseline/     B0 and B1
  session/      runs one session from exact commits
  compare/      champion against challenger
  tests/
```

`VERSION.json` names the version, what it brought, language and board version and the last comparison won. There is one interpreter, in
Aether_Lab; sessions load both halves and the interpreter from exact commits, so nothing is copied between repositories.

## 7. One session

| Step | Job | Access | Does |
| --- | --- | --- | --- |
| 1 | `prepare` in Aether_Lab | reads `Aether-data` | Picks exact commits and seed, takes practice sequences from the pack, writes one input bundle |
| 2 | `run` in Aether_Lab | no secrets, no write access, no network after set-up | Runs explorer, solver, critic, then dreamer; the checker answers practice sequences |
| 3 | `verify` in Aether_Lab | no agent code | Checks the format, runs every claimed solution again, computes totals |
| 4 | `world-record.yml` in each agent repository | writes its own repository only | Takes its own memory from the verified bundle and commits it with a journal row |
| 5 | `archive` | writes `Aether-data` | Stores the full board |

- The two halves must show the same last session number; otherwise the next session does not start and the missing record is
  repeated from the bundle.
- The bundle is passed on as a workflow artifact with one day of life; it holds practice sequences with their licence notice.
  The verified result is kept for 30 days, so an interrupted record can be repeated. Session 1 was a test before the archive
  existed; full boards are kept from session 2 on.
- Tuning and final-test sequences never enter step 2 of a normal session. Comparisons use their own run (see
  [Evaluation protocol](EVALUATION_PROTOCOL.md)).

## 7a. Sleep

A sleep session is an ordinary session without new goals (step 03.7): same jobs, same step budget, same record, with the word `sleep`
in the journal row. The homeostat asks for it when boredom is above 0.7 or many hypotheses are waiting. In it the agent

- checks waiting hypotheses and links;
- tries old unsolved sequences again with pieces it did not have before;
- merges similar pieces, puts some to rest and measures which are needed;
- renews the index of its graph.

Its result is written into memory and journal. `VERSION.json` names versions of the mechanisms and is not touched. There is no
hidden work between sessions: everything the agent does costs steps, is recorded and can be repeated. Sleep stays only if the
sessions after it learn more per step than without it.

## 8. How the agent can change itself without writing Python

From phase 5 the agent changes its own mechanisms. To need neither a language model nor the execution of free text, the
decisions of the chains are placed in **slots**. A slot is a small formula in the same language as the solutions, with named
inputs.

| Slot | Decides | Inputs |
| --- | --- | --- |
| `goal_value` | which goal is worth more | forecast, progress, attempts, boredom, tension |
| `step_price` | which step is tried first | habit count, size so far, closeness |
| `ask_value` | whether to ask | number of disagreeing programs, questions left, doubt |
| `keep_piece` | which piece stays | uses, size saved, age |
| `share` | how the budget is divided | the four drives |

At first each slot holds the hand-written rule. The agent searches for better formulas with the same Solver and Dreamer that
solve sequences, tests them on practice data and proposes the best as a challenger. The formulas are read by the
interpreter, never executed as Python. New kinds of slots are proposed by the agent as ideas and built by us, marked as
outside work.

**Against formulas that only fit the practice data.** A new formula is searched on two thirds of the families and must not be
worse on the remaining third before it is proposed. Then the usual comparison on tuning data follows. The families left out
change from search to search.

**What an own challenger costs.** Comparisons are scarce by nature: a tuning part is worn out after 20. The agent may submit at most
two challengers a week. With each it states its chance of winning, and this forecast is scored like any other. Whoever foretells
well may submit up to four. A lost comparison takes nothing else away.

## 9. Borders

| Border | Rule |
| --- | --- |
| Agent and world | The agent sees shown terms, answers to its questions and verdicts on practice sequences only. Links are checked on practice sequences only. Own tasks are made and judged inside the session |
| Agent and secrets | No job that loads agent code has a secret |
| Agent and code | Agent output is data for the interpreter |
| Outside model and agent | Suggestions enter as `source: outside` messages; no direct writing into memory |
| New Aether and originals | The originals are read as a store of parts and never changed |
| Agent and its limits | No version of the agent, prototype or model may change its own permissions, budget, judge, hidden sets, thresholds or gates |
| Challenger and champion | Separate folders and memories; only a recorded comparison joins them |

## 10. Parts of the old agents that may be reused

Reviewed in the named step. "Reused" means the idea or code passes its own comparison; nothing is carried over because it
exists.

| Old part | Possible use | Step |
| --- | --- | --- |
| Genesis copy: `habits.py`, `play_session.py` | Solver habits, questions, session frame | 01.1, 01.4 |
| Reverse copy: `curiosity.py`, `rehearsal.py` | Explorer | 01.2, 01.3 |
| Genesis: bottom-up search | Shared table | 00.1 |
| Reverse: homeostasis, motivation, attention | Homeostat | 03.1 |
| Reverse: goals | Goals that last over sessions | 03.1, 04.1 |
| Reverse: self-model, outcome predictor | `self.json` | 03.1, 04.5 |
| Reverse: sleep engine, knowledge graph | Dreamer, graph | 02.1, 03.1 |
| Genesis: parent selection, skill learning | Choice of challengers | 05.1 |

## 11. Words

| Word | Meaning here |
| --- | --- |
| Half | Genesis or Reverse as a part of Aether |
| Chain | Explorer, Solver, Critic or Dreamer |
| Match | A program that fits all known terms; not a proof |
| Piece | A learned building block |
| Drive | One value of the homeostat |
| Slot | A decision written as a formula the agent may change |
| Champion, challenger | Best version so far, version under test |
| Session | One run with a fixed budget |
| Idea | A proposed change or claim with a prediction that can fail |
| Outside work | Anything made by a person or a language model |

## 12. The guide: a small network of its own

Decided by the Owner on 2026-12-26; built in step 03.11 and in use since `cmp-0033`. It is an integral part of the agent's Solver and is
strengthened from round to round; it may be trained outside the session step budget ([Results](RESULTS.md), Owner decisions of 26.12.2026).

- **Division of work.** The network proposes: which moves and pieces to try first for the shown terms, and programs longer than the
  search can list, built part by part. Programs,
  the interpreter and the checker stay symbolic and decide what is true. A wrong proposal costs steps and nothing else.
- **What it learns from.** The agent's own confirmed solutions, and examples it makes itself by composing programs and running
  them. No outside model and no outside data.
- **Where it lives.** The weights are part of the agent's memory. The arithmetic is a deterministic tool of the Lab, so that a run
  can be repeated; its price in steps is fixed before the first comparison.
- **Size.** Starts at a few MiB. The Owner allows up to 1,000 MiB more and a separate repository; neither is used until a
  comparison shows that a larger network pays for itself.
- **Brain-like variants** (sparse activity, local learning rules, spiking units) are challengers of the ordinary network under
  the same budget, after that one works.
- **Target (Owner, 2026-12-26): one network inside one mechanism.** A shared core reads the sequence; heads on it choose pieces
  from the agent's library (first), order moves, write programs, and later take over the Explorer's forecast and the Critic's
  doubt. It is sized in millions of weights from the start. Each head is switched on only when a comparison shows what it adds.
  The interpreter and the checker stay exact and outside the network.
