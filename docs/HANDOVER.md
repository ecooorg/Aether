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
Plan of 2027-01-01T09:56:45Z (UTC). Stage 1. Seven goals: one agent that holds them on the first island.

**Focus now** (measured 2027-01-01; work goes to the first line, and every new candidate names the line it is for):

1. Initiative: 10 islands short (26 of 40); best changed copy so far: 8.
2. Understanding: 4 islands short (32 of 40); best changed copy so far: 6.
3. Self: 3 islands short (30 of 36); best changed copy so far: 0.
4. Memory: 3 islands short (19 of 24); best changed copy so far: 4.
5. Reliable growth: 3 islands short (33 of 40); best changed copy so far: 4.

| Open step | State | What |
| --- | --- | --- |
| 1.12 A small network for intuition about laws | next | Strongest on the first island (0.877 to 0.993), but it reads only that island's values, so it cannot live on the far one yet |
| 5.2 Evolution by generations: a better successor takes the base's place | **under way** | No successor in 9 generations. Generation 10 is ready: the theorist, and a copy the old rule overlooked (revise and sentry) |
| 5.8 The theorist: short theories of the island and the experiments they ask for | **under way** | In the Lab, tested. Better after a changed law in two trials; on the unchanged island not proved. Judged in generation 10 |
| 5.3 The agent's own narrow proposer: a rule language and a small network | next | Rounds 1 to 6 done; best on practice islands stays round 4 (2.80 of 3, unconfirmed), rounds 5 and 6 did not beat it |
| 5.5 The ladder: harder islands, exams and competitors made ahead, so development never stops | **under way** | Memory is counted on the far island and the replacement rule reads both; the other marks of the far island are next |
| 5.6 Program worlds: islands that are small programs with hidden rules | later | Written into the plan 31.12 by Owner decision; not built |
| 5.4 Cut off from outside: the agent goes on developing with nothing from outside | later | Waits for an accepted successor of the own proposer and for the loop to run without the assistant |

How to go on with each:

- **1.12** docs/IDEAS.md sections 9 and 15: a network that reads any values (equal or not, seen with what), trained on made-up worlds of both kinds; then as the proposer of guesses that theories check.
- **5.2** Lab: `python -m island.generation compare --base <agent/passport.json learner> store/gen10-screen-*/lives.json.gz`. If it replaces: confirm on 72001-72080, first and far. If not: read which mark or share forbids it, mend that (docs/IDEAS.md section 15), new islands.
- **5.8** Lab island/theory.py, island/theorist.py; docs/IDEAS.md section 15 has the numbers, what would refute it and the next steps.
- **5.3** docs/IDEAS.md section 15: after generation 10 give it the form of theories to vary (kinds, conditions, which experiments pay) in place of the four formulas; six rounds on those gave no confirmed gain.
- **5.5** docs/DEVELOPMENT_PLAN.md section 7: the other marks of rung 2 island by island, the program that decides when to go up, the generator of rung 3, the adapter for outside competitors.
- **5.6** docs/DEVELOPMENT_PLAN.md section 7 point 8: a generator of closed-box programs, the exam on unseen inputs, the checks of step 5; later the rung 'same outputs, faster', judged by Reverse.
- **5.4** docs/GOALS.md section 0; docs/DEVELOPMENT_PLAN.md section 6 step 11.

Judged once, under the older every-island rule: first learner 1, 3, 6; second learner 1, 3, 5, 6; third learner 3, 6, 7; voyager, second island 2, 6; keeper, causes days later 2.

Last series on the islands:

- 2027-01-01T10:31:44Z [island gen10-screen-b](https://github.com/ecooorg/Aether_Lab/actions/runs/53126029809): queued
- 2027-01-01T10:31:43Z [island gen10-screen-a](https://github.com/ecooorg/Aether_Lab/actions/runs/53126027773): queued
- 2027-01-01T10:31:32Z [island day-2027-01-01](https://github.com/ecooorg/Aether_Lab/actions/runs/53126007690): in_progress
- 2027-01-01T09:47:36Z [island day-2027-01-01](https://github.com/ecooorg/Aether_Lab/actions/runs/53121397791): success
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
