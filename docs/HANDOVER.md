# Handover

For the assistant that continues the work in a new conversation. It says where to look; it repeats nothing. Rules are in `AGENTS.md`.

## First steps

1. Read [Goals](GOALS.md), the [plan](DEVELOPMENT_PLAN.md) and [Agent architecture](AGENT_ARCHITECTURE.md): the main work is the seven goals on the islands.
2. Read [AETHER_STATE.json](../AETHER_STATE.json): open steps, running and finished lives, recent commits of all repositories. It is built by itself.
3. Read the private note `handover/NOTE.md` in `Aether-data` (how to work with the Owner, practical lessons, what is told nowhere else) and the last
   entries of `handover/LOG.md`.
4. Recreate the scheduled checks as the note says. Finish what runs, then go on with the open steps, several tracks side by side.

## When a run finishes

1. Numbers of ideas on trial go into [Ideas](IDEAS.md); a judged agent into [Results](RESULTS.md) and `control-center/goals.json`.
2. The step changes in `AETHER_PROGRESS.json`, and only there; then `python scripts/render_execution_register.py`.
3. An entry in the private log.

## Constraints in force

- A learner is frozen in a commit before the islands of the judge are used, judged once, and the bars stay. Used seeds are in the plan, section 3.
- The champion of the closed line is not changed. Its probe rows are only read; its tuning and final sets are not read.
- The assistant writes worlds, judges and learners, so its work is marked as outside work and a final test is never opened by it.
- Learners and prototypes run only in the Lab's jobs without secrets.
- Dialogues, weights learned from them and `Aether-data` stay private. Outside runtimes get only narrow tokens.
