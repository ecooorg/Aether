# Aether Control Center — Architecture

The Control Center is owned and deployed from `ecooorg/Aether`. It is the Owner's view of the agent Aether
([strategy](AGENT_DEVELOPMENT_STRATEGY.md)) and the place where the Owner starts and stops its sessions. How sessions are run is
in [Operations](OPERATIONS.md).

| Part | File | Runs as |
|---|---|---|
| Page | `control-center/ui/` | assets of Worker `cc` |
| Sign-in and button API | `control-center/worker.js`, `control-center/control.js` | Worker `cc` |
| Sessions, rounds and the state of the page | `control-center/scheduler/` | Worker `ecooorg-scheduler`, every minute |
| Tests | `control-center/tests/` | the deploy workflow |

The page of the closed preparatory stage, its loop and its buttons were removed on 2026-12-26; they remain in the history of
this repository.

## What the page shows

Rebuilt on 2026-12-28 at the Owner's request: the first glance must tell progress, standstill or regress, and nothing on the
page may depend on somebody remembering to write it down. Everything is open: no folded blocks. It is written in English and
works from the width of a phone. Top to bottom:

- **One word**, decided by `ui/verdict.js` from exams alone. The exam is always the same 2,000 unseen sequences.

| Word | When |
|---|---|
| Progress | A right-answer count beat every earlier one by more than chance (5%, at least 5 answers) in the last 48 hours |
| Regress | The newest exam of the champion is below its own best by more than chance |
| Standstill | Neither of the two |
| No signal | The scheduler has given no sign of life for 40 minutes; this outranks the others |

- Four numbers: champion, best new prototype, what is known to be solvable, ideas that proved themselves.
- "Needs your decision": a problem, an open question, or the next round with its reason, size and start button.
- What runs now, with finished and failed lives, a guess of the time left, and the age of the data (red when old).
- The exam over time, with what the two languages are known to be able to write.
- The newest finished round: every idea before and after its life, without the idea, false answers, and whether it still grows.
- The plan in short: steps under way or next and the last two finished, with a link to the register.
- The champion, its practice buttons and latest rules. It is paused as the yardstick; the buttons ask first.
- The newest six lines of the log.

## Where the numbers come from

| What | Written by | Reaches the page |
|---|---|---|
| Running work | GitHub Actions; read by the scheduler | within about a minute |
| Exams and rounds: `AETHER_SCOREBOARD.json` | workflow `scoreboard.yml` with `scripts/scoreboard.py`, from the private outcomes in `Aether-data`; started by the scheduler when a round ends, and hourly | within minutes after a round |
| Ceilings and exams of the champion: `control-center/measurements.json` | the assistant, only when they are measured anew | with the next scoreboard |
| Next round: `tournament/next-round.json` in `Aether_Lab` (`label`, `title`, `why`, `life`, `sitting`, `hours`, `lives`) | the assistant, when a round is prepared | within about a minute |
| Plan: `AETHER_PROGRESS.json` | the assistant, at the start and end of a step | within two minutes |

`AETHER_SCOREBOARD.json` holds totals only: no sequence, answer or program leaves the private repository. A best prototype
enters the line only with three lives and at most one false answer in three. A plan step is `done` only with a result in plain
words and a link to its proof; one that did not help is `dropped`. The word at the top never reads the plan.

## Buttons

A button only writes the wish; the scheduler acts on it within a minute.

| Button | Effect |
|---|---|
| Start round N | Starts exactly the round prepared in `Aether_Lab`, once. Another label, or a round already running, starts nothing |
| One session, 10 sessions | A series of practice sessions of the champion: each starts when both halves have recorded the one before |
| Stop everything | Cancels a running round, session and comparison; nothing new starts. A cancelled round gives no result. A session that had already ended is still recorded, so both halves stay in step |

A session that fails is repeated once; a second failure in a row ends the series, and nothing starts until a button is pressed.
The same holds for recording a session. If GitHub cannot be reached, the scheduler simply tries again a minute later.

A session or comparison started by hand on GitHub appears on the page too, and its result is recorded in the same way.

## State and security

The Workers share the KV namespace `AETHER_CONTROL_CENTER`: `world:control` is written by `cc` after the owner GitHub
sign-in (same-origin requests only), `world:state` by the scheduler. Both are only working copies: sessions, comparisons,
versions and rules are read from the repositories of the two halves after every new commit there. The scheduler's GitHub token
is a secret of `ecooorg-scheduler` set by the Owner; the browser never receives tokens. The buttons grant no authority beyond
sessions of the agent and prepared rounds of the tournament: live agents of the earlier stage and Stage B stay closed.
