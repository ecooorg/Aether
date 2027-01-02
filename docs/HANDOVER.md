# Handover

Entry point of every new conversation. Written for the AI assistant that continues the work, not for people. Rules are in `AGENTS.md`. The section "Where the
work stands" is written by `scripts/state.py` (workflow `state.yml`) after every change of the plan, when a series ends and once an hour.

## 1. Start (about five minutes)

1. Add and clone side by side only what the work needs: `ecooorg/Aether` (full history, a test reads it), `ecooorg/Aether_Lab` and
   `ecooorg/Aether-data` (`--depth 1`). The frozen `Aether_Genesis` and `Aether_Reverse` only when a step needs them.
   **`Aether_Train` is read only** (Owner, 1.1.2027): another agent is built there independently; do not write, mend or clean anything in it.
   Cloning takes time and disk, not tokens: tokens go on what is read and on what commands print, so do not print whole large files.
2. `pip install -q --break-system-packages pytest ruff numpy` (the agent's reader needs numpy); then in Aether `python -m unittest discover -s scripts -p "test_*.py"`, in the Lab `ruff check .` and
   `python -m pytest -q --ignore=tests/test_tournament.py` (a minute).
3. Read, in this order: **[Goals](GOALS.md), section 0, the only statement of the goal**; section 2 here; private `Aether-data/handover/NOTE.md`
   (the Owner, how to work with him, lessons); the rest of [Goals](GOALS.md); [plan](DEVELOPMENT_PLAN.md), sections 1 and 6. Everything else
   ([Agent architecture](AGENT_ARCHITECTURE.md), [Ideas](IDEAS.md), [Leading agents](AGENT_LEADERS.md), `island/README.md` of the Lab) only when a
   step needs it; what is being built now is in [Ideas](IDEAS.md), sections 15 to 17, and at the end of section 6 of the plan; the table in
   [INDEX](INDEX.md) says where the rest is. The past and why it was decided so: private `handover/HISTORY.md`.
4. Look at **Focus now** (section 2 here; the same as the top of the Control Center) and take its first line (Owner, 31.12.2026; rule in `AGENTS.md`). Say
   in the chat in two or three plain Russian sentences where the work stands, which line is taken and what is done for it, and go on without waiting.
   **While working (Owner, 30.12.2026):**
   - every 15 minutes at most, a very short message on what is happening right now, or the Owner cannot tell work from a hang; so never wait in one call for more
     than 10 minutes;
   - every 60 minutes, read the results of the finished series and tasks and correct the course where needed (a `send_later` check keeps this up);
    set it at the start of every conversation (`send_later`, 60 minutes, and again after each), with this message: "Hourly check of Aether: read the
    finished series, check red runs in Aether (job `page` of Live state: the Control Center is wrong), Aether_Lab and Aether-data, correct the course, keep the work on the first line of Focus now, try every idea in quick tests on used islands and
    give new islands only to what shows no fault there (plan, section 6), only read Aether_Train, update docs/AGENT_RATING.md, report in one short plain Russian message, set the next check". Check with `list_triggers` that none of an
    earlier conversation is left; the Mosaic (ImmoGR) tasks belong to another project;
   - once a day (Owner, 31.12.2026), look into what the largest repositories hold, folder by folder, and propose to him with buttons what is long outdated or left
     over from old lines and can be deleted. Delete nothing without his yes (he backs up all his repositories at least once a day);
   - the development of the agents neither stops nor slows: when a series runs, the next piece of work goes on beside it, and when one ends, the next starts.

## 2. Where the work stands

<!-- BEGIN STATE: written by scripts/state.py -->
Plan of 2027-01-02T15:05:45Z (UTC). Stage 5. The agent changes its own ways: it rewrites its own code and the loop runs by itself.

**Focus now** (Alcor, measured 2027-01-02; work goes to the first line, and every new candidate names the line it is for):

1. Self: 2 islands short (20 of 24); best changed copy so far: none judged.
2. Initiative: 2 islands short (34 of 39); best changed copy so far: none judged.

| Open step | State | What |
| --- | --- | --- |
| 5.2 Evolution by generations: a better successor takes the base's place | next | Alcor is the base. The pathfinder solves kiln and bog but loses a little on the seasons: the program rewrites it (second line) |
| 5.3 The agent rewrites its own code, and the loop runs without the assistant | **under way** | Two rounds done, the third began by itself: 38 changes tried, none proven; the best of round 1 kept half its gain when asked again |
| 5.5 The ladder: harder islands, exams and competitors made ahead, so development never stops | next | Kiln and bog count in the replacement rule since 2.1.2027 (Owner). Next: the program that decides when to go up, and rung 3 |
| 5.6 Program worlds: islands that are small programs with hidden rules | later | Written into the plan 31.12 by Owner decision; not built |
| 5.9 Experience passes from one life to the next | next | Agreed with the Owner 1.1.2027. First form: the reader taught further on the agent's own lives; the reader is ready, not begun |
| 5.4 Cut off from outside: the agent goes on developing with nothing from outside | later | Waits for an accepted successor of the own proposer and for the loop to run without the assistant |

How to go on with each:

- **5.2** Lab island/evolution-path.json (python -m island.evolve report --state island/evolution-path.json): rounds run by themselves and put up their own candidate by the rule, which sees kiln and bog since 2.1.2027. By hand: nothing more; pairs was no cure (Ideas, section 18). Later: theories and reader thinking of acts met at a place.
- **5.3** Lab island/evolve.py, succession.py, evolve.yml; python -m island.evolve report. Look at each round: does a change hold its gain when asked again; which places help; failed lives. What limits Alcor after a changed law is missing experiments, not wrong thinking (Ideas, section 18). Stop rule: 20 rounds without one ready. Next: more places that change acts, then how theories change.
- **5.5** docs/DEVELOPMENT_PLAN.md section 7. Then the program that decides when to go up, rung 3, the adapter for outside competitors. The first island is used up as a measure: Alcor solves the whole exam on 71 of 80.
- **5.6** docs/DEVELOPMENT_PLAN.md section 7 point 8: a generator of closed-box programs, the exam on unseen inputs, the checks of step 5; later the rung 'same outputs, faster', judged by Reverse.
- **5.9** docs/DEVELOPMENT_PLAN.md, end of section 6, line 3: what is passed on, where it is kept (agent/memory/ of the Lab) and what would refute it. Training: island/reader_net.py --begin; Kaggle has 30 hours a week from 2.1.2027, tell the Owner what for and how many.
- **5.4** docs/GOALS.md section 0; docs/DEVELOPMENT_PLAN.md section 6 step 11.

Judged once, under the older every-island rule: first learner 1, 3, 6; second learner 1, 3, 5, 6; third learner 3, 6, 7; voyager, second island 2, 6; keeper, causes days later 2.

Last series on the islands:

- 2027-01-02T11:45:22Z [island quick-pairs-near](https://github.com/ecooorg/Aether_Lab/actions/runs/53292763122): failure
- 2027-01-02T11:45:21Z [island quick-pairs-far](https://github.com/ecooorg/Aether_Lab/actions/runs/53292760991): failure
- 2027-01-02T10:09:09Z [island day-2027-01-01](https://github.com/ecooorg/Aether_Lab/actions/runs/53282665296): success
- 2027-01-02T10:08:40Z [island day-2027-01-02-cd6bc87b](https://github.com/ecooorg/Aether_Lab/actions/runs/53282615146): success
<!-- END STATE -->

## 3. Leaving no trace undone

After each finished piece of work, in the same turn:

| What changed | Where, and only there |
| --- | --- |
| State of a step, a new step, how to go on with it | `AETHER_PROGRESS.json` (`state`, `text` up to 140 characters, `how`); then `python scripts/render_execution_register.py` and `node --test control-center/tests/*.test.mjs` (only one step may be `now`; otherwise the page is not published) |
| Numbers of an idea; a judged agent | [Ideas](IDEAS.md); [Results](RESULTS.md) |
| A new base agent | Lab `agent/passport.json` and `history.json`, then `python -m island.days refresh` in the same commit. The Control Center follows by itself and is never edited by hand ([Operations](OPERATIONS.md), section 7) |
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
