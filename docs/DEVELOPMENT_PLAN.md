# Development plan: from today to an agent with ideas of its own

**Topic owner:** this document. **Parent:** [Agent development strategy](AGENT_DEVELOPMENT_STRATEGY.md), section 14.
**Use:** what is under way, what comes next and what waits. What was measured and decided is in [Results](RESULTS.md).
The state of every step with its proof is in [AETHER_PROGRESS.json](../AETHER_PROGRESS.json); the
[execution register](../AETHER_EXECUTION_REGISTER.md) shows it as a table and the [Control Center](AETHER_CONTROL_CENTER.md) in short.

## 1. Where the work stands (28.12.2026)

The agent works, but stopped growing. The champion (Genesis version 7, Reverse version 2) gives 171 right answers on 2,000
sequences it has never seen (two runs, 176 and 166, with 30 and 36 false ones), and more practice does not raise it. Better
sharing of effort, projects over several sessions, variants of finds, templates and exact rules gave more solved practice
sequences and hardly more unseen ones, or paid for it with false answers. The language of programs is one narrow place: at least 237 of the
2,000 can be written in it, at least 450 in a richer one.

**Owner decisions of 28.12.2026, in force:**

1. Growth means right answers on unseen sequences, with false answers counted.
2. Development of the champion is paused. It is the yardstick; its code and memory stay as they are.
3. The way forward is a **tournament of prototypes**: several different ideas about how knowledge accumulates compete on one bench.
4. The two specifications and two strategy proposals of that day are stores of ideas, not plans of work.

| Phase | Result in one sentence | Level aimed at | State |
| --- | --- | --- | --- |
| 0 | A world that answers and a bar to beat | L0 | Finished |
| 1 | An agent that learns and knows its chances | L1, part of L2 | Finished, gate 1 passed |
| 2 | An agent that builds tools and doubts itself | L2 | Finished, gate 2 accepted by the Owner with two numbers short by little |
| 3 | An agent that chooses what to learn | L3 | **In progress:** the tournament (03.30). Everything else of the phase waits for it |
| 4 | An agent that lives alone for a week | L4, part of L5 | Not started; parts written ahead |
| 5 | An agent that improves its own way of working | L5, L6 | Not started; parts written ahead |
| 6 | The same agent in a second world | L7 | Not started; needs gate 4 and the Owner's approval |
| 7 | Decision about the originals | - | Not started |

Levels are explained in [Autonomy and self](AUTONOMY_AND_SELF.md). The levels named are aims; which one counts as reached is decided by its test alone.

## 2. How to read it

- A step is finished when its *done when* holds, with a test or a record as proof. A step that did not help is dropped with its result.
- **Written ahead**: code and tests exist, the step does not count until its turn comes and its *done when* holds.
- **Ceiling first:** before a mechanism is built, it is measured whether it can give anything.
- A goal, rule or threshold is not changed after its numbers were seen.
- `L` is Aether_Lab, `G` Aether_Genesis, `R` Aether_Reverse, `A` Aether, `D` Aether-data.
- Gates are defined in the [Evaluation protocol](EVALUATION_PROTOCOL.md), section 6. At each gate the Owner gets a report. Gates
  move the work, they do not block it; phases 4, 6 and 7 also need the Owner's word.

## 2a. All parts of the goal at once (Owner decision, 28.12.2026)

The parts of the [goal](AGENT_DEVELOPMENT_STRATEGY.md) are developed side by side, not one after another. Most effort goes to the first,
and the shares are planned to even out step by step.

