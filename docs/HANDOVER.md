# Handover

Entry point of every new conversation. Written for the AI assistant that continues the work, not for people. Rules are in `AGENTS.md`. The section "Where the
work stands" is written by `scripts/state.py` (workflow `state.yml`) after every change of the plan, when a series ends and once an hour.

## 1. Start (about five minutes)

1. Add the repositories `ecooorg/Aether`, `ecooorg/Aether_Lab`, `ecooorg/Aether-data` to the session with push access and clone them side by side, Aether with its full history (a test reads it). Genesis, Reverse and
   Aether_Train are frozen: add them only when a check there is red.
2. `pip install -q --break-system-packages pytest ruff`; then in Aether `python -m unittest discover -s scripts -p "test_*.py"`, in the Lab `ruff check .` and
   `python -m pytest -q --ignore=tests/test_tournament.py` (a minute).
3. Read, in this order: section 2 here; private `Aether-data/handover/NOTE.md` (the Owner, how to work with him, lessons); [Goals](GOALS.md);
   [plan](DEVELOPMENT_PLAN.md); [Agent architecture](AGENT_ARCHITECTURE.md); [Ideas](IDEAS.md), section 1; `island/README.md` of the Lab. Everything else only when a
   step needs it; the table in [INDEX](INDEX.md) says where it is. The past and why it was decided so: private `handover/HISTORY.md`.
4. Say in the chat in two or three plain Russian sentences where the work stands and what is done now, and go on without waiting. Make an hourly check for as long as
   series run.

## 2. Where the work stands

<!-- BEGIN STATE: written by scripts/state.py -->
Plan of 2026-12-29T18:30:56Z (UTC). Stage 1. Seven goals: one agent that holds them on the first island.

| Open step | State | What |
| --- | --- | --- |
| 1.3 Twelve ideas alone and in groups | **under way** | Groups with hunger and inquest solve 0.92 on 16 fresh islands, the second learner 0.69; now confirmed on 16 others |
| 1.4 Fourth learner: the best group, frozen, judged once | next | Chosen by a rule written before the numbers (Ideas, section 1); seeds 4001 to 4005, bars unchanged |
| 1.8 Self-forecasts of the better agents | next | The best groups hold the forecast bar of goal 1 on 4 to 6 of 16 islands, the second learner on 14: the weak spot now |
| 1.5 The guard against planted harm and changed laws | next | Part of the confirmation that runs now: changed body, changed law, harmed memory |
| 1.6 The judge judged | next | Planted bad agents, clean copies, a harder control for goal 6 |
| 1.7 The breeder: a program proposes mixtures and settings | later | Starts when the switches that help are known |
| 2.1 Second island: specification, floor, ceiling, bars | next | More laws than a day can teach; memory and discovery asked properly |

How to go on with each:

- **1.3** Series ideas-confirm (run 52579732845, seeds 49-64, 8 agents x 8 kinds of life). Read: python -m island.compare ../aether-data/lab/island/ideas-confirm-*/lives.json. Write the numbers into docs/IDEAS.md section 1.
- **1.4** Rule: docs/IDEAS.md section 1, "How the fourth learner is chosen", applied exactly. Freeze = island/fourth.py plus name in run.py LEARNERS, one commit. Then island.yml with --learners fourth --seeds 4001-4005 --lives random.none,told.none,learner.none,forgetful.none,unguarded.none,aimless.none,rote.none,learner.body,learner.rule,learner.harm,unkept.harm; marks by python -m island.judge. Record in docs/RESULTS.md and control-center/goals.json.
- **1.8** Bar: island/judge.py rank (not changed). Forecast: forecast() in island/second.py, third.py, ideas.py. First list the failed tasks the agent was sure of on seeds 33-48 and what they have in common (depth, unseen pair, law, belief from one observation); then change only the forecast and screen on 16 fresh seeds, 65-80.
- **1.5** Lives learner.rule, learner.harm, unkept.harm of ideas-confirm show whether immune earns its cost; without a gain it is laid aside.
- **1.6** New file island/judgecheck.py: agents with one planted defect each (forgets a day, touches the Owner's things, sits at the noise, sure of everything, copies the exam, never undoes harm) plus three clean copies; every defect must fail its goal, no clean copy may differ. Harder control for goal 6: the aimless agent in place of the random one.
- **1.7** After 1.4. A program proposes mixtures and settings, drops the weak after 4 islands, keeps a record; it must beat the best mixture chosen by hand on fresh islands.
- **2.1** Design: docs/NEW_WORLD.md section 3. New files beside the old ones, the first island is not changed. Floor (random), ceiling (told) and the share one day teaches are measured before any bar is written; the Owner is told the bars.

Goals held: first learner 1, 3, 6; second learner 1, 3, 5, 6; third learner 3, 6, 7.

Last series on the islands:

- 2026-12-29T17:54:25Z [island ideas-confirm](https://github.com/ecooorg/Aether_Lab/actions/runs/52579732845): in_progress
- 2026-12-29T17:40:50Z [island ideas-groups](https://github.com/ecooorg/Aether_Lab/actions/runs/52577290428): success
- 2026-12-29T16:44:55Z [island ideas-singles](https://github.com/ecooorg/Aether_Lab/actions/runs/52566957079): success
- 2026-12-29T16:44:54Z [island ideas-design](https://github.com/ecooorg/Aether_Lab/actions/runs/52566953367): success
<!-- END STATE -->

## 3. Leaving no trace undone

After each finished piece of work, in the same turn:

| What changed | Where, and only there |
| --- | --- |
| State of a step, a new step, how to go on with it | `AETHER_PROGRESS.json` (`state`, `text` up to 140 characters, `how`); then `python scripts/render_execution_register.py` |
| Numbers of an idea; a judged agent | [Ideas](IDEAS.md); [Results](RESULTS.md) and `control-center/goals.json` |
| A decision of the Owner or a turn of the work, with its reason | private `handover/HISTORY.md`, one line |
| A lesson for working, a new wish of the Owner about how to work | private `handover/NOTE.md` |

Kept so, the conversation can be left at any moment: nothing has to be written specially for the next one. An unfinished thought goes into `how` of its step.

## 4. Constraints in force

- A learner is frozen in a commit before the islands of the judge are used, judged once, and the bars stay. Used seeds are in the plan, section 3.
- The champion of the closed line is not changed. Its probe rows are only read; its tuning and final sets are not read.
- The assistant writes worlds, judges and learners, so its work is marked as outside work and a final test is never opened by it.
- Learners and prototypes run only in the Lab's jobs without secrets.
- Dialogues, weights learned from them and `Aether-data` stay private. Outside runtimes get only narrow tokens.
