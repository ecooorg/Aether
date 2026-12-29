# Aether Control Center — Architecture

The Control Center is owned and deployed from `ecooorg/Aether`. It is the Owner's view of the agent Aether
and of the seven [goals](GOALS.md). How work is started and stopped is in [Operations](OPERATIONS.md).

| Part | File | Runs as |
|---|---|---|
| Page | `control-center/ui/` | assets of Worker `cc` |
| Sign-in and button API | `control-center/worker.js`, `control-center/control.js` | Worker `cc` |
| Sessions, rounds and the state of the page | `control-center/scheduler/` | Worker `ecooorg-scheduler`, every minute |
| Tests | `control-center/tests/` | the deploy workflow |

The page of the closed preparatory stage, its loop and its buttons were removed on 2026-12-26; they remain in the history of
this repository.

## What the page shows

The first glance must tell which goals are held and what is being done about the others. Everything is open: no folded blocks. It is written in English
and works from the width of a phone. Top to bottom:

- **The seven goals**: for each whether an agent holds it, and the marks of every agent the judge has examined.
- **What we are examining**: runs under way (series on the islands, read from GitHub), then finished work with its result, newest first.
- A banner only when something is wrong, for example when the scheduler has been silent for 40 minutes.
- "Needs your decision": a problem or an open question.
- The Stop button and the age of the data (red when old).
- The plan in short: steps under way or next and the last two finished, with a link to the register.
- **Closed line of number sequences**, at the end and only for the record: exam over time, best prototypes, the champion and its practice buttons.

## Where the numbers come from

| What | Written by | Reaches the page |
|---|---|---|
| The seven goals: `control-center/goals.json` | the assistant, after the judge has examined a frozen agent; the source is `island/results/` in Aether_Lab | within two minutes |
| Running work | GitHub Actions (series on the islands, and the kinds of the closed line); read by the scheduler | within about a minute |
| What each idea is for: `tournament/register.json` in `Aether_Lab` | the assistant, when an idea is added | within a few minutes |
| Work outside GitHub: `control-center/board.json` | the assistant | within a few minutes |
| Exams and rounds: `AETHER_SCOREBOARD.json` | workflow `scoreboard.yml` with `scripts/scoreboard.py`, from the private outcomes in `Aether-data`; started by the scheduler when a round ends, and hourly | within minutes after a round |
| Ceilings and exams of the champion: `control-center/measurements.json` | the assistant, only when they are measured anew | with the next scoreboard |
| Next round: `tournament/next-round.json` in `Aether_Lab` (`label`, `title`, `why`, `life`, `sitting`, `hours`, `lives`) | the assistant, when a round is prepared | within about a minute |
| Plan: `AETHER_PROGRESS.json` | the assistant, at the start and end of a step | within two minutes |

`AETHER_SCOREBOARD.json` holds totals only: no sequence, answer or program leaves the private repository. A best prototype
enters the line only with three lives and at most one false answer in three. A plan step is `done` only with a result in plain
words and a link to its proof; one that did not help is `dropped`.

## Buttons

A button only writes the wish; the scheduler acts on it within a minute.

| Button | Effect |
|---|---|
| Start round N | Starts exactly the round prepared in `Aether_Lab`, once. Another label, or a round already running, starts nothing |
| One session, 10 sessions | A series of practice sessions of the champion: each starts when both halves have recorded the one before |
| Stop everything | Cancels series on the islands, a running round, relay, session and comparison; nothing new starts. A cancelled round gives no result. A session that had already ended is still recorded, so both halves stay in step |

A session that fails is repeated once; a second failure in a row ends the series, and nothing starts until a button is pressed.
The same holds for recording a session. If GitHub cannot be reached, the scheduler simply tries again a minute later.

A session or comparison started by hand on GitHub appears on the page too, and its result is recorded in the same way.

## State and security

The Workers share the KV namespace `AETHER_CONTROL_CENTER`: `world:control` is written by `cc` after the owner GitHub
sign-in (same-origin requests only), `world:state` by the scheduler. Both are only working copies: sessions, comparisons,
versions and rules are read from the repositories of the two halves after every new commit there. The scheduler's GitHub token
is a secret of `ecooorg-scheduler` set by the Owner; the browser never receives tokens. The buttons grant no authority beyond
sessions of the agent and prepared rounds of the tournament: live agents of the earlier stage and Stage B stay closed.
