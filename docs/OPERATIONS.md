# Operations: running, watching, stopping and repairing

**Topic owner:** this document. **Parent:** [development plan](DEVELOPMENT_PLAN.md).

## 1. What runs, and who starts it

| What | Workflow | Started by | How often |
| --- | --- | --- | --- |
| Lives on the islands: up to 12 machines, 180 minutes each | `island.yml` in Aether_Lab | the assistant | one or two series at a time |
| The agent on the control islands, and the count of each finished series ([section 7](#7-control-center)) | `day.yml` in Aether_Lab | a new agent, each finished series, the scheduler at 00:35 UTC | lives only when the agent or the exam has changed |
| The agent's own evolution: rewritten pieces of its code tried on practice islands | `evolve.yml` in Aether_Lab | itself: each round starts the next; `"paused": true` in `island/evolution.json` stops it | always, on 6 of the 12 lanes |
| Judging a frozen learner | the same workflow with the judge's seeds | the assistant, once per learner | when a learner is frozen |
| Publication of shared rules | `publish-mirrors.yml` in Aether | a change of a file that is copied | by itself |
| Live state for a new conversation: `AETHER_STATE.json` and the state in [Handover](HANDOVER.md) | `state.yml` in Aether | a change of the plan file or a push of the scheduler | at once and hourly |
| Checks of documents, register and versions | `checks.yml` in Aether | a change | by itself |
| Archive check | `data-archive-integrity.yml` in Aether | the clock | daily |
| State of the page | Worker `ecooorg-scheduler` | the clock | every minute |

A series of lives: start `island.yml` with `label`, `plan` (the arguments of `python -m island.trial`) and `parts`. GitHub gives all repositories 20 machines
together. Lives take 12 lanes at most, all series together (`island.yml`, `queue: max`); a further series waits its turn, and eight machines are left for checks, counting,
the publication of the Owner's page and Aether_Train, which shares them. Outcomes go to `lab/island/<name>-<run>/lives.json.gz` in `Aether-data`. A failed life is reported, never silently left out.

Not started any more: rounds of the tournament, relays, practice sessions and comparisons of the champion. Their workflows stay, but the private data pack they read was removed on 31.12.2026 (Owner), so they run only after it is restored from the history of `Aether-data`.

## 2. Stop and undo

| Need | Way |
| --- | --- |
| Stop everything | The Stop button: lives on islands, rounds, sessions and comparisons are cancelled, nothing new starts |
| Undo a learner | Its weights and settings are files in a commit: return to the commit before |
| Doubt about the island or its judge | Freeze: no mark counts until the planted bad agents are caught again |

Undo is always a new commit. History is never rewritten.

## 3. When something breaks

| Sign | What to do |
| --- | --- |
| A life fails | Its error is in the outcome file. Find the cause; the comparison is repeated with all its partners, not only the failed one |
| A learner does better than the one that was told the laws | A leak or a fault of the judge until shown otherwise |
| Result on development islands is not confirmed by the judge | Too few islands were used for the choice: say so, use more, take fresh ones |
| Checks of a repository are red | Repair before new work; a fault in our code gets a test that would have caught it |
| The page is silent for 40 minutes | Look at the log of the scheduler; the work itself does not depend on it |

Tests and thresholds are not loosened to make something pass.

## 4. Limits

| Item | Limit |
| --- | --- |
| GitHub machines | 20 at once, shared by all six repositories |
| One job | 90 minutes |
| Paid runs, training runs, outside models | only on the Owner's word |
| `Aether-data` | the ceiling set in Shared Core |

## 5. Data and safety

- Jobs that run learners have no secrets and cannot write. Only the job that keeps outcomes has a token, and it runs no learner.
- Learners cannot import the laws, the judge or the exam; a test checks it.
- Private data never goes into a public repository; public documents hold totals only.

## 6. Reports to the Owner

| When | What |
| --- | --- |
| While the assistant works | A short message every 10 to 15 minutes: what is happening, what was found |
| After a series or a judgement | The numbers, what they mean for which goal, what is next |
| During the big experiment | One short message a day, at once if something stops |

Reports are in Russian in the chat; records in the repositories are in English. Bad news comes first.

## 7. Control Center

The Owner's page, https://cc.ecooorg.workers.dev. Code: `control-center/` (page `ui/`, sign-in and buttons `worker.js`, scheduler `scheduler/`), deployed by
`aether_control_center_deploy.yml` as the Workers `cc` and `ecooorg-scheduler`.

The first screen answers, in pictures and plain words (Owner, 31.12): what to work on now, how far the seven goals are reached, and whether that
grows. **Focus now** stands on top: the goals not reached, the largest gap first, with what the best changed copy did for each; when none is missing, the step of
the plan that is under way. The same list opens [HANDOVER.md](HANDOVER.md). Then **the main agent by name**: the goals it reaches, each beside the agent
before it on the same islands, and its exams. Then every version, **day by day** the measurements on the islands 62001-62040, and the work of each day (effort,
shown apart). These islands are only shown: no successor is chosen and nothing is trained on them. Every block says in one plain sentence what it shows
(Owner, 31.12). Below it: what needs the Owner's decision (only when something does), what runs
now with the Stop button, and the steps under way and next. Nothing is folded away or dropped down, and nothing about finished lines of work is shown
(Owner: an English page with only what is useful). A banner above all appears only when the scheduler is silent.

**One source, no copies (Owner, 2.1.2027).** Nothing on the page is written for the page. Who the agent is comes from its passport; its numbers from its lives.

| What | Single source | Made by |
| --- | --- | --- |
| Who the main agent is | Lab `agent/passport.json`, `agent/history.json` | The rule of generations |
| Its goals and exams beside those of the agent before it; focus; days; work | Lab `island/days.json` (`now`, `agents`, `focus`, `days`) | `island/days.py` through `day.yml`, never by hand |
| How the agent's own evolution goes | Lab `island/evolution.json` | `evolve.yml`, after every round |
| Stages and steps | `AETHER_PROGRESS.json` | The assistant |
| Running work | GitHub Actions | GitHub |
| Titles of the goals, the three agents from before the generations | `control-center/goals.json` | Past: it does not change |

How it stays true, each point against a way in which it was wrong before:

1. **A new agent is shown at once.** A replacement changes the passport; a test of the Lab refuses the commit unless `python -m island.days refresh` was run in it.
   Its numbers are those of the series in which it won, until its lives on the daily islands are finished.
2. **Numbers of one agent are never shown as another's.** The page compares the agent of the passport with the one the numbers belong to and says so if they differ.
3. **A lost run loses nothing.** Every run of `day.yml` counts all series that are not counted yet. A measurement is started at once for a new agent, and at night (00:35 UTC,
   by the scheduler) if the agent's code or the exam has changed; an unchanged agent repeats its lives exactly and keeps its numbers.
4. **The page reads again** within a minute of a commit to Aether or the Lab, from exactly that commit, after a deployment, and once an hour in any case. A page left open
   loads itself anew when its code has changed.
5. **It is checked from outside.** `scripts/page_check.py` (job `page` of `state.yml`, every hour) asks `/health` which agent and which commits the page shows and compares them
   with the repositories. When they differ the run is red. A banner stands on the page itself when the scheduler is silent or a source cannot be read.
6. **It does not wait for the islands.** Eight machines stay free of our lives, for counting and for a new version of the page. Who the agent is and
   its numbers of the series it won need no machine of GitHub at all: they are in the commit of the passport, and the scheduler at Cloudflare reads them.

The [execution register](../AETHER_EXECUTION_REGISTER.md) and `AETHER_STATE.json` are made from `AETHER_PROGRESS.json` by `state.yml`, which fails if they do not agree with it.

A button only writes the wish; the scheduler acts on it within a minute. **Stop everything** cancels series on the islands, rounds, relays, sessions and
comparisons, and nothing new starts.

The Workers share the KV namespace `AETHER_CONTROL_CENTER`: `world:control` is written by `cc` after the Owner's GitHub sign-in (same-origin requests only),
`world:state` by the scheduler. Both are working copies. The scheduler's GitHub token is a secret of `ecooorg-scheduler` set by the Owner; the browser never
receives tokens.
