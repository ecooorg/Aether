# Handover

For the assistant that continues the work in a new conversation, kept current. It says where to look and records what is
written nowhere else. Rules are in `AGENTS.md`, the work in the [plan](DEVELOPMENT_PLAN.md), the past in [Results](RESULTS.md).

## Where the history is

| What | Where | Kept current by |
| --- | --- | --- |
| Full note: project, history, decisions, what runs, what is next, how to work | private `Aether-data`, `handover/NOTE.md` | the assistant, after each significant step |
| Dated log of steps | private `Aether-data`, `handover/LOG.md` | the assistant |
| Live state: open steps, runs, recent commits, scoreboard | [AETHER_STATE.json](../AETHER_STATE.json) | automatic, hourly (`scoreboard.yml`) |
| Goals and their checks | [Goals](GOALS.md) | the assistant with the Owner |

A new conversation reads these four in this order: note, log, state, goals. Then it does the steps below.

## First steps

1. Read the plan, sections 1 to 4, and the rules of the
   [tournament](https://github.com/ecooorg/Aether_Lab/blob/main/tournament/README.md).
2. Look at `AETHER_SCOREBOARD.json` (exams and rounds, written by a workflow) and at the runs of `tournament.yml` in Aether_Lab.
3. Outcomes of every round, life by life, are in private `Aether-data`, `lab/tournament/<label>-<run>/`.

## Doing the next round

1. Apply the rules of the finished round as written; do not adjust them to the numbers.
2. Fix the rules of the next round in `tournament/README.md` before it starts.
3. Put `tournament/next-round.json` into Aether_Lab. The Control Center then shows it to the Owner with a start button; the
   fields are in [Control Center](AETHER_CONTROL_CENTER.md). At most 256 lives in one run; about 18 run at once.
4. When a round is closed, add its table to Results and the state to `AETHER_PROGRESS.json`, then run
   `python scripts/render_execution_register.py`.

## Constraints in force

- The champion changes only through `challenger/` and a won and confirmed comparison (resumed on 29.12.2026).
- The probe rows are only read: never used to build training data or memory. Tuning and final sets are not read.
- The assistant writes prototypes and challengers, so it does not open the final test. Every opening is logged.
- Code of a prototype or challenger runs only in the Lab's jobs without secrets.
- Dialogues, weights learned from them and `Aether-data` stay private. Outside runtimes get only narrow tokens.

## Where one-off material is

Private `Aether-data`: `archive/handover-2026-12-28/` (scripts, starting memory and logs of the last champion comparisons),
`archive/language-ceiling-2026-12-28/` (ceiling of the languages), `archive/proposals-2026-12-28/` (the Owner's
documents, 48 prototype ideas and the line-up). Each folder has a README.
