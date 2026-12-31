# Operations: running, watching, stopping and repairing

**Topic owner:** this document. **Parent:** [development plan](DEVELOPMENT_PLAN.md).

## 1. What runs, and who starts it

| What | Workflow | Started by | How often |
| --- | --- | --- | --- |
| Lives on the islands: up to 20 machines, 90 minutes each | `island.yml` in Aether_Lab | the assistant | one or two series at a time |
| The agent on the control islands, and the count of each finished series ([section 7](#7-control-center)) | `day.yml` in Aether_Lab | the clock and each finished series | every night |
| Judging a frozen learner | the same workflow with the judge's seeds | the assistant, once per learner | when a learner is frozen |
| Publication of shared rules | `publish-mirrors.yml` in Aether | a change of a file that is copied | by itself |
| Live state for a new conversation: `AETHER_STATE.json` and the state in [Handover](HANDOVER.md) | `state.yml` in Aether | a change of the plan file or a push of the scheduler | at once and hourly |
| Checks of documents, register and versions | `checks.yml` in Aether | a change | by itself |
| Archive check | `data-archive-integrity.yml` in Aether | the clock | daily |
| State of the page | Worker `ecooorg-scheduler` | the clock | every minute |

A series of lives: start `island.yml` with `label`, `plan` (the arguments of `python -m island.trial`) and `parts`. A series takes all 20 machines by default; they are shared
with the checks of all repositories, so give it `parts=14` when a check or a keeping job must not wait. Outcomes go to `lab/island/<name>-<run>/lives.json.gz` in `Aether-data`. A failed life is reported, never silently left out.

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
grows. **Focus now** stands on top: the goals not reached, the largest gap first, with whether the gap is a step back beyond chance and what the best
changed copy did for it. It is made from the measurements (Lab `island/days.py`), never written by hand, and the same list opens
[HANDOVER.md](HANDOVER.md) for whoever works next. Then: the number of goals reached; one bar per goal with the share of unseen islands on which it is met, the 90% line and the mark of the first
agent; two column charts, version by version (average score over the goals, exam). Every block says in one plain sentence what it shows (Owner, 31.12). **Day by day** (Owner, 31.12): the direction against
yesterday and a week ago (progress, no change, regress: goals reached, or the mean share by 2 points and more), each goal day by day
with what it moved, the last seven days in columns, the work of each day, and how long the agent has not changed. Work is not progress and is shown apart. Islands 62001-62040 are
only shown: no successor is chosen and nothing is trained on them. Below it: what needs the Owner's decision (only when something does), what runs
now with the Stop button, and the steps under way and next. Nothing is folded away or dropped down, and nothing about finished lines of work is shown
(Owner: an English page with only what is useful). A banner above all appears only when the scheduler is silent.

| What | Single source | Reaches the page |
| --- | --- | --- |
| Goals and progress | `control-center/goals.json`, list `history`: one entry per agent, counted by `python -m island.progress` (Lab) on the same unseen islands | within two minutes |
| Day by day | Lab `island/days.json`, written by `day.yml`: every night the agent lives on islands 62001-62040 (the same every night), and every finished island series is counted as work | within two minutes |
| Stages and steps | `AETHER_PROGRESS.json` | within two minutes |
| Running work | GitHub Actions, read by the scheduler | within about a minute |

The scheduler reads the files again after every commit to `main` of Aether; nothing has to be deployed for new numbers. The
[execution register](../AETHER_EXECUTION_REGISTER.md) and `AETHER_STATE.json` are made from the same `AETHER_PROGRESS.json`: `state.yml` rebuilds both after every
change of the plan and once an hour and fails if they do not agree with it; `checks.yml` compares the register too.

A button only writes the wish; the scheduler acts on it within a minute. **Stop everything** cancels series on the islands, rounds, relays, sessions and
comparisons, and nothing new starts.

The Workers share the KV namespace `AETHER_CONTROL_CENTER`: `world:control` is written by `cc` after the Owner's GitHub sign-in (same-origin requests only),
`world:state` by the scheduler. Both are working copies. The scheduler's GitHub token is a secret of `ecooorg-scheduler` set by the Owner; the browser never
receives tokens.
