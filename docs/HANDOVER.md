# Handover, 28.12.2026

For the assistant that continues the work in a new conversation. It says where to look and records what is written
nowhere else. Status and results live in the [development plan](DEVELOPMENT_PLAN.md) and `AETHER_PROGRESS.json`;
rules live in `AGENTS.md`.

## Where the work stands

**Development of the champion is paused by the Owner.** Do not start a step, a run or a schedule of it. Released is only
the preparation of a tournament of prototypes: the ceiling of the language (step 03.20, measured) and the common bench
([`tournament/`](https://github.com/ecooorg/Aether_Lab/blob/main/tournament/README.md) in Aether_Lab). Nine participants
are agreed; none is built, and building them needs the Owner's word.

- Read: plan section 1a and "The ideas of 28.12.2026" with the measurements under it; [ideas](ASYMMETRIC_IDEAS.md),
  including the daily watch notes.
- Experimental switches are all off: `champion/projects` in Reverse (`PROJECTS`), `champion/solver/wave.py` and
  `exact.py` in Genesis (`ON`). Champion behaviour is as before them.
- Own network (`mini/` in the private training repository): stopped after round 4 of 8; the stored state resumes it.
- Schedules: the daily watch for new methods is turned off, not deleted.

## Assessment after the last comparisons (an opinion of the assistant, not a decision)

The wave and the exact rules solved clearly more practice rows but little more on unseen rows, or paid for it with
false answers. Gains so far came from new ways of building programs. Before the next idea it is worth deciding what
counts as growth and on which rows it is measured.

## Constraints in force

- The probe rows are only read: never used to build training data or memory. Comparisons that tune anything use
  practice and probe sequences, not exam or final sets.
- The assistant writes challengers, so it does not open the final test. Every opening of it is logged.
- The old exam tasks and exam code are not read.
- A goal or threshold is not changed after its numbers were seen.
- Code of a challenger runs only in the Lab's isolation; jobs that load agent code have no secrets.
- Dialogues and weights learned from them stay in private repositories. Outside runtimes get only narrow tokens.

## Repeating the measurements

The one-off scripts, the starting memory and the logs are in private `ecooorg/Aether-data`,
`archive/handover-2026-12-28/` (see its README).

## Proposals and decisions of 28.12.2026

The Owner's review document and Architecture B specification are in private `ecooorg/Aether-data`,
`archive/proposals-2026-12-28/` (see its README for the comparison with the code). Owner decisions:

- The specification is an idea store, not a work plan.
- Growth of the agent means right answers on unseen rows, with false answers counted.
- Development of the champion stays paused; the search for a new concept goes through the tournament. The ideas and the
  line-up are in the same folder.
