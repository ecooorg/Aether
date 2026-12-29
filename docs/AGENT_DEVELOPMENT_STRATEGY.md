# Agent development strategy: agents that learn from a world that answers

**Status: closed as a program on 29.12.2026.** It was the program of number sequences from 2026-12-26 on. The direction is now in
[Goals](GOALS.md), the work in the [plan](DEVELOPMENT_PLAN.md), the agent in [Agent architecture](AGENT_ARCHITECTURE.md). This document stays because the champion
and the code around it are built by it, and because it holds the Owner's decisions of those days. **Read nothing here as work to do.**
**Replaces:** the preparatory stage with twin copies, stopped on 2026-12-26 at 04:45 UTC and archived in private `Aether-data`
under `archive/twin-stage-2026-12-26/`.
**Unchanged:** the originals of both agents, Shared Core and Owner control.

Everything done up to 2026-12-26 counts as the preparatory stage. It gave the evidence this strategy rests on.

**The full set of documents.** This one says why and what. The others fill it in; where a detail differs, the document
named here counts.

| Question | Document |
| --- | --- |
| In what order, step by step? | [Development plan](DEVELOPMENT_PLAN.md) |
| How is the agent built? | [Architecture](UNITED_AGENT_ARCHITECTURE.md) |
| What does it learn from? | [World specification](WORLD_SPECIFICATION.md) |
| How is a result told from chance? | [Evaluation protocol](EVALUATION_PROTOCOL.md) |
| How do own ideas and a self come about, and how are they tested? | [Autonomy and self](AUTONOMY_AND_SELF.md) |
| How is it run, stopped and repaired? | [Operations](OPERATIONS.md) |
| What was measured and decided so far? | [Results](RESULTS.md) |
| Which untested ideas are there? | [Ideas](IDEAS.md) |
| How far is every step? | [Execution register](../AETHER_EXECUTION_REGISTER.md) |

## 1. Goal

**Since 29.12.2026 the direction, the goals and the order of work are in [Goals](GOALS.md); where this strategy differs, that
document holds.** The world of number sequences (sections 6 to 9 and the tournament) is now a side line being finished.

One agent, Aether, made of two halves, Genesis and Reverse (section 4). It sets goals of its own, pursues them without being
asked, knows what it can and cannot do, and improves through it. It does this locally, with its own algorithms and no large
language model inside.
Outside models are builders and, rarely, advisers.

The goal is spelled out as seven goals, each with its check, in [Goals](GOALS.md) (29.12.2026).

Feeling and consciousness cannot be measured here and are not claimed. What is measured is behaviour (section 11).

## 1a. Change of course, 28.12.2026 (Owner decision)

Sections 4 to 9 describe the agent as it was built. It learned to solve, to doubt and to ask, and then stopped growing: more
practice and better sharing of effort hardly raise the number of right answers on sequences it has never seen. So the
question is no longer how to steer this agent better, but which idea makes knowledge accumulate at all.

- **Goal and principles stay** (sections 1 and 3). Growth is measured as right answers on unseen sequences, with false ones counted.
- **The present agent is the yardstick.** Its development was paused and resumed on 29.12.2026 (Owner): parts proven in the
  tournament enter it one at a time through `challenger/` and a comparison; the accepted version is kept so that the way back is open.
