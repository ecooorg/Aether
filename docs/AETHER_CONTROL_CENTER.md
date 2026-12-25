# Aether Control Center — Architecture

The Control Center is owned and deployed from `ecooorg/Aether`. It is the Owner's view of the twin
experiment (`docs/TWIN_EXPERIMENT.md`) and the only place where the Owner starts and stops it.

| Part | File | Runs as |
|---|---|---|
| Page | `control-center/ui/` | assets of Worker `cc` |
| Sign-in and button API | `control-center/worker.js`, `control-center/control.js` | Worker `cc` |
| Experiment loop | `control-center/scheduler/` | Worker `ecooorg-scheduler`, every minute |
| Tests | `control-center/tests/` | the deploy workflow |

## What the page shows

Top to bottom, the most important first:

- One sentence: are the copies better than the originals.
- Stopped, running (time left) or paused, what to do next, and only the buttons that apply.
- One line per agent; opening it lists every part of the exam, with both scores only where they differ.
- The step each open attempt has reached.
- Kept improvements, then the last attempts in a few words, with the idea's text behind a tap.
- "More": attempt interval, Measure now, per-agent switch, One attempt, Undo last change, other GitHub
  runs and the log.
- "Needs your attention" appears only when the loop is silent, reports an error or keeps breaking.

## Buttons

A button only writes the desired state; the loop acts on it within a minute. Stop cancels running steps
but lets a promotion's second check finish.

## State and security

The Workers share the KV namespace `AETHER_CONTROL_CENTER`: `loop:control` is written by `cc` after
the owner GitHub sign-in (same-origin requests only), `loop:state` by the loop. If `loop:control`
cannot be read, nothing is started. The loop's GitHub token is a secret of `ecooorg-scheduler` set by
the Owner; the browser never receives tokens, candidate source or private ledger rows. The buttons
grant no authority beyond the twin experiment: live agents and Stage B stay closed.
