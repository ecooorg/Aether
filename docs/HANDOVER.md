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

## Where the project is going

Read [Goals](GOALS.md), section 1, and [New world](NEW_WORLD.md) before anything else: the main work is the seven goals,
checked in the island workshop, whose design is agreed; its specification and building are next. Number sequences, the tournament and champion challengers are a side line: what
was started is finished, nothing new is started there.

## First steps

1. Read the private note and log, the live state and the goals (table above).
2. Recreate the scheduled checks as the note says.
3. Finish what runs (the note, section 5), then go on with the order of work in [Goals](GOALS.md), section 5.
4. When a side-line run finishes, apply its rule as written, add the result to [Results](RESULTS.md) and the state to
   `AETHER_PROGRESS.json`, then run `python scripts/render_execution_register.py`.

## Constraints in force

- The champion changes only through `challenger/` and a won and confirmed comparison; no new challenger is started (29.12.2026).
- The probe rows are only read: never used to build training data or memory. Tuning and final sets are not read.
- The assistant writes prototypes and challengers, so it does not open the final test. Every opening is logged.
- Code of a prototype or challenger runs only in the Lab's jobs without secrets.
- Dialogues, weights learned from them and `Aether-data` stay private. Outside runtimes get only narrow tokens.

## Where one-off material is

Private `Aether-data`: `archive/handover-2026-12-28/` (scripts, starting memory and logs of the last champion comparisons),
`archive/language-ceiling-2026-12-28/` (ceiling of the languages), `archive/proposals-2026-12-28/` (the Owner's
documents, 48 prototype ideas and the line-up). Each folder has a README.