- **Several concepts compete** as small prototypes on one bench, each also against itself without its idea. This is the
  [tournament](https://github.com/ecooorg/Aether_Lab/blob/main/tournament/README.md).
- **The outcome decides** which parts of sections 4 to 9 remain. Until then they hold for the champion, not for the prototypes.

## 2. What the preparatory stage showed

| Finding | Evidence |
| --- | --- |
| Small changes judged by the exam led nowhere | 71 rounds from 2026-12-25 09:17 to 2026-12-26 04:18 UTC: 40 left every score as before, 23 gave no measurable gain, 6 could not be judged, 2 produced no candidate, 0 kept |
| Size was not the limit | Each agent repository with both copies holds 10 to 12 MiB; the limit is 20 MiB |
| Inner mechanisms alone did not bring an agent to life | Reverse already has code for homeostasis, attention, goals, motivation, a self-model, sleep and a knowledge graph (256 nodes, 916 links). Nothing outside showed whether they were right |
| An agent that rehearses a task forecasts better | Squared error 0.162 against 0.234 before, where always saying one half gives 0.250 (8 games, 3200 tasks) |
| Asking well helps | 60.2% of new tasks solved with own questions, 53.6% with as many random extra examples, 47.5% with none (8 games, 640 tasks); asking also costs search time |
| Learning from own solutions is fragile | Learned habits solved 47% against 26% without them, but the lead almost vanished once Reverse chose its tasks better, and it never carried over to randomly drawn tasks |
| Inventing the right guess is the bottleneck | Without a list of possible rules, 300 tries per answer gave 42% and 10000 gave 94% |

The last four results come from small worlds whose rules and steps were written by hand. They show which mechanisms are
worth carrying over, not that they work in general.

**Conclusion.** The missing part is a world that the agents did not make, that reacts to what they do and that shows
whether they are right. More code comes second.

## 3. Principles

1. **The world judges.** A finding counts only after a check that neither agent nor a language model can talk its way
   through. Models [cannot reliably correct their own reasoning without outside feedback](https://arxiv.org/abs/2310.01798).
2. **Drives are measured, not timed.** Boredom means "I have stopped learning", not "time has passed".
3. **New means new behaviour that passed a check**, not text that looks different.
4. **The mind stays inside.** With every outside model switched off, the agents must go on working.
5. **Every mechanism earns its place.** It is compared with the same agent without it, on the same budget. What gives
   nothing is taken out.
6. **Findings are data, not code.** Agents write small programs in a closed language that our interpreter runs. No text
   produced by an agent or a model is executed as Python, shell or JavaScript.
7. **GitHub `main` holds everything that matters.** Cloudflare holds only working copies.
8. **Failures are recorded** as carefully as successes.

## 4. One agent with two halves

Genesis and Reverse no longer compete, and neither has to leave. They are the two halves of one agent, **Aether**.

| Half | Its question | Chains (section 8) |
| --- | --- | --- |
| **Reverse** | What is worth studying, and is this true? | Explorer, Critic |
| **Genesis** | How is it done, and what does it teach? | Solver, Dreamer |

- The productive dispute stays inside the agent: the Critic tries to refute what the Solver found.
- Competition moves to versions: two versions of the same half are compared, and the weaker one goes.
- A half is of little use alone. Its contribution is measured by putting a plain stand-in in its place: a random choice of
  goals for Reverse, a plain search without memory for Genesis.
- The halves share nothing but the board and its message format, which is kept in `Aether`. Either half can therefore be
  replaced without touching the other.

## 5. Champion and challenger

The folders `twin_genesis/` and `twin_revers/` held whole copies of both old agents. They are replaced in each agent
repository by two versions of its own half:

| Folder | Holds |
| --- | --- |
| `champion/` | The best version so far. It works, learns and keeps its memory |
| `challenger/` | The same half with one change that is being tested. Empty when nothing is tested |

The other half is not copied. An experiment names it by repository and commit, so it can be repeated exactly. Each
folder starts as small, clean code: parts of the old agents are brought in one at a time, each through a comparison.

**What experiments are made on.**

| Level | What changes | Who changes it | Judged by |
| --- | --- | --- | --- |
| **Experience** | Solutions, links, knowledge graph | The agent, in every session | The checker, per finding |
| **Skills** | Pieces, habits, weights of the drives | The agent, between sessions | A comparison on practice sequences before the change is kept |
| **Mechanisms** | Code of the chains | At first outside models with the Owner, later the agent itself | Champion against challenger |

The first two levels let the agent act on its own from the start, long before it can write code.

**One experiment.**

1. The change, the measure and the threshold are written down.
2. The whole agent runs twice: both champions, and the same with one half replaced by its challenger. Same sequences, same
   seeds, same step budget, five pairs of runs.
3. Each pair is run in two ways: from a copy of the champion's memory, and from empty memory. The first shows whether the
   change helps now, the second whether it learns faster.
4. The challenger wins if it is better in all five pairs of one way, not worse on average in the other, and the result
   repeats on a part of the tuning sequences not used so far.
5. A winner becomes the champion in one commit that also records the comparison. The previous champion stays in the Git
   history, and going back to it is one step.
6. A loser is removed from the folder. Its description and result stay in the journal, so it is not tried again unnoticed.

Only one half has a challenger at a time, otherwise nobody knows which change helped.

**The exam.** This comparison replaced the exam of the old agents, which was retired with the old copies on 2026-12-26. Two
rules carried over: code of a challenger runs only in the Lab's isolation, and nobody who writes a challenger opens the final
test.

**Moving over.** Done on 2026-12-26: the old copies and all references to them were taken out after the first successful
comparison and archived in `Aether-data`. The originals of both agents stay frozen as a store of ready parts.

## 6. First world: number sequences

**Source.** The On-Line Encyclopedia of Integer Sequences, through its [official GitHub export](https://github.com/oeis/oeisdata).
The agent sees the start of a sequence, looks for a rule and is checked on the terms it has not seen.

**Why this one.** It holds hundreds of thousands of sequences that people collected for their own reasons, a check
costs almost nothing, and no language model is needed. There is a precedent: a self-learning system that started from
nothing [found programs for more than 78,000 sequences](https://arxiv.org/abs/2301.11479). It trained neural networks on
a larger scale than planned here, so that number is not a promise.

**Size, measured.** In a random sample of 600 entries the median length was 37 terms, and 50% passed the filter below. An
entry of up to 40 terms takes about 155 bytes.

**Difficulty, measured.** A plain search through a million short programs matched 13 of 302 sampled sequences on all 24 terms.
With 12 terms shown, 37 programs fitted and 24 of them were wrong further on. Success is rare and false matches are common,
so doubt and questions matter from the first day.

**Data pack.**

- Filter: at least 24 terms, the first 24 below 10^12 in size, and none of the keywords `dead`, `word`, `cons`, `tabl`,
  `tabf`, `dumb`, `less`, `fini`.
- One frozen pack of 60,000 sequences (pack 2 since 2026-12-26: 88,357 for practice, [World specification](WORLD_SPECIFICATION.md), section 12), made by a script from a named commit of the export, with a SHA-256 of the result.
- Split by a hash of the sequence number: 70% practice, 15% tuning, 15% final test. The final test is not opened for
  tuning; every use of it is logged.
- Duplicates and plain shifts of one sequence stay in the same part of the split.
- Each sequence: 12 terms shown, up to 3 more on request (a question), the rest hidden.
- Licence: CC BY-SA 4.0. The pack keeps its own folder with attribution, the licence and a note of what was changed.
  Whether anything else derived from it must carry the same licence is checked before publication.
- Place: private `Aether-data`, because Shared Core lets the public Lab keep only its already documented data. The build script
  and the manifest are public, so the pack can be rebuilt by anybody.

**Limits of this check.** All terms are public, so "hidden" means only that the solving process never receives them. A
rule that fits every known term can still be wrong further on: it is recorded as a *match*, never as a proof. Whoever
designs the language of steps knows many famous sequences; results on the final test and comparisons between versions
therefore count more than the absolute number solved.

## 7. The language of programs

A program is a small expression tree for the term at position `n`.

| Group | Elements |
| --- | --- |
| Values | `n`, small constants 0, 1, 2, earlier terms up to six places back (two in language 1) |
| Arithmetic | add, subtract, multiply, whole division, remainder |
| Choice | if positive, then, else |
| Repetition | bounded loop with one or two running values, sum or count over a range |
| Learned pieces | named subtrees added by the Dreamer (section 8) |

- Every run has a limit on steps and on the size of numbers; exceeding it is a failed program, not an error.
- Programs that behave alike on test inputs are kept once, the cheapest one.
- Cost of a program is its size plus the running steps on a scale fixed in advance. A shorter program with the same
  results replaces a longer one.
- The interpreter is one small module with its own tests and the same behaviour in both agents. If Python proves too
  slow, its inner loop is moved to a compiled language without changing results.

## 8. Four chains that work together

| Chain | Lives in | Does | Starts from |
| --- | --- | --- | --- |
| **Explorer** | Reverse | Chooses what to study, rehearses it, states a forecast | `curiosity.py`, `rehearsal.py` |
| **Solver** | Genesis | Searches for a program, asks for further terms when its own answers disagree | `habits.py` |
| **Dreamer** | Genesis | Between sessions turns recurring parts of solutions into new pieces and looks for links between sequences | new; methods of [library learning](https://arxiv.org/abs/2310.19791) |
| **Critic** | Reverse | Tries to refute an answer before the world does: too few informative terms, a simpler rival program | new |

They exchange messages through a **board**, an append-only file. No chain calls another directly, so each can be
switched off for a comparison.

```json
{"id": "m-000123", "session": 14, "from": "explorer", "kind": "goal",
 "sequence": "A000000", "family": "f07", "forecast": 0.42, "reason": "fastest progress"}
{"id": "m-000124", "session": 14, "from": "solver", "kind": "answer", "to": "m-000123",
 "program": "(add (mul 2 (a 1)) 1)", "steps": 1840}
{"id": "m-000125", "session": 14, "from": "critic", "kind": "doubt", "to": "m-000124",
 "chance_wrong": 0.35, "rival": "(sub (prod 2) 1)"}
```

| `kind` | Written by | Meaning |
| --- | --- | --- |
| `goal` | Explorer | A sequence or family it chose, with a forecast |
| `answer` | Solver | A program, or none, with its cost |
| `doubt` | Critic | How likely an answer is wrong, and a rival program |
| `result` | Checker of the world | `match` or `refuted` |
| `piece` | Dreamer | A new building block and the solutions it came from |
| `link` | Dreamer | Two sequences whose programs are related; from phase 2 the world can be asked to check it |
| `task` | Dreamer | A riddle made from its own programs for the Solver, from phase 2 |
| `question` | any | A request to another chain |

A family is a group of sequences that behave alike by simple measured signs (growth, sign changes, remainders,
differences). Families are computed, not taken from the names or descriptions in the encyclopedia.

## 9. Homeostat

Four values between 0 and 1, computed from the board after every session. They decide what happens next.

| Value | Measured as | High value leads to |
| --- | --- | --- |
| Curiosity (per family) | Learning progress: a fast against a slow running average of results compared with their forecasts, counted only when it exceeds its own noise | more goals from that family |
| Boredom | 1 minus the best learning progress over all families, smoothed over sessions | unfamiliar families, a sleep session, resting pieces tried again, in the end a request for help |
| Tension | Forecast error beyond what chance explains: average of `(p - y)^2 - p(1 - p)`, scaled and cut to 0 to 1 (`p` forecast, `y` result) | rechecking recent matches, new forecast weights |
| Energy | Share of the session's step budget still left | long searches early, cheap checks late |

Rules at the start, to be adjusted only on the tuning part of the data:

1. Tension above 0.6: the Critic goes first.
2. Boredom above 0.7: at least half of the Explorer's own choices come from families with few attempts.
3. Boredom above 0.8 for three sessions in a row: the agent may ask an outside model (section 10).
4. In every session 10% of goals are drawn at random. This keeps a fair measure of ability and prevents the agent from
   studying only what it already likes.

Exact formulas are in the [architecture](UNITED_AGENT_ARCHITECTURE.md), section 4. The existing code for homeostasis, goals, motivation, self-model, sleep and the knowledge graph in Reverse is reviewed
first and reused where it fits. Each reused part passes the same comparison as new code.

**What lasts longer than a session.** From phase 3 the agent keeps up to three projects with a measured aim and a rule for giving
up, and it may ask for sleep: a session without new goals in which it checks guesses, tidies its pieces and tries old
sequences with new means.

**Asking the world.** From phase 2 the agent no longer only answers. It may have a link between two sequences checked, and it may set
itself tasks made from its own programs. Only success on real, unseen sequences decides whether this helps.

**Knowledge graph.** Nodes are sequences, families, programs and pieces. Links are only facts that were checked:
`solved_by`, `uses_piece`, `shift_of`, `differs_by_program`. Guesses are kept apart as hypotheses with the classes of
the [architecture](UNITED_AGENT_ARCHITECTURE.md), section 5. Unused hypotheses fade; checked facts do not.

## 10. Outside models

- **No schedule.** A model is called only after rule 3 above, at most twice a week. The Owner can set this to
  zero.
- **It gets** aggregated failures: families, kinds of programs tried, what the Critic refuted. No private data, no final
  test items, no secrets.
- **It returns** suggestions written in the language of section 7: new pieces or new kinds of steps. They enter the board
  as hypotheses with the source `outside` and are judged by the world like anything else.
- **It never** writes into memory, grades findings, changes goals or produces code that is run.
- **Switch-off test.** Before each phase closes, the agents run seven sessions without any outside help.
- Building the mechanisms themselves stays delegated to a strong model for now, as before, and is counted as outside
  work, not as the agents' own.

## 11. What is measured

| Question | Measure | Compared with |
| --- | --- | --- |
| Do they get better? | Final-test sequences matched on a fixed step budget | the same agent with empty memory |
| Does it carry over? | Share solved among the 10% random goals, session by session | the first five sessions |
| Do they know themselves? | Forecast error (squared) | always naming the past average |
| Are goals their own? | Learning gained per step on chosen goals | goals drawn at random |
| Do they find something? | Matches, new pieces that are used again, links confirmed by the Critic | the same search without Dreamer |
| Do they need us? | Learning during the switch-off test | the seven sessions before it |

Rules for every comparison: same step budget, at least five independent runs with different random seeds, the difference
reported with its spread, the measure and the threshold written down before the run, all results published including
the bad ones. A single good run is not a result.

The number of sequences solved is not a sign of initiative by itself. Rows three, four and six are.

## 12. Where things live

| Place | Holds |
| --- | --- |
| `Aether` | This strategy, decisions, results, the message format of the board |
| `Aether_Lab` | The world and the judge: interpreter, checker, build script of the data pack, sessions, comparisons of versions |
| `Aether_Genesis`: `champion/`, `challenger/` | Solver and Dreamer with their memory |
| `Aether_Reverse`: `champion/`, `challenger/` | Explorer, Critic and homeostat with their memory |
| `journal/` in both agent repositories | One row per session, one entry per comparison |
| The rest of both agent repositories | The frozen originals, a store of ready parts |
| `Aether-data` | The data pack with the hidden terms, full boards and long history |
| Cloudflare | Start signal, stop button, a copy of the current state for the Control Center |

Rules:

- Sessions run as GitHub Actions jobs. The job that runs sessions has read-only access and no secrets. A second job
  without any agent program in it checks the format of the results and commits them.
- One session has a fixed step budget and a time limit of 20 minutes, and never overlaps the next one.
- State is written once at the end of a session. A broken session changes nothing and is reported.
- Every session row names the commit, the data pack, the seed and the budget, so it can be repeated.

**Size.** The Owner agreed to a ceiling of 20 MiB per agent, 60 MiB for a repository with its two versions. The present limit of
20 MiB per repository stays in force until it is actually needed; raising it is then one separate change in both size
guards. The room is meant for experience and findings, not for code in reserve.

| Part of one agent | Planned share |
| --- | --- |
| Code and tests | up to 6 MiB |
| Solutions, pieces, knowledge graph | up to 10 MiB |
| Current state and journal | up to 2 MiB |
| Reserve | 2 MiB |

When a part is full, long history goes to `Aether-data`, unused hypotheses are dropped, and similar solutions are merged
into pieces. Checked facts are never dropped silently.

## 13. Changes to the agents and the exam

- A mechanism written by an outside model is marked as outside work, in the code, the journal and every report.
- A mechanism reaches `champion/` only by winning a comparison (section 5).
- Programs found by the agents are data and need no code exam. Any code written by an agent or a model still runs only in
  the Lab's isolated exam.
- The half-hourly rounds are stopped. The rule that one cycle in four stays the agent's own is
  replaced by the 10% random goals and the switch-off test.
- From phase 5 the agent changes its own mechanisms without writing Python: decisions of the chains become small formulas in the
  language of section 7, which it can search for like solutions ([architecture](UNITED_AGENT_ARCHITECTURE.md), section 8).
- Moving anything into the originals needs a separate Owner decision.

## 14. Phases

A phase closes when its gate is met, not on a date. If a gate is missed after the stated tries, work stops and the Owner
gets a short report with options. Steps are in the [development plan](DEVELOPMENT_PLAN.md), exact gates in the
[evaluation protocol](EVALUATION_PROTOCOL.md).

| Phase | Content | Gate |
| --- | --- | --- |
| **0. Foundation** | Data pack, split, interpreter, checker, message format, the new folders, simple search as a baseline | Two runs with the same seed give identical results; the checker refuses planted wrong programs; the baseline is measured on the tuning part |
| **1. Solver and Explorer** | Both existing mechanisms moved to real sequences, sessions with memory | Better than the baseline on the tuning part in all five runs, and forecasts better than the past average |
| **2. Dreamer and Critic** | Pieces that can rest, links checked by the world, own tasks, refutation, the board | With pieces more sequences are matched than without them on the same budget; the Critic finds at least 90% of planted false matches |
| **3. Homeostat** | A larger pack first; then the four values choose what to do, steps follow forecasts, projects and sleep. Since 28.12.2026: first a source of growth, by the tournament | Chosen goals bring more learning per step than random ones; every drive compared with and without |
| **4. Running alone** | Sessions every 30 minutes for seven days, then the switch-off test | The random goals show growth over the week; no manual repair; learning continues without outside help |
| **5. Own challengers** | The agent proposes changes to its own mechanisms and tests them as challengers | At least one challenger proposed by the agent, without an outside model, becomes champion |
| **6. Second world** | Small open-source functions with their tests, run in the Lab's isolation | Written as a separate plan after phase 4 |
| **7. Originals** | Whether the new Aether takes the place of the frozen originals | Owner decision |

Phases 1 to 3 allow three serious attempts each. A serious attempt changes the method, not only a setting.

## 15. Risks

| Risk | Answer |
| --- | --- |
| Practice sequences run out (after about 38 sessions with pack 1) | New abilities and own tasks in phase 2, a larger pack before phase 3 |
| Learning levels off (seen after three to ten sessions) | New kinds of steps through pieces, not more practice of the same |
| The agent grows good only at its own riddles | Own tasks are counted apart and must win on real sequences |
| The agents learn only easy families | 10% random goals; results shown per family |
| Solver and Explorer fit each other and nothing else | The final test and random goals do not depend on either of them |
| Rules that fit by chance | At least 9 terms that stay hidden even after all questions, Critic, preference for short programs, the word *match* |
| Gains come from more computing | Fixed step budgets in every comparison |
| Our own knowledge leaks in through the steps | Steps are fixed and dated before the final test; later additions are listed as outside work |
| Search becomes too slow | Shared results for equal programs, compiled inner loop, smaller pack before smaller standards |
| The look of a mind is taken for a mind | Agents left alone with memory [produce projects, self-study or philosophy](https://arxiv.org/abs/2509.21224), without proven value; only section 11 counts |
| Too many mechanisms at once | One change per comparison, one half at a time |
| One half fails and stops the other | Plain stand-ins for both halves; the board keeps working with either |
| The old structure breaks while the new one is built | New folders beside the old ones; the old ones go only after the first successful comparison |

## 16. Owner decisions

| Decision | State |
| --- | --- |
| Main direction: a real world and four chains in place of small code changes | Agreed 2026-12-26 |
| One agent with two halves; versions compete, not agents | Agreed 2026-12-26 |
| `champion/` and `challenger/` in place of the twin folders, and a new exam on sequences | Agreed 2026-12-26 |
| Up to 20 MiB per agent, 60 MiB per repository with its two versions | Agreed 2026-12-26, applied when needed |
| End of the half-hourly rounds and move to the rebuild | Agreed 2026-12-26, rounds stopped |
| The agent may have links checked by the world and set itself tasks, without network and without running foreign code | Agreed 2026-12-26 |
| Larger pack of sequences | Agreed 2026-12-26; pack 2 in use |
| Order: Dreamer, Critic and own tasks first, then motivation, projects and sleep, limits for own challengers in phase 5 | Agreed 2026-12-26 |
| What only shares out effort is frozen until the agent grows by itself; ceilings are measured first | Decided 28.12.2026 |
| Champion paused; tournament of nine prototypes with a richer language, own tasks by the rule of PowerPlay and a measure of initiative | Decided 28.12.2026 |
| Development of the champion resumed: proven parts enter it through challengers, code changes allowed | Decided 29.12.2026 |
| Automatic sessions every 30 minutes (phase 4) | Open, asked when phase 3 closes |
| Second world, transfer into the originals | Open, later |

## 17. What was taken from the Owner's concept

The Owner's four concept papers of 2026-12-26 are the origin of this strategy. They are kept in private `Aether-data` under
`archive/new_concept/`.

| Idea | Decision |
| --- | --- |
| Constant exchange with an outside world | Taken as the foundation |
| Action from inner imbalance (boredom, curiosity, tension, energy) | Taken, with measured values instead of timers |
| Looking for gaps between areas of knowledge | Taken as the Dreamer's links, each one tested |
| Fading of unused links, nightly consolidation | Taken for hypotheses, not for checked facts |
| Several chains that interact | Taken: four chains and a board |
| Expensive model only in a crisis | Taken and made stricter: no regular calls at all |
| A model judging ideas and rewriting the graph and the agent's goals | Not taken: the world judges, the agent sets its goals |
| Novelty by distance between texts | Not taken: new behaviour that passed a check |
| Database at Cloudflare as main memory | Not taken: GitHub `main` is the source |
| Automatic merge after a check against the self-description | Not taken: it would bypass the exam |
| Hypotheses run in the same job as access keys | Not taken: separate jobs, no keys near agent output |
| News feeds and articles as senses | Later: text does not answer the agent and cannot be checked cheaply |

**Recommendations for the architecture (2026-12-26).** A fifth paper in the same folder reviewed the architecture. It was weighed
against the results of phase 1. All seven recommendations and one of its warnings lead to a change, most in another form:

| Recommendation | Decision | Where | Step |
| --- | --- | --- | --- |
| Inner simulation before spending steps | Taken in part. The rehearsal exists; new are a forecast of the Critic's doubt and steps by forecast. Not called a core of the self | architecture 2 | 02.3, 03.5 |
| Questions to the world of the agent's own | Taken, and the most valuable one. The world cannot invent right answers for real sequences, so it checks links on hidden terms, and the agent makes tasks from its own programs | architecture 4a, world 11 | 02.4, 02.5 |
| Protection of rare pieces | Taken with another sign: not tension at the time of finding, but whether a solution is lost without the piece. Rare pieces rest and leave the search instead of being deleted | architecture 2 | 02.1 |
| Running averages in the homeostat | Right about the weakness, not enough as a cure: about 5% success is mostly noise in any average. Added are a denser signal and fading that slows down when noise grows | architecture 4 | 03.2 |
| Steps as a stake for bold changes | Not taken as a penalty: it would teach caution and reward self-protection. Instead few attempts and a scored forecast of winning | architecture 4, 8 | 05.4 |
| Aims beyond one session | Taken, with a rule for giving up and with skill instead of raw error | architecture 5 | 03.6 |
| Reflection between sessions | Taken as sleep: a normal, recorded session without new goals. State goes into memory, not into `VERSION.json` | architecture 7a | 03.7 |
| Warning: formulas may fit the practice data only | Taken: a third of the families is left out of the search | architecture 8 | 05.2 |

## 18. Sources

- [Alien Coding](https://arxiv.org/abs/2301.11479) and [Learning Program Synthesis for Integer Sequences from Scratch](https://arxiv.org/abs/2202.11908): self-learning on the same encyclopedia.
- [Absolute Zero](https://arxiv.org/abs/2505.03335): inventing tasks for oneself, with an executor as judge.
- [Darwin Gödel Machine](https://arxiv.org/abs/2505.22954): an archive of stepping stones.
- [MAGELLAN](https://arxiv.org/abs/2502.07709): choosing goals by predicted learning progress.
- [LILO](https://arxiv.org/abs/2310.19791): building a library of pieces from solutions.
- [Large Language Models Cannot Self-Correct Reasoning Yet](https://arxiv.org/abs/2310.01798).
- [What Do LLM Agents Do When Left Alone?](https://arxiv.org/abs/2509.21224)
