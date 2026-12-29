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
Plan of 2026-12-29T22:57:21Z (UTC). Stage 1. Seven goals: one agent that holds them on the first island.

| Open step | State | What |
| --- | --- | --- |
| 1.4 Fourth learner: the best group, frozen, judged once | later | The rule froze none: the weakest bar had to hold on 13 of 16 islands, the best agent reached 9; goal 4 cannot reach 13 on this island |
| 1.7 The breeder: a program proposes mixtures and settings | later | Starts when the switches that help are known |
| 2.1 Second island: specification, floor, ceiling, bars | **under way** | Floor 3%, ceiling 100%, one day teaches 19%; draft bars wait for the Owner |
| 2.2 A learner for the second island: the finder | **under way** | Exam 0.84 on fresh islands; outdated law 0.66 to 0.78 with stirred, no first-island cost |

How to go on with each:

- **1.4** Rule: docs/IDEAS.md section 1, "How the fourth learner is chosen", applied exactly, to agents with the switch hindsight on (step 1.8); the choice needs a set of 16 islands not yet used (65 to 80 screened hindsight). Freeze = island/fourth.py plus name in run.py LEARNERS, one commit. Then island.yml with --learners fourth --seeds 4001-4005 --lives random.none,told.none,learner.none,forgetful.none,unguarded.none,aimless.none,rote.none,learner.body,learner.rule,learner.harm,unkept.harm; marks by python -m island.judge. Record in docs/RESULTS.md and control-center/goals.json.
- **1.7** After 1.4. A program proposes mixtures and settings, drops the weak after 4 islands, keeps a record; it must beat the best mixture chosen by hand on fresh islands.
- **2.1** Design: docs/NEW_WORLD.md section 3. New files beside the old ones, the first island is not changed. Floor (random), ceiling (told) and the share one day teaches are measured before any bar is written; the Owner is told the bars. Bar for own goals (from step 1.9): measure how fast the exam share rises (day 1 and the mean of the week), not only day 7, and keep the bar reachable where the control does well (a share of the gap to 1.0, not 1.5 times). Built 29.12: Lab island/far_laws.py, far_world.py, far_exam.py, far_run.py; series far-first (seeds 301-316, random, told, learner, forgetful; lives in Aether-data lab/island/far-first-*). Read it, take from it the floor, ceiling, the share of one day and how copies differ; then draft bars for the Owner, fix none before he has seen them. Measured on 29.12: see docs/IDEAS.md section 7; identical agents differ widely on one island, so bars hold on the mean of many islands; the draft is in Lab island/README.md, The far island.
- **2.2** Lab island/finder.py and the switches rested, unstuck, revise, recheck, glance, inquest of ideas.py. Screened on 301 to 316, confirmed on 317 to 332; what a switch costs on the first island is measured on 49 to 64. Freeze only after the bars are fixed, then judge once on new seeds.

Goals held: first learner 1, 3, 6; second learner 1, 3, 5, 6; third learner 3, 6, 7.

Last series on the islands:

- 2026-12-29T22:47:04Z [island near-stirred-again](https://github.com/ecooorg/Aether_Lab/actions/runs/52630524598): success
- 2026-12-29T22:47:03Z [island far-stirred-again](https://github.com/ecooorg/Aether_Lab/actions/runs/52630521290): success
- 2026-12-29T22:36:48Z [island near-stirred-confirm](https://github.com/ecooorg/Aether_Lab/actions/runs/52628908745): success
- 2026-12-29T22:36:47Z [island far-stirred-confirm](https://github.com/ecooorg/Aether_Lab/actions/runs/52628906299): success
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
