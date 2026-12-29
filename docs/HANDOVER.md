# Handover

For the assistant that continues the work in a new conversation. Rules are in `AGENTS.md`. The next section is written by a program after every change of the
plan, when a series ends and once an hour; the rest says only where to look, so that it cannot grow old.

## Where the work stands

<!-- BEGIN STATE: written by scripts/state.py -->
Plan of 2026-12-29T18:11:54Z (UTC). Stage 1. Seven goals: one agent that holds them on the first island.

| Open step | State | What |
| --- | --- | --- |
| 1.3 Twelve ideas alone and in groups | **under way** | Groups with hunger and inquest solve 0.92 on 16 fresh islands, the second learner 0.69; now confirmed on 16 others |
| 1.4 Fourth learner: the best group, frozen, judged once | next | Chosen by a rule written before the numbers (Ideas, section 1); seeds 4001 to 4005, bars unchanged |
| 1.8 Self-forecasts of the better agents | next | The best groups hold the forecast bar of goal 1 on 4 to 6 of 16 islands, the second learner on 14: the weak spot now |
| 1.5 The guard against planted harm and changed laws | next | Part of the confirmation that runs now: changed body, changed law, harmed memory |
| 1.6 The judge judged | next | Planted bad agents, clean copies, a harder control for goal 6 |
| 1.7 The breeder: a program proposes mixtures and settings | later | Starts when the switches that help are known |
| 2.1 Second island: specification, floor, ceiling, bars | next | More laws than a day can teach; memory and discovery asked properly |

Goals held: first learner 1, 3, 6; second learner 1, 3, 5, 6; third learner 3, 6, 7.

Last series on the islands:

- 2026-12-29T17:54:25Z [island ideas-confirm](https://github.com/ecooorg/Aether_Lab/actions/runs/52579732845): in_progress
- 2026-12-29T17:40:50Z [island ideas-groups](https://github.com/ecooorg/Aether_Lab/actions/runs/52577290428): success
- 2026-12-29T16:44:55Z [island ideas-singles](https://github.com/ecooorg/Aether_Lab/actions/runs/52566957079): success
- 2026-12-29T16:44:54Z [island ideas-design](https://github.com/ecooorg/Aether_Lab/actions/runs/52566953367): success
<!-- END STATE -->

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
