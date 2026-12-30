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
4. Say in the chat in two or three plain Russian sentences where the work stands and what is done now, and go on without waiting. **While working (Owner, 30.12.2026):**
   - every 15 minutes at most, a very short message on what is happening right now, or the Owner cannot tell work from a hang; so never wait in one call for more
     than 10 minutes;
   - every 60 minutes, read the results of the finished series and tasks and correct the course where needed (a `send_later` check keeps this up);
   - the development of the agents neither stops nor slows: when a series runs, the next piece of work goes on beside it, and when one ends, the next starts.

## 2. Where the work stands

<!-- BEGIN STATE: written by scripts/state.py -->
Plan of 2026-12-30T06:04:19Z (UTC). Stage 1. Seven goals: one agent that holds them on the first island.

| Open step | State | What |
| --- | --- | --- |
| 1.4 Fourth learner: the best group, frozen, judged once | later | The rule froze none: the weakest bar had to hold on 13 of 16 islands, the best agent reached 9; goal 4 cannot reach 13 on this island |
| 1.7 The breeder: a program proposes mixtures and settings | later | Starts when the switches that help are known |
| 2.3 Causes that act days later on the second island | next | Stage 2 asks for it; the longest wait there is now about a day |

How to go on with each:

- **1.4** Rule: docs/IDEAS.md section 1, "How the fourth learner is chosen", applied exactly, to agents with the switch hindsight on (step 1.8); the choice needs a set of 16 islands not yet used (65 to 80 screened hindsight). Freeze = island/fourth.py plus name in run.py LEARNERS, one commit. Then island.yml with --learners fourth --seeds 4001-4005 --lives random.none,told.none,learner.none,forgetful.none,unguarded.none,aimless.none,rote.none,learner.body,learner.rule,learner.harm,unkept.harm; marks by python -m island.judge. Record in docs/RESULTS.md and control-center/goals.json.
- **1.7** After 1.4. A program proposes mixtures and settings, drops the weak after 4 islands, keeps a record; it must beat the best mixture chosen by hand on fresh islands.
- **2.3** docs/NEW_WORLD.md section 3. A new law beside the far island's, seen only through a diary kept over days; the told agent uses it, a forgetting one cannot. Measure floor and ceiling and write the new bar BEFORE any agent lives with it (the far bars of 30.12 were written after). Then check the judge with planted defects.

Goals held: first learner 1, 3, 6; second learner 1, 3, 5, 6; third learner 3, 6, 7; voyager, second island 2, 6.

Last series on the islands:

- 2026-12-30T08:09:11Z [island late-judged](https://github.com/ecooorg/Aether_Lab/actions/runs/52709056832): success
- 2026-12-30T07:57:57Z [island late-confirm](https://github.com/ecooorg/Aether_Lab/actions/runs/52707394661): success
- 2026-12-30T07:50:17Z [island late-cap24](https://github.com/ecooorg/Aether_Lab/actions/runs/52706318290): success
- 2026-12-30T07:49:53Z [island late-cap12](https://github.com/ecooorg/Aether_Lab/actions/runs/52706258762): success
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
