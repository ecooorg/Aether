# Handover

Entry point of every new conversation. Written for the AI assistant that continues the work, not for people. Rules are in `AGENTS.md`. The section "Where the
work stands" is written by `scripts/state.py` (workflow `state.yml`) after every change of the plan, when a series ends and once an hour.

## 1. Start (about five minutes)

1. Add and clone side by side only what the work needs: `ecooorg/Aether` (full history, a test reads it), `ecooorg/Aether_Lab` and
   `ecooorg/Aether-data` (`--depth 1`). The frozen `Aether_Genesis` and `Aether_Reverse` only when a step needs them.
   **`Aether_Train` is read only** (Owner, 1.1.2027): another agent is built there independently; do not write, mend or clean anything in it.
   Cloning takes time and disk, not tokens: tokens go on what is read and on what commands print, so do not print whole large files.
2. `pip install -q --break-system-packages pytest ruff`; then in Aether `python -m unittest discover -s scripts -p "test_*.py"`, in the Lab `ruff check .` and
   `python -m pytest -q --ignore=tests/test_tournament.py` (a minute).
3. Read, in this order: **[Goals](GOALS.md), section 0, the only statement of the goal**; section 2 here; private `Aether-data/handover/NOTE.md`
   (the Owner, how to work with him, lessons); the rest of [Goals](GOALS.md); [plan](DEVELOPMENT_PLAN.md), sections 1 and 6. Everything else
   ([Agent architecture](AGENT_ARCHITECTURE.md), [Ideas](IDEAS.md), [Leading agents](AGENT_LEADERS.md), `island/README.md` of the Lab) only when a
   step needs it; the table in [INDEX](INDEX.md) says where it is. The past and why it was decided so: private `handover/HISTORY.md`.
4. Look at **Focus now** (section 2 here; the same as the top of the Control Center) and take its first line (Owner, 31.12.2026; rule in `AGENTS.md`). Say
   in the chat in two or three plain Russian sentences where the work stands, which line is taken and what is done for it, and go on without waiting.
   **While working (Owner, 30.12.2026):**
   - every 15 minutes at most, a very short message on what is happening right now, or the Owner cannot tell work from a hang; so never wait in one call for more
     than 10 minutes;
   - every 60 minutes, read the results of the finished series and tasks and correct the course where needed (a `send_later` check keeps this up);
    set it at the start of every conversation (`send_later`, 60 minutes, and again after each), with this message: "Hourly check of Aether: read the
    finished series, check red runs in Aether, Aether_Lab and Aether-data, correct the course, keep the work on the first line of Focus now, keep new agents being launched without waiting for
    earlier ones, update docs/AGENT_RATING.md, report in one short plain Russian message, set the next check". Check with `list_triggers` that none of an
    earlier conversation is left; the ImmoGR tasks belong to another project;
   - once a day (Owner, 31.12.2026), look into what the largest repositories hold, folder by folder, and propose to him with buttons what is long outdated or left
     over from old lines and can be deleted. Delete nothing without his yes (he backs up all his repositories at least once a day);
   - the development of the agents neither stops nor slows: when a series runs, the next piece of work goes on beside it, and when one ends, the next starts.

## 2. Where the work stands

<!-- BEGIN STATE: written by scripts/state.py -->
Plan of 2027-01-01T23:17:36Z (UTC). Stage 1. Seven goals: one agent that holds them on the first island.

**Focus now** (measured 2027-01-01; work goes to the first line, and every new candidate names the line it is for):

1. Initiative: 10 islands short (26 of 40); best changed copy so far: 8.
2. Understanding: 4 islands short (32 of 40); best changed copy so far: 8.
3. Self: 3 islands short (30 of 36); best changed copy so far: 0.
4. Reliable growth: 3 islands short (33 of 40); best changed copy so far: 4.

| Open step | State | What |
| --- | --- | --- |
| 1.12 A small network for intuition about laws | **under way** | The reader, a network tied to no island, passed its exam on both islands (0.66 and 0.796 of the old surprise, bar 0.8) |
| 5.2 Evolution by generations: a better successor takes the base's place | **under way** | Generation 10: no successor. For generation 11 the theorist with the reader goes through quick tests on used islands |
| 5.8 The theorist: short theories of the island and the experiments they ask for | **under way** | The theorist solves more (0.956 against 0.923) and foretells itself worse from day 1; a check by the regression closes part of it |
| 5.3 The agent rewrites its own code: one piece at a time, tried on recorded lives | **under way** | First piece (how far to believe a step): it found the assistant's rule by itself; better than its present code on unseen islands |
| 5.5 The ladder: harder islands, exams and competitors made ahead, so development never stops | **under way** | Memory is counted on the far island and the replacement rule reads both; the other marks of the far island are next |
| 5.6 Program worlds: islands that are small programs with hidden rules | later | Written into the plan 31.12 by Owner decision; not built |
| 5.9 Experience passes from one life to the next | next | Agreed with the Owner 1.1.2027. First form: the reader taught further on the agent's own lives; begins after its exam |
| 5.4 Cut off from outside: the agent goes on developing with nothing from outside | later | Waits for an accepted successor of the own proposer and for the loop to run without the assistant |

How to go on with each:

- **1.12** docs/IDEAS.md, section 16. Now in the theorist (switches reader, blend): quick tests quick-reader-days and quick-reader-far, then a week, then 72001-72080.
- **5.2** Gates in docs/IDEAS.md, end of section 15: the reader's own exam, its forgetful copy on far islands at most 0.5, 3 days and a week on used islands, then 72001-72080. Initiative and memory are read from the far island.
- **5.8** Lab island/theory.py, island/theorist.py; docs/IDEAS.md section 15 has the numbers, what would refute it and the next steps.
- **5.3** docs/DEVELOPMENT_PLAN.md, end of section 6, line 2; docs/IDEAS.md section 15. python -m island.workshop in the Lab, records in Aether-data lab/workshop. Next places: what an act is worth as an experiment, how theories change and vote. Earlier: six rounds of rulesmith, nothing confirmed.
- **5.5** docs/DEVELOPMENT_PLAN.md section 7: the other marks of rung 2 island by island, the program that decides when to go up, the generator of rung 3, the adapter for outside competitors.
- **5.6** docs/DEVELOPMENT_PLAN.md section 7 point 8: a generator of closed-box programs, the exam on unseen inputs, the checks of step 5; later the rung 'same outputs, faster', judged by Reverse.
- **5.9** docs/DEVELOPMENT_PLAN.md, end of section 6, line 3: what is passed on, where it is kept (agent/memory/ of the Lab) and what would refute it.
- **5.4** docs/GOALS.md section 0; docs/DEVELOPMENT_PLAN.md section 6 step 11.

Judged once, under the older every-island rule: first learner 1, 3, 6; second learner 1, 3, 5, 6; third learner 3, 6, 7; voyager, second island 2, 6; keeper, causes days later 2.

Last series on the islands:

- 2027-01-01T23:17:00Z [island quick-reader-far](https://github.com/ecooorg/Aether_Lab/actions/runs/53215042312): in_progress
- 2027-01-01T23:16:54Z [island quick-reader-days](https://github.com/ecooorg/Aether_Lab/actions/runs/53215030929): in_progress
- 2027-01-01T19:02:44Z [island quick-far-initiative](https://github.com/ecooorg/Aether_Lab/actions/runs/53184808208): success
- 2027-01-01T16:45:41Z [island quick-check-week](https://github.com/ecooorg/Aether_Lab/actions/runs/53168103939): success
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