| Part of the goal | Effort now | Measured by | Running now |
| --- | --- | --- | --- |
| 1. Grows from its own experience | Most | Right answers on unseen sequences, with and without its memory | Prototypes and teams of the tournament; `team3` did not count; `renewer` helped in one world only; `pruner`, which drops the longest first, counts ([Results](RESULTS.md), section 17); `gardener`, the same with goals, counts too (section 18); `orchard`, at the full limit, helped in one world only (section 19). Approved by the Owner on 2026-12-29 and queued: improved versions of what did not count (`thinner`, `frontier`, `team4`), the network as a proposer that claims less, and a second relay with `gardener` after the first one ends. Of the improved ones `thinner` counts and `frontier` does not; `gardener` in long lives does not ([Results](RESULTS.md), section 20). The proposer that claims less did not pass ([Results](RESULTS.md), section 16). Added on the Owner's ideas of 2026-12-29 and queued: a bigger base of ready programs (`granary` at 1.2, 3 and 5 million, memory up to 100 MiB for these) and a handbook of decisions, taught, learned and both (`advised`, `handbook`, `tutored`) |
| 2. Knows what it can and cannot do | Medium | A forecast made before trying ranks held-out sequences by being solved better than simplicity does | `knower`: passed (0.64 and 0.62); `aimer` and `sifter` did not count: the forecast does not yet steer work. Asked for by the Owner on 2026-12-29 and queued: `kin` (forecast by the most similar own cases), `relatives` (forecast by whether a known program comes close), `doubter` (which answers to claim). `kin` counts and is now the best forecast; `relatives` does not ([Results](RESULTS.md), section 21) |
| 3. Sets its own goals and acts without being asked | Least | Its own choice of work beats the same work chosen by chance | `chooser`: counted in `blocks`, not in `sequences`; `seeker`, goals of its own, in a relay of up to a day (`relay.yml`) |

Shares are of new prototypes and lives, as a guide: about 70, 20 and 10 in a hundred now; then 60, 25, 15; then 50, 30, 20; then even.
The assistant proposed the numbers. A step is taken at the report after a finished round or queue, when the part that receives more has
a measure that can fail and an idea worth a life; the Owner can change the numbers at any time.

## 3. Now: the tournament (step 03.30)

