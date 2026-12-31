# Handover

Entry point of every new conversation. Written for the AI assistant that continues the work, not for people. Rules are in `AGENTS.md`. The section "Where the
work stands" is written by `scripts/state.py` (workflow `state.yml`) after every change of the plan, when a series ends and once an hour.

## 1. Start (about five minutes)

1. Add the repositories `ecooorg/Aether`, `ecooorg/Aether_Lab`, `ecooorg/Aether-data`, `ecooorg/Aether_Reverse`, `ecooorg/Aether_Genesis`, `ecooorg/Aether_Train` to the session with push access and clone them side by side, Aether with its full history (a test reads it). 
2. `pip install -q --break-system-packages pytest ruff`; then in Aether `python -m unittest discover -s scripts -p "test_*.py"`, in the Lab `ruff check .` and
   `python -m pytest -q --ignore=tests/test_tournament.py` (a minute).
3. Read, in this order: section 2 here; private `Aether-data/handover/NOTE.md` (the Owner, how to work with him, lessons); [Goals](GOALS.md);
   [plan](DEVELOPMENT_PLAN.md); [Agent architecture](AGENT_ARCHITECTURE.md); [Ideas](IDEAS.md), section 1; [Leading agents](AGENT_LEADERS.md); `island/README.md` of the Lab. Everything else only when a
   step needs it; the table in [INDEX](INDEX.md) says where it is. The past and why it was decided so: private `handover/HISTORY.md`.
4. Say in the chat in two or three plain Russian sentences where the work stands and what is done now, and go on without waiting. **While working (Owner, 30.12.2026):**
   - every 15 minutes at most, a very short message on what is happening right now, or the Owner cannot tell work from a hang; so never wait in one call for more
     than 10 minutes;
   - every 60 minutes, read the results of the finished series and tasks and correct the course where needed (a `send_later` check keeps this up);
    set it at the start of every conversation (`send_later`, 60 minutes, and again after each), with this message: "Hourly check of Aether: read the
    finished series, check red runs in Aether, Aether_Lab and Aether-data, correct the course, keep new agents being launched without waiting for
    earlier ones, update docs/AGENT_RATING.md, report in one short plain Russian message, set the next check". Check with `list_triggers` that none of an
    earlier conversation is left; the ImmoGR tasks belong to another project;
   - the development of the agents neither stops nor slows: when a series runs, the next piece of work goes on beside it, and when one ends, the next starts.

## 2. Where the work stands

<!-- BEGIN STATE: written by scripts/state.py -->
Plan of 2026-12-31T05:06:52Z (UTC). Stage 1. Seven goals: one agent that holds them on the first island.

| Open step | State | What |
| --- | --- | --- |
| 1.4 Fourth learner: the best group, frozen, judged once | later | 481-496: weakest bar failed on 4 and 5 of 16 (3 allowed); none frozen. Working on relearning |
| 1.7 The breeder: a program proposes mixtures and settings | **under way** | Six leaders level on 48 fresh islands (exam 0.91-0.93), 2 of 8 marks each; mixing switches has stopped giving |
| 1.12 A small network for intuition about laws | **under way** | The network forecasts new acts far better than the agent's regression; next it is built into the agent |

How to go on with each:

- **1.4** Rule: docs/IDEAS.md section 1, "How the fourth learner is chosen", applied exactly, to agents with the switch hindsight on (step 1.8); the choice needs a set of 16 islands not yet used (65 to 80 screened hindsight). Freeze = island/fourth.py plus name in run.py LEARNERS, one commit. Then island.yml with --learners fourth --seeds 4001-4005 --lives random.none,told.none,learner.none,forgetful.none,unguarded.none,aimless.none,rote.none,learner.body,learner.rule,learner.harm,unkept.harm; marks by python -m island.judge. Record in docs/RESULTS.md and control-center/goals.json.
- **1.7** Read confirm-new-a/b (25001-25032), record in IDEAS.md, AGENT_LEADERS.md, AGENT_RATING.md. New gains need new mechanisms: step 1.12.
- **1.12** Forecasting passed on 4301-4332: surprise 0.38 of regression, right 0.955 vs 0.866. Next: switch intuit in the agent (IDEAS.md 9).

Goals held: first learner 1, 3, 6; second learner 1, 3, 5, 6; third learner 3, 6, 7; voyager, second island 2, 6; keeper, causes days later 2.

Last series on the islands:

- 2026-12-31T08:07:42Z [island gen1-screen-b](https://github.com/ecooorg/Aether_Lab/actions/runs/52928679272): in_progress
- 2026-12-31T08:07:38Z [island gen1-screen-a](https://github.com/ecooorg/Aether_Lab/actions/runs/52928671595): in_progress
- 2026-12-31T07:46:37Z [island voyager-again](https://github.com/ecooorg/Aether_Lab/actions/runs/52925016069): failure
- 2026-12-31T07:39:03Z [island old-and-new](https://github.com/ecooorg/Aether_Lab/actions/runs/52925013687): success
<!-- END STATE -->

## 3. Leaving no trace undone

After each finished piece of work, in the same turn:

| What changed | Where, and only there |
| --- | --- |
| State of a step, a new step, how to go on with it | `AETHER_PROGRESS.json` (`state`, `text` up to 140 characters, `how`); then `python scripts/render_execution_register.py` |
| Numbers of an idea; a judged agent | [Ideas](IDEAS.md); [Results](RESULTS.md) and `control-center/goals.json` |
| A decision of the Owner or a turn of the work, with its reason | private `handover/HISTORY.md`, one line |
| A lesson for working, a new wish of the Owner about how to work | private `handover/NOTE.md` |
| The Owner's messages, verbatim, and short reports | private `chat/assistant/<date>.md` (Aether-data) |

Kept so, the conversation can be left at any moment: nothing has to be written specially for the next one. An unfinished thought goes into `how` of its step.

A long conversation is summarized by the app, and details leave the working memory. When one matters, re-read the earlier turns with `read_conversation` on `current` before relying on the summary (on 31.12 messages and commands came back, command outputs did not).

## 4. Constraints in force

- A learner is frozen in a commit before the islands of the judge are used, judged once, and the bars stay. Used seeds are in the plan, section 3.
- The champion of the closed line is not changed. Its probe rows are only read; its tuning and final sets are not read.
- The assistant writes worlds, judges and learners, so its work is marked as outside work and a final test is never opened by it.
- Learners and prototypes run only in the Lab's jobs without secrets.
- Dialogues, weights learned from them and `Aether-data` stay private. Outside runtimes get only narrow tokens.
