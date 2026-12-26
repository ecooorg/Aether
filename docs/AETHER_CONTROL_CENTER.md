# Aether Control Center — Architecture

**State:** this describes the page as it is, made for the closed preparatory stage. Its replacement is step 01.6 of the
[development plan](DEVELOPMENT_PLAN.md); what it will show is in [Operations](OPERATIONS.md), section 2.

The Control Center is owned and deployed from `ecooorg/Aether`. It is the Owner's view of the twin
experiment (`docs/TWIN_EXPERIMENT.md`) and the only place where the Owner starts and stops it.

| Part | File | Runs as |
|---|---|---|
| Page | `control-center/ui/` | assets of Worker `cc` |
| Sign-in and button API | `control-center/worker.js`, `control-center/control.js` | Worker `cc` |
| Experiment loop | `control-center/scheduler/` | Worker `ecooorg-scheduler`, every minute |
| Tests | `control-center/tests/` | the deploy workflow |

## What the page shows

Everything is open: no folded blocks and no drop-down lists. Dates are written in English. Top to bottom:

- One sentence: are the copies better than the originals, and one coloured mark per skill.
- "Needs your attention", only when the loop is silent, reports an error, keeps breaking, or a GitHub run
  has been waiting for more than an hour.
- The experiment: stopped, running (time left and end) or paused, its buttons and the attempt interval.
- One card per agent: its buttons, what it does now or how long until its next attempt, every part of the
  exam as two bars (original and copy, with the copy's earlier scores) and its attempts as squares.
- Kept improvements, then the newest 20 attempts in full: idea, every score it moved, changed files.
- What runs on GitHub, then the log.

## Buttons

A button only writes the desired state; the loop acts on it within a minute.

- Experiment: Start, Pause, Resume, Stop, Restart 72 h clock, Measure now, attempt interval.
- Agent: One attempt, Cancel attempt, Switch off or on, Undo last change.
- Outside ideas, per agent: Ask Gemini, Ask in chat, Copy brief, Add pasted ideas, Remove.
- GitHub run: Cancel run, only for a run the page lists.

Stop and Cancel attempt cancel running steps but let a promotion's second check finish.

## State and security

The Workers share the KV namespace `AETHER_CONTROL_CENTER`: `loop:control` is written by `cc` after
the owner GitHub sign-in (same-origin requests only), `loop:state` by the loop. If `loop:control`
cannot be read, nothing is started. The loop's GitHub token is a secret of `ecooorg-scheduler` set by
the Owner; the browser never receives tokens, candidate source or private ledger rows. The buttons
grant no authority beyond the twin experiment: live agents and Stage B stay closed.

`loop:state` is only a working copy. The loop sends every finished attempt and comparison to
`twin-history.yml` in the Lab, which adds them to `lab/twin-history/history.jsonl` of the private
`ecooorg/Aether-data`. A record counts as saved after that run succeeds; a failed save is tried again
after 30 minutes.
