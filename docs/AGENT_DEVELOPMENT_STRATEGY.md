# Agent development strategy: agents that learn from a world that answers

**Status:** direction approved by the Owner on 2026-12-26. Nothing in it has been started: the start is a separate word
from the Owner (section 14).
**Replaces on start:** the half-hourly rounds of small code changes described in [TWIN_EXPERIMENT.md](TWIN_EXPERIMENT.md).
**Unchanged:** the originals of both agents, the exam, the promotion rules, Shared Core and Owner control.

Everything done up to 2026-12-26 counts as the preparatory stage. It gave the evidence this strategy rests on.

## 1. Goal

Two agents, Genesis and Reverse, that set goals of their own, pursue them without being asked, know what they can and
cannot do, and improve through it. They do this locally, with their own algorithms and no large language model inside.
Outside models are builders and, rarely, advisers.

Feeling and consciousness cannot be measured here and are not claimed. What is measured is behaviour (section 9).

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
   nothing is taken out of the copies.
6. **Findings are data, not code.** Agents write small programs in a closed language that our interpreter runs. No text
   produced by an agent or a model is executed as Python, shell or JavaScript.
7. **GitHub `main` holds everything that matters.** Cloudflare holds only working copies.
8. **Failures are recorded** as carefully as successes.

## 4. First world: number sequences

