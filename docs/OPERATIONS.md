# Operations: running, watching, stopping and repairing

**Topic owner:** this document. **Parent:** [development plan](DEVELOPMENT_PLAN.md). What the page shows is in [Control Center](AETHER_CONTROL_CENTER.md).

## 1. What runs, and who starts it

| What | Workflow | Started by | How often |
| --- | --- | --- | --- |
| Lives on the islands: up to 20 machines, 90 minutes each | `island.yml` in Aether_Lab | the assistant | one or two series at a time |
| Judging a frozen learner | the same workflow with the judge's seeds | the assistant, once per learner | when a learner is frozen |
| Publication of shared rules | `publish-mirrors.yml` in Aether | a change of a file that is copied | by itself |
| Register, scoreboard, archive check | workflows of Aether | a change, or the clock | by itself |
| State of the page | Worker `ecooorg-scheduler` | the clock | every minute |

A series of lives: `gh workflow run island.yml -f label=<name> -f plan="<arguments of python -m island.trial>" -f parts=20`. Outcomes go to
`lab/island/<name>-<run>/lives.json` in `Aether-data`. A failed life is reported, never silently left out.

Not started any more: rounds of the tournament, relays, practice sessions and comparisons of the champion. Their workflows and buttons still work.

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
