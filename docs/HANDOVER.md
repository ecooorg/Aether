# Handover

Entry point of every new conversation. Written for the AI assistant that continues the work, not for people. Rules are in `AGENTS.md`. The section "Where the
work stands" is written by `scripts/state.py` (workflow `state.yml`) after every change of the plan, when a series ends and once an hour.

## 1. Start (about five minutes)

1. Add and clone side by side only what the work needs: `ecooorg/Aether` (full history, a test reads it), `ecooorg/Aether_Lab` and
   `ecooorg/Aether-data` (`--depth 1`). The frozen `Aether_Genesis`, `Aether_Reverse` and the closed `Aether_Train` only when a step needs them.
   Cloning takes time and disk, not tokens: tokens go on what is read and on what commands print, so do not print whole large files.
2. `pip install -q --break-system-packages pytest ruff`; then in Aether `python -m unittest discover -s scripts -p "test_*.py"`, in the Lab `ruff check .` and
   `python -m pytest -q --ignore=tests/test_tournament.py` (a minute).
3. Read, in this order: **[Goals](GOALS.md), section 0, the only statement of the goal**; section 2 here; private `Aether-data/handover/NOTE.md`
   (the Owner, how to work with him, lessons); the rest of [Goals](GOALS.md); [plan](DEVELOPMENT_PLAN.md), sections 1 and 6. Everything else
   ([Agent architecture](AGENT_ARCHITECTURE.md), [Ideas](IDEAS.md), [Leading agents](AGENT_LEADERS.md), `island/README.md` of the Lab) only when a
   step needs it; the table in [INDEX](INDEX.md) says where it is. The past and why it was decided so: private `handover/HISTORY.md`.
4. Say in the chat in two or three plain Russian sentences where the work stands and what is done now, and go on without waiting. **While working (Owner, 30.12.2026):**
   - every 15 minutes at most, a very short message on what is happening right now, or the Owner cannot tell work from a hang; so never wait in one call for more
     than 10 minutes;
   - every 60 minutes, read the results of the finished series and tasks and correct the course where needed (a `send_later` check keeps this up);
    set it at the start of every conversation (`send_later`, 60 minutes, and again after each), with this message: "Hourly check of Aether: read the
    finished series, check red runs in Aether, Aether_Lab and Aether-data, correct the course, keep new agents being launched without waiting for
    earlier ones, update docs/AGENT_RATING.md, report in one short plain Russian message, set the next check". Check with `list_triggers` that none of an
    earlier conversation is left; the ImmoGR tasks belong to another project;
   - once a day (Owner, 31.12.2026), look into what the largest repositories hold, folder by folder, and propose to him with buttons what is long outdated or left
     over from old lines and can be deleted. Delete nothing without his yes (he backs up all his repositories at least once a day);
   - the development of the agents neither stops nor slows: when a series runs, the next piece of work goes on beside it, and when one ends, the next starts.

## 2. Where the work stands

<!-- BEGIN STATE: written by scripts/state.py -->
Plan of 2026-12-31T12:23:51Z (UTC). Stage 1. Seven goals: one agent that holds them on the first island.

| Open step | State | What |
| --- | --- | --- |
| 1.12 A small network for intuition about laws | next | Probed on all marks: it lifts the forgetful copy too, so memory cannot be measured; not put up as a candidate as it is |
| 5.2 Evolution by generations: a better successor takes the base's place | **under way** | Generation 0 is Mizar; generations 1 and 2 had no successor; generation 3: the first half of the screen passed nobody; the second half runs on the same 55001-55040 |
| 5.3 The agent's own narrow proposer: a rule language and a small network | **under way** | Rounds 1 to 3 done (+0.32, +0.17 on 8 islands, unconfirmed; round 3 little); round 4 running on 58025-58032 |
| 5.5 The ladder: harder islands, exams and competitors made ahead, so development never stops | **under way** | Written into the plan 31.12; rung 2 (far island) exists; its island-by-island marks come first |
| 5.6 Program worlds: islands that are small programs with hidden rules | later | Written into the plan 31.12 by Owner decision; not built |
| 5.7 A faster agent with the same lives to the last bit | **under way** | Owner decision 31.12; about a third of a life goes into counting what is not yet tried |
| 5.4 Cut off from outside: the agent goes on developing with nothing from outside | later | Waits for an accepted successor of the own proposer and for the loop to run without the assistant |

How to go on with each:

- **1.12** IDEAS.md 9. Make the help rest on what the agent itself remembers, probe again on development islands (Kaggle, Aether-data lab/island/intuition-kaggle), then a generation candidate.
- **5.2** Read gen3-screen-b (candidates listed in Lab island/generations.json; base lives are in gen3-screen-a); then `python -m island.generation compare`, enter in generations.json, confirm any that passes.
- **5.3** Read run rules-r4 (Aether-data lab/island/rules-r4-*/), then `python -m island.rulesmith next --kept r1 r2 r3 r4 ...`; confirm the leaders of the rounds on unused islands (gen3-screen-b). Next of IDEAS.md 13: memory cells, more decisions (rest, gather), words built from good pieces, then a workflow that runs rounds without the assistant.
- **5.5** docs/DEVELOPMENT_PLAN.md section 7: marks of the far island counted per island, the replacement rule reading both rungs, the program that decides when to go up, the generator of rung 3, the adapter for outside competitors.
- **5.6** docs/DEVELOPMENT_PLAN.md section 7 point 8: a generator of closed-box programs, the exam on unseen inputs, the checks of step 5; later the rung 'same outputs, faster', judged by Reverse.
- **5.7** Make the slow parts of Aether_Lab island faster (third.py and ideas.py uncovered, ideas.py open_cells); accept only if lives are identical; measure the speed with Reverse benchmarks, interleaved.
- **5.4** docs/GOALS.md section 0; docs/DEVELOPMENT_PLAN.md section 6 step 11.

Judged once, under the older every-island rule: first learner 1, 3, 6; second learner 1, 3, 5, 6; third learner 3, 6, 7; voyager, second island 2, 6; keeper, causes days later 2.

Last series on the islands:

- 2026-12-31T13:23:23Z [island gen3-screen-b](https://github.com/ecooorg/Aether_Lab/actions/runs/52972421452): in_progress
- 2026-12-31T12:54:27Z [island rules-r4](https://github.com/ecooorg/Aether_Lab/actions/runs/52968293509): success
- 2026-12-31T12:16:40Z [island relearn-dev2-56001](https://github.com/ecooorg/Aether_Lab/actions/runs/52963006979): success
- 2026-12-31T12:06:50Z [island rules-r3](https://github.com/ecooorg/Aether_Lab/actions/runs/52961633792): success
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
- Dialogues, weights learned from them and `Aether-data` stay private; weights learned on generated worlds may be published (Owner, 31.12). Outside runtimes get only narrow tokens.
