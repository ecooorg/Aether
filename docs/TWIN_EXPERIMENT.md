# Twin experiment — the only active program

Owner decision, 2026-12-25. The development program of Aether_Genesis, Aether_Reverse and Aether_Lab consists of
one thing: experiments on the isolated copies (twins) of the two agents with the mechanisms built on 2026-12-24.
Every earlier research program and automatic process is retired.

## What is researched

Motivation, initiative and pseudo-consciousness inside the agents: an idea generator that notices, asks and
proposes by itself. Self-improvement tests and develops it. The agents keep two different mechanisms: Reverse
forecasts its own results and asks about its mistakes; Genesis combines parts into ideas, tries them and selects.
The goal is twins that are better than their parent agents.

## The chain

1. Candidate: `twin-round.yml` (agent's own idea, code written by Gemini); by hand also
   `strategic-injection-intake.yml` or `twin-candidate.yml` (reviewed patch).
2. Exam: `siie-behavior-evaluate.yml` in Aether_Lab, the only place where candidate code runs.
3. Promotion into a twin: `twin-promote.yml`, only for a candidate judged better.
4. Post-check: Lab's `siie-behavior-evaluate.yml`, then `twin-post-check.yml`.
5. Undo: `twin-rollback.yml`. Weekly generations: `twin-pair-sync.yml`.

Live agent sources are never changed. Self-evolution of the live agents needs a later Owner decision.

## The loop

`control-center/scheduler/` (Worker `ecooorg-scheduler`) runs the chain by itself. For each agent: its idea
generator (`twin-round.yml`) proposes one change, the model writes the code, the Lab examines it, a candidate
judged better goes into the twin, is examined again and is kept or rolled back. The verdict returns to the
generator; a change that leaves every score exactly as before is reported as having had no effect, and the
model is told so for the next one. Attempts and comparisons are kept in `ecooorg/Aether-data`,
`lab/twin-history/`. One exam runs at a time. Every 6 hours, and on request, twins are compared with their parents.

The Owner starts and stops it in the Control Center (`docs/AETHER_CONTROL_CENTER.md`). Nothing starts until a
button is pressed; a run lasts 72 hours.

## Outside ideas

While the agents' own generators are weak, ideas may come from outside: Gemini (button), a chat assistant (the
request waits in the agent repository, see the rule in `AGENTS.md`), or text the Owner pastes from any model.
They wait in `twin_generations/outside.json`; an outside idea takes a whole cycle in place of the agent's own, never
two in a row, passes the same exam and is counted separately. These files and the brief are public like the
repository: they hold code, scores and ideas, never hidden tasks or private data.

## Injections

Owner decision 2026-12-25: while the agents are weak, an outside model may also write working code into a twin, not
only suggest it. An injection is a file `twin_generations/injections/<id>.json` (new files and exact edits) queued
under the same id (`inj-...`). Its cycle uses no model call: the file becomes the candidate and meets the same exam,
promotion, post-check and rollback. It is shown and counted as ready-made code, never as the agent's own result. A
kept injection is carried into later twin generations; the originals do not change. The author does not read the
exam tasks or exam code.

First injections (both by Claude, 2026-12-25):

| Twin | What it adds | Author's own check, not the exam |
| --- | --- | --- |
| Genesis `inj-fold-1` | loop synthesis: builds recurrences over the list and keeps the most agreed one | published tasks with one example held out: 79 of 105 solved, 75 before |
| Reverse `inj-experts-1` | mixture of experts for forecasts and expected fitness | replay of its own lab records, later half: fitness error 0.057 from 0.125, validation error 0.103 from 0.136 |

## State

- The loop, both generators and the injection route are built (2026-12-25) and covered by tests.
- A candidate written by an agent's own generator has not yet passed the exam.
- The generators are simple first versions; many candidates may be rejected.

## What is retired

Lab submissions of the agents, the Lab session and ledger rounds, ACE, the Arena and continuity monitor, the
Reverse pulse, sleep, measurement, digest, self-repair, old evolution rollback and owner chat console, the Genesis
Stage A matrix and Gemini research. Their last workflows and documents are in the private repository
`ecooorg/Aether-data` under `archive/retired-workflows/` and `archive/superseded-docs/`. Code stays in the
repositories and in Git history; bringing a process back needs a new Owner decision.

## Still in place

Code checks on push, version and size guards, the Stage B containment checks of Genesis, and the health check,
data archive and log archive, which are started by hand.
