# Architecture of the united agent Aether

**Topic owner:** this document. **Parent:** [Agent development strategy](AGENT_DEVELOPMENT_STRATEGY.md), sections 4, 5, 8, 9 and 12.
**Status:** the session frame, board, folders, recording and archive are built (phase 0, 2026-12-26). The chains are plain
stand-ins until their steps are done; see the [execution register](../AETHER_EXECUTION_REGISTER.json).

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
| Dreamer | confirmed solutions, refuted answers, graph | `piece`, `link` | Explorer, Critic |

If a chain is switched off, a stand-in takes over: random goals, plain search, no doubt, no pieces.

**Explorer.** Rehearses each goal with a small part of the steps (5%), as the Solver would do it, and forecasts the chance of
success from what it saw: whether something fitted, how short that was for what it explains, how the family went so far. Its
picture of the Solver comes only from confirmed answers. First and repeated tries are weighed apart. The forecast is fixed
before the Solver starts. Until the homeostat exists goals are drawn at random among the sequences tried least often; later it
takes them from the families the homeostat asks for.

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
size over all solutions. (2) Proposes links: two solved sequences whose programs differ in one place. (3) Removes pieces
not used in the last 20 sessions.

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
| `drive` | the four values and what they were computed from |
| `idea` | proposed change of the agent, predicted effect (see [Autonomy and self](AUTONOMY_AND_SELF.md)) |

The formats of messages, journal rows and comparisons are JSON schemas in `schemas/world/`; the publisher mirrors them to the
Lab, which checks every message. An unknown or malformed message stops the session.

## 4. Homeostat

Computed at the end of a session. A *result value* is 1 for a match, otherwise closeness divided by 2.

| Value | Formula | Safeguard |
| --- | --- | --- |
| Progress of a family | Mean result value of its last 100 attempts minus that of the 100 before, on sequences new to the agent | Zero until 50 attempts exist and unless it exceeds its standard error |
| Curiosity of a family | Progress divided by the largest progress of any family | Unknown families get the average |
| Boredom | `b = 0.8 * b + 0.2 * (1 - largest progress / 0.05)`, cut to 0 to 1 | The value 0.05 is a first setting for the tuning part |
| Tension | `t = 0.8 * t + 0.2 * mean((p - y)^2 - p * (1 - p)) / 0.1`, cut to 0 to 1 | Uses only forecasts fixed before solving |
| Energy | Steps left divided by steps given | Resets every session |

Success is rare (about 4% in the first probe), so windows of 20 attempts would mostly show noise. This is why the
windows are 100 long and closeness is used.

**Division of a session** at the start, in shares of the step budget:

| State | Explorer | Solver | Critic | Random goals |
| --- | --- | --- | --- | --- |
| Normal | 10% | 65% | 15% | 10% |
| Tension above 0.6 | 10% | 45% | 35%, rechecks first | 10% |
| Boredom above 0.7 | 25%, half of it on little-known families | 55% | 10% | 10% |

The Dreamer has its own budget: 20% of the session's steps, 40% when boredom is above 0.7. In every comparison its steps are
counted.

## 5. Memory

Each half owns its memory in `champion/memory/`.

| File | Half | Content | Class of knowledge |
| --- | --- | --- | --- |
| `solutions.jsonl` | Genesis | confirmed programs, cost, session, pieces used | verified |
| `pieces.json` | Genesis | pieces, origin, use counts | verified use |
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
| `self.json` | Reverse | what the agent predicts about itself | hypothesis until tested |

Files of chains that are not built yet are planned: `pieces.json`, `graph.jsonl`, `hypotheses.jsonl`, `drives.json`, `doubts.jsonl`,
`self.json`.

Classes follow [Evolution memory and knowledge](EVOLUTION_MEMORY_AND_KNOWLEDGE.md). `state.json` beside them holds the last session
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

## 9. Borders

| Border | Rule |
| --- | --- |
| Agent and world | The agent sees shown terms, answers to its questions and verdicts on practice sequences only |
| Agent and secrets | No job that loads agent code has a secret |
| Agent and code | Agent output is data for the interpreter |
| Outside model and agent | Suggestions enter as `source: outside` messages; no direct writing into memory |
| New Aether and originals | The originals are read as a store of parts and never changed |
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