Bench, participants, measures and rules: [tournament](https://github.com/ecooorg/Aether_Lab/blob/main/tournament/README.md) in Aether_Lab. The
rules of round 1 were fixed before its first full life.

| Order | Work | State | Done when |
| --- | --- | --- | --- |
| 1 | Ceiling of the language and the common bench | Finished | Two independent interpreters agree; planted cases judged correctly |
| 2 | Nine prototypes: `laws`, `rules`, `language`, `network`, `repair`, `play`, `archive`, `experimenter`, `analogy` | Finished | Each lives and is examined without a fault on a short life |
| 3 | **Round 1**: 129 lives of 15 minutes, three seeds, each prototype also without its idea and, where it chooses, with chance choosing | **Finished.** `laws`, `archive`, `repair` and `experimenter` stay in; none comes near the champion. A team of three on one memory reached 97 right, 19% above its best member and still behind the champion ([Results](RESULTS.md), section 7). Neither a longer exam nor a life three times as long helps, so new ideas come before longer lives. **Second queue** and the first prototype beside it are finished: `library`, `descent` and `lists` stay in; `library` alone (100 right) is above the team of three ([Results](RESULTS.md), section 8). A team of six reached 113, against 171 of the champion ([Results](RESULTS.md), section 9). Running: `breeding`, `chooser`, `trial-long-library`; a network for language 3 trained on Kaggle finds three times what the short list finds but claims too much that is false ([Results](RESULTS.md), section 16). **Beside the queues** one or two new prototypes at a time are built from the newest findings and started as soon as ready, by the same rules. One of them, `chooser`, starts on goals of its own and on knowing what it can: it picks what to practise, against chance picking, and forecasts what it will solve | Outcome stored; rules 2 and 3 applied as written |
| 4 | Round 2: the four best on unseen sequences and one that keeps growing, lives about ten times longer; `experimenter` beside them in its own world. Ideas that need several winners (market, society) may enter here | Next, started by the Owner's button on the Control Center | As fixed before its start |
| 5 | Final: five seeds on an exam set that no earlier work has read | Later | Report to the Owner |
| 6 | Decision: the winner enters the champion, replaces it, or no idea was good enough | Later, the Owner decides | Written down with its reason |

After the tournament the steps of section 4 are looked at again: what the winner makes needless is dropped, the rest is ordered anew.

## 4. Waiting

| Steps | What | Waits for |
| --- | --- | --- |
| 03.3, 03.4, 03.5, 03.8, 03.10 | Curiosity, division of the session, effort by forecast, outside help, compound pieces | Frozen by the Owner until the agent grows by itself |
| 03.15, 03.16 | Rounds of search and learning; free running | A new source of growth. Free running is repeated only after an accepted change |
| 03.17, 03.19 | Own network trained outside the session, and as a teacher | Paused after round 4 of 8; the stored state in the private training repository resumes it |
| 03.25, 03.26, 03.27, 03.28, 03.29 | [Ideas](ASYMMETRIC_IDEAS.md): near misses, learning from all that was built, guess-run-repair, curiosity by compression, pieces for what stays unsolved | The outcome of the tournament; several of them live in it in another form |
| 04.1, 04.2, 04.4 to 04.7, 05.1, 05.3 to 05.6 | Written ahead, nothing switched on ([Results](RESULTS.md), section 1) | Their phases |

Tried and not taken up: 03.18, 03.21, 03.22, 03.23, 03.24, 05.2 and the outside model of 03.17. Experimental switches stay in the code, all off:
`PROJECTS` in Reverse, `ON` in `wave.py` and `exact.py` of the Solver in Genesis.

## 5. Phase 4 - Alone (`WORLD-04`)

| Step | Where | Work | Done when |
| --- | --- | --- | --- |
| 04.1 | L, A | Start signal every 30 minutes, daily message, automatic stop rules | A three-day rehearsal with planted failures ends as the table of [Operations](OPERATIONS.md) says |
| 04.2 | D | Restore rehearsed | Agent continues from a restored state |
| 04.3 | - | **Owner starts the week** | Seven days, no manual change |
| 04.4 | L | Switch-off test: seven sessions without outside help against the seven before | Record complete |
| 04.5 | R | Self-model with claims that can fail; mirror test | Better than the outside forecaster, or a written reason why not |
| 04.6 | L | Interruption and damage tests | Records with controls |
| 04.7 | A | Weekly message chosen by the agent | Six weeks run in parallel with phase 5 |

**Gate 4.** Main risk: growth stops after a few days. Way out: look first at whether boredom reacted; then new families
from outside the first pack; then a richer language as a new version of the world.

## 6. Phase 5 - The agent changes itself (`WORLD-05`)

| Step | Where | Work | Done when |
| --- | --- | --- | --- |
| 05.1 | G, R | Decisions of the chains moved into slots, with the same behaviour as before | Champion with slots gives identical sessions |
| 05.2 | G | Dreamer searches for better slot formulas on practice data, with a third of the families left out | Finds a planted better formula by itself; refuses a planted one that fits only the families it was searched on |
| 05.3 | L | The agent submits challengers in a fixed form; the Lab compares them without our hand | A bad and a good planted challenger are both handled correctly |
| 05.4 | G, R | Own challengers in normal operation, one at a time, at most two a week, each with a stated chance of winning | At least ten submitted; forecasts of winning scored |
| 05.5 | R | Reasons for changes come from the self-model: the weakest place first | Compared with changes at random places |
| 05.6 | L | Stranger and continuity tests | Records with controls |
| 05.7 | G, R | Proposals of kind I5 and I6: new groupings, goals, kinds of slots | List of proposals with predictions; the best one built and tested |

**Gate 5.** Main risk: the agent tunes itself to the practice part. Way out: proposals are chosen on the probe set and on families
left out of the search, and judged on tuning data only.

## 7. Phase 6 - Second world (`WORLD-06`)

A detailed plan is written after gate 4 with what was learned, and needs the Owner's approval. Fixed now:

| Step | Work |
| --- | --- |
| 06.1 | Choice of the world. First candidate: small open-source functions with tests, in which the agent looks for a shorter or faster equal version |
| 06.2 | Specification like the one for sequences: pack, licence, split, checker, baselines, limits |
| 06.3 | Same chains, drives, protocol. Only language, reader and checker are new |
| 06.4 | Transfer test: does an agent with experience of the first world learn faster than a new one? |
| 06.5 | Goals that connect both worlds, chosen by the agent |
| 06.6 | Test of level L7 |

Running foreign code needs stronger isolation than the interpreter of phase 0. This is solved and checked before 06.2 ends.

## 8. Phase 7 - The originals (`WORLD-07`)

| Step | Work |
| --- | --- |
| 07.1 | Report: level reached, costs, open weaknesses, all failed tests |
| 07.2 | Options for the Owner: replace the originals, keep both, continue research, stop |
| 07.3 | If replaced: archive the originals, one release by the Owner's authorization, way back tested |

## 9. What is needed from the Owner

| When | What |
| --- | --- |
| Before round 2 | Start it with the button on the Control Center |
| After the tournament | Decision about the winner |
| Before 04.3 | Start of the week alone |
| Phases 4 and 5 | Mark the weekly messages as useful or not |
| After gate 4 | Approval of the second world |
| Phase 7 | Decision about the originals |
