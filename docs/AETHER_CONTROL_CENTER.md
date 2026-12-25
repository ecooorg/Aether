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

- Original against copy for every part of the exam: both scores and `better`, `no clear difference` or `worse`.
- Every workflow run that is not finished in Aether, Genesis, Reverse and Lab, and the step each agent's attempt has reached.
- What was tried and how it ended.
- A "needs your attention" block, only when the loop is silent, reports an error or keeps breaking.

## Buttons

Start 72 h, Pause, Resume, Stop, attempt interval, switch an agent on or off, One attempt, Undo last
change, Measure now. A button only writes the desired state; the loop acts on it within a minute.
Stop cancels running steps but lets a promotion's second check finish.

## State and security

The Workers share the KV namespace `AETHER_CONTROL_CENTER`: `loop:control` is written by `cc` after
the owner GitHub sign-in (same-origin requests only), `loop:state` by the loop. If `loop:control`
cannot be read, nothing is started. The loop's GitHub token is a secret of `ecooorg-scheduler` set by
the Owner; the browser never receives tokens, candidate source or private ledger rows. The buttons
grant no authority beyond the twin experiment: live agents and Stage B stay closed.