**Source.** The On-Line Encyclopedia of Integer Sequences, through its [official GitHub export](https://github.com/oeis/oeisdata).
The agent sees the start of a sequence, looks for a rule and is checked on the terms it has not seen.

**Why this one.** It holds hundreds of thousands of sequences that people collected for their own reasons, a check
costs almost nothing, and no language model is needed. There is a precedent: a self-learning system that started from
nothing [found programs for more than 78,000 sequences](https://arxiv.org/abs/2301.11479). It trained neural networks on
a larger scale than planned here, so that number is not a promise.

**Size, measured.** In a random sample of 600 entries the median length was 37 terms, and 50% passed the filter below. An
entry of up to 40 terms takes about 155 bytes, so 20,000 sequences need roughly 3 MB.

**Data pack.**

- Filter: at least 24 terms, the first 24 below 10^12 in size, and none of the keywords `dead`, `word`, `cons`, `tabl`,
  `tabf`, `dumb`, `less`, `fini`.
- One frozen pack of 20,000 sequences, made by a script from a named export date, with a SHA-256 of the result.
- Split by a hash of the sequence number: 70% practice, 15% tuning, 15% final test. The final test is not opened for
  tuning; every use of it is logged.
- Duplicates and plain shifts of one sequence stay in the same part of the split.
- Each sequence: 12 terms shown, up to 3 more on request (a question), the rest hidden.
- Licence: CC BY-SA 4.0. The pack keeps its own folder with attribution, the licence and a note of what was changed.
  Whether anything else derived from it must carry the same licence is checked before publication.

**Limits of this check.** All terms are public, so "hidden" means only that the solving process never receives them. A
rule that fits every known term can still be wrong further on: it is recorded as a *match*, never as a proof. Whoever
designs the language of steps knows many famous sequences; results on the final test and comparisons between versions
therefore count more than the absolute number solved.

## 5. The language of programs

A program is a small expression tree for the term at position `n`.

| Group | Elements |
| --- | --- |
| Values | `n`, small constants 0, 1, 2, earlier terms `a(n-1)`, `a(n-2)` |
| Arithmetic | add, subtract, multiply, whole division, remainder |
| Choice | if positive, then, else |
| Repetition | bounded loop with one or two running values, sum or count over a range |
| Learned pieces | named subtrees added by the Dreamer (section 6) |

- Every run has a limit on steps and on the size of numbers; exceeding it is a failed program, not an error.
- Programs that behave alike on test inputs are kept once, the cheapest one.
- Cost of a program is its size plus the running steps on a scale fixed in advance. A shorter program with the same
  results replaces a longer one.
- The interpreter is one small module with its own tests and the same behaviour in both agents. If Python proves too
  slow, its inner loop is moved to a compiled language without changing results.

## 6. Four chains that work together

| Chain | Lives in | Does | Starts from |
| --- | --- | --- | --- |
| **Explorer** | Reverse | Chooses what to study, rehearses it, states a forecast | `curiosity.py`, `rehearsal.py` |
| **Solver** | Genesis | Searches for a program, asks for further terms when its own answers disagree | `habits.py` |
| **Dreamer** | Genesis | Between sessions turns recurring parts of solutions into new pieces and looks for links between sequences | new; methods of [library learning](https://arxiv.org/abs/2310.19791) |
| **Critic** | Reverse | Tries to refute a match: more terms, edge positions, a simpler rival program | new |

They exchange messages through a **board**, an append-only file. No chain calls another directly, so each can be
switched off for a comparison.

```json
{"id": "m-000123", "session": 14, "from": "explorer", "kind": "goal",
 "sequence": "A000000", "family": "f07", "forecast": 0.42, "reason": "fastest progress"}
{"id": "m-000124", "session": 14, "from": "solver", "kind": "answer", "to": "m-000123",
 "program": "(add (mul 2 (a 1)) 1)", "tries": 1840, "questions": 1}
{"id": "m-000125", "session": 14, "from": "critic", "kind": "verdict", "to": "m-000124",
 "state": "match", "terms_checked": 21, "simpler_rival": null}
```

| `kind` | Written by | Meaning |
| --- | --- | --- |
| `goal` | Explorer | A sequence or family it chose, with a forecast |
| `answer` | Solver | A program, or none, with its cost |
| `verdict` | Critic | `match`, `refuted` or `open` |
| `piece` | Dreamer | A new building block and the solutions it came from |
| `link` | Dreamer | Two sequences whose programs are related, for the Critic to test |
| `question` | any | A request to another chain |

A family is a group of sequences that behave alike by simple measured signs (growth, sign changes, remainders,
differences). Families are computed, not taken from the names or descriptions in the encyclopedia.

## 7. Homeostat

Four values between 0 and 1, computed from the board after every session. They decide what happens next.

| Value | Measured as | High value leads to |
| --- | --- | --- |
| Curiosity (per family) | Learning progress: change in the share solved between the last 20 and the previous 20 attempts | more goals from that family |
| Boredom | 1 minus the best learning progress over all families, smoothed over sessions | unfamiliar families, longer sleep, in the end a request for help |
| Tension | Forecast error beyond what chance explains: average of `(p - y)^2 - p(1 - p)`, scaled and cut to 0 to 1 (`p` forecast, `y` result) | rechecking recent matches, new forecast weights |
| Energy | Share of the session's step budget still left | long searches early, cheap checks late |

Rules at the start, to be adjusted only on the tuning part of the data:

1. Tension above 0.6: the Critic goes first.
2. Boredom above 0.7: at least half of the goals come from families with fewer than 20 attempts.
3. Boredom above 0.8 for three sessions in a row: the agent may ask an outside model (section 8).
4. In every session 10% of goals are drawn at random. This keeps a fair measure of ability and prevents the agent from
   studying only what it already likes.

The existing code for homeostasis, goals, motivation, self-model, sleep and the knowledge graph in Reverse is reviewed
first and reused where it fits. Each reused part passes the same comparison as new code.

**Knowledge graph.** Nodes are sequences, families, programs and pieces. Links are only facts that were checked:
`solved_by`, `uses_piece`, `shift_of`, `differs_by_program`. Guesses are kept apart as hypotheses with the classes of
[EVOLUTION_MEMORY_AND_KNOWLEDGE.md](EVOLUTION_MEMORY_AND_KNOWLEDGE.md). Unused hypotheses fade; checked facts do not.

## 8. Outside models

- **No schedule.** A model is called only after rule 3 above, at most twice a week per agent. The Owner can set this to
  zero.
- **It gets** aggregated failures: families, kinds of programs tried, what the Critic refuted. No private data, no final
  test items, no secrets.
- **It returns** suggestions written in the language of section 5: new pieces or new kinds of steps. They enter the board
  as hypotheses with the source `outside` and are judged by the world like anything else.
- **It never** writes into memory, grades findings, changes goals or produces code that is run.
- **Switch-off test.** Before each phase closes, the agents run seven sessions without any outside help.
- Building the mechanisms themselves stays delegated to a strong model for now, as before, and is counted as outside
  work, not as the agents' own.

## 9. What is measured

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

## 10. Where things live

| Place | Holds |
| --- | --- |
| `Aether` | This strategy, decisions, results |
| `Aether_Lab` | Data pack, interpreter, the checker that alone holds the hidden terms, comparison reports |
| `Aether_Genesis/twin_genesis` | Solver, Dreamer, their memory format |
| `Aether_Reverse/twin_revers` | Explorer, Critic, homeostat |
| `twin_generations/play/` in the agent repositories | Current state and a short journal, one row per session |
| `Aether-data` | Full boards and long history, archived |
| Cloudflare | Start signal, stop button, a copy of the current state for the Control Center |

Rules:

- Sessions run as GitHub Actions jobs. The job that runs sessions has read-only access and no secrets. A second job
  without any agent program in it checks the format of the results and commits them.
- One session has a fixed step budget and a time limit of 20 minutes, and never overlaps the next one.
- State is written once at the end of a session. A broken session changes nothing and is reported.
- Every session row names the commit, the data pack, the seed and the budget, so it can be repeated.

**Size.** The Owner agreed to a ceiling of 20 MiB per agent, 60 MiB for a repository with both copies. The present limit of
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

## 11. Changes to the agents and the exam

- A new mechanism put directly into a copy is marked as outside work, as on 2026-12-26.
- A copy keeps a mechanism only if it passed its comparison (section 9).
- Programs found by the agents are data and need no code exam. Any code written by an agent or a model still runs only in
  the Lab's isolated exam.
- The half-hourly rounds pause when this strategy starts. The rule that one cycle in four stays the agent's own is then
  replaced by the 10% random goals and the switch-off test.
- Moving anything into the originals needs a separate Owner decision.

## 12. Phases

A phase closes when its gate is met, not on a date. If a gate is missed after the stated tries, work stops and the Owner
gets a short report with options.

| Phase | Content | Gate |
| --- | --- | --- |
| **0. Foundation** | Data pack, split, interpreter, checker, simple search as a baseline | Two runs with the same seed give identical results; the checker refuses planted wrong programs; the baseline is measured on the tuning part |
| **1. Solver and Explorer** | Both existing mechanisms moved to real sequences, sessions with memory | Better than the baseline on the tuning part in all five runs, and forecasts better than the past average |
| **2. Dreamer and Critic** | Pieces, links, refutation, the board | With pieces more sequences are matched than without them on the same budget; the Critic finds at least 90% of planted false matches |
| **3. Homeostat** | The four values choose what to do | Chosen goals bring more learning per step than random ones; every drive compared with and without |
| **4. Running alone** | Sessions every 30 minutes for seven days, then the switch-off test | The random goals show growth over the week; no manual repair; learning continues without outside help |
| **5. Real competition** | Both agents get all four chains and develop them separately on the same data | Clear scores for each; at least one finding of one agent helps the other after a check |
| **6. Second world** | Small open-source functions with their tests, run in the Lab's isolation | Written as a separate plan after phase 4 |
| **7. Originals** | Whether proven mechanisms move into the live agents | Owner decision |

Phases 1 to 3 allow three serious attempts each. A serious attempt changes the method, not only a setting.

## 13. Risks

| Risk | Answer |
| --- | --- |
| The agents learn only easy families | 10% random goals; results shown per family |
| Solver and Explorer fit each other and nothing else | The final test and random goals do not depend on either of them |
| Rules that fit by chance | At least 9 terms that stay hidden even after all questions, Critic, preference for short programs, the word *match* |
| Gains come from more computing | Fixed step budgets in every comparison |
| Our own knowledge leaks in through the steps | Steps are fixed and dated before the final test; later additions are listed as outside work |
| Search becomes too slow | Shared results for equal programs, compiled inner loop, smaller pack before smaller standards |
| The look of a mind is taken for a mind | Agents left alone with memory [produce projects, self-study or philosophy](https://arxiv.org/abs/2509.21224), without proven value; only section 9 counts |
| Too many mechanisms at once | One new mechanism per comparison |

## 14. Owner decisions

| Decision | State |
| --- | --- |
| Main direction: a real world and four chains in place of small code changes | Agreed 2026-12-26 |
| Up to 20 MiB per agent, 60 MiB per repository with copies | Agreed 2026-12-26, applied when needed |
| Start of phase 0 and pause of the half-hourly rounds | **Open** |
| Automatic sessions every 30 minutes (phase 4) | Open, asked when phase 3 closes |
| Second world, transfer into the originals | Open, later |

## 15. What was taken from the Owner's concept

The Owner's four concept papers of 2026-12-26 are the origin of this strategy.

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

## 16. Sources

- [Alien Coding](https://arxiv.org/abs/2301.11479) and [Learning Program Synthesis for Integer Sequences from Scratch](https://arxiv.org/abs/2202.11908): self-learning on the same encyclopedia.
- [Absolute Zero](https://arxiv.org/abs/2505.03335): inventing tasks for oneself, with an executor as judge.
- [Darwin Gödel Machine](https://arxiv.org/abs/2505.22954): an archive of stepping stones.
- [MAGELLAN](https://arxiv.org/abs/2502.07709): choosing goals by predicted learning progress.
- [LILO](https://arxiv.org/abs/2310.19791): building a library of pieces from solutions.
- [Large Language Models Cannot Self-Correct Reasoning Yet](https://arxiv.org/abs/2310.01798).
- [What Do LLM Agents Do When Left Alone?](https://arxiv.org/abs/2509.21224)
