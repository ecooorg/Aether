# Aether Control Center — Architecture

The Control Center is owned and deployed from `ecooorg/Aether`. It is the Owner's view of the agent Aether
([strategy](AGENT_DEVELOPMENT_STRATEGY.md)) and the place where the Owner starts and stops its sessions. How sessions are run is
in [Operations](OPERATIONS.md).

| Part | File | Runs as |
|---|---|---|
| Page | `control-center/ui/` | assets of Worker `cc` |
| Sign-in and button API | `control-center/worker.js`, `control-center/control.js` | Worker `cc` |
| Series of sessions | `control-center/scheduler/` | Worker `ecooorg-scheduler`, every minute |
| Tests | `control-center/tests/` | the deploy workflow |

The page of the closed preparatory stage, its loop and its buttons were removed on 2026-12-26; they remain in the history of
this repository.

## What the page shows

Everything is open: no folded blocks and no drop-down lists. It is written in English and made for a width of 800 pixels.
Top to bottom:

- One sentence: did Aether become better, by the newest won comparison of sequences solved.
- "Needs your attention", only when a series ended with a problem or a decision of the Owner is needed.
- Stopped or running, what it does now and why, progress of the series and of a comparison, the buttons.
- The current phase: the steps of the [plan](DEVELOPMENT_PLAN.md) in one line each, with the result of finished steps, what is being
  built now and when that was last updated; one line for every earlier phase.
- The share of randomly drawn, still unsolved sequences that it solves, session by session.
- The two halves: version in use, what it brought, whether a new version waits.
- The newest three comparisons with their question, both values and the verdict.
- The four drives. Until the homeostat is built (phase 3) the bars are empty and the page says so.
- The newest rules it found, written as formulas, with a link to the sequence.
- The [ladder](AUTONOMY_AND_SELF.md) with the level reached and the next test, from `control-center/ui/ladder.json`. That file is
  changed only when a test of the ladder was passed or lost.
- The newest five lines of the log.

## Progress of the building

`AETHER_PROGRESS.json` in the root of this repository is written by the assistant, not by the agent: at the start and end of every
step, and during long ones. A step is `done` only with a result in plain words and a link to its proof; one that did not help
is `dropped`. The page shows a change within two minutes. If work stops, the age of the last update shows it.

## Buttons

A button only writes the wish; the scheduler acts on it within a minute.

| Button | Effect |
|---|---|
| One session, 10 sessions, 25 sessions | A series: each session starts when both halves have recorded the one before |
| Stop | Cancels a running session and a running comparison; nothing new starts. A session that had already ended is still recorded, so both halves stay in step |

A session that fails is repeated once; a second failure in a row ends the series, and nothing starts until a button is pressed.
The same holds for recording a session. If GitHub cannot be reached, the scheduler simply tries again a minute later.

A session or comparison started by hand on GitHub appears on the page too, and its result is recorded in the same way.

## State and security

The Workers share the KV namespace `AETHER_CONTROL_CENTER`: `world:control` is written by `cc` after the owner GitHub
sign-in (same-origin requests only), `world:state` by the scheduler. Both are only working copies: sessions, comparisons,
versions and rules are read from the repositories of the two halves after every new commit there. The scheduler's GitHub token
is a secret of `ecooorg-scheduler` set by the Owner; the browser never receives tokens. The buttons grant no authority beyond
sessions of the agent: live agents of the earlier stage and Stage B stay closed.
