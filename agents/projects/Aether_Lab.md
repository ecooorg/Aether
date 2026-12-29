## Project rules — Aether Lab

- The ecosystem execution register is canonically maintained in `ecooorg/Aether/AETHER_EXECUTION_REGISTER.json`. Root `execution-register.json` is a generated read-only view. Submit status proposals only as `.execution-register/updates/<unique-id>.json` records conforming to Aether's `schemas/execution-register-update.schema.json`; never edit the generated view. Lab may provide independent acceptance reports for Genesis/Reverse but MUST NOT self-certify its own tasks; a completed proposal requires a successful workflow run on the exact source SHA on `main` and a digest-verified report from another repository.

- Shared rules and the synchronization contract are published from `ecooorg/Aether`; the copies here are mirrors. Change them there and keep Lab tasks in root `NEXT.md`, the sole local execution queue. The sole cross-project strategic roadmap is the canonical Aether Roadmap; no Lab-local roadmap, ACE roadmap or secondary plan is permitted.
- Implementation truth is current code, configuration, workflows, tests and exact-SHA CI evidence. Architecture and benchmark documents define contracts, not current implementation status.

### Current program (Owner decisions, 2026-12-29)

**The main work is the seven goals** in [Goals](https://github.com/ecooorg/Aether/blob/main/docs/GOALS.md), checked on the [islands](https://github.com/ecooorg/Aether/blob/main/docs/NEW_WORLD.md) of Aether_Lab. What is under way, next and waiting is in the [development plan](https://github.com/ecooorg/Aether/blob/main/docs/DEVELOPMENT_PLAN.md); how the agent is built in [Agent architecture](https://github.com/ecooorg/Aether/blob/main/docs/AGENT_ARCHITECTURE.md); every idea with its number in [Ideas](https://github.com/ecooorg/Aether/blob/main/docs/IDEAS.md). Read goals and plan before planning any work.

This repository holds the islands, their judge and the workshop in which the agent grows (`island/`). The program of number sequences (its [strategy](https://github.com/ecooorg/Aether/blob/main/docs/AGENT_DEVELOPMENT_STRATEGY.md), the champion in two halves, the tournament and the relays) was closed on 2026-12-29: its code is kept and checked, nothing in it is developed or restarted. The stage with twin copies is closed and kept in `ecooorg/Aether-data` under `archive/twin-stage-2026-12-26/`. Do not restart any retired program or process.

## What is being researched (Owner decisions, 2026-12-24 and 2026-12-28)

The subject is motivation, initiative and pseudo-consciousness arising inside the agent: an agent that notices, asks and proposes by itself. Growth means the seven goals, each with its own mark. The project does not create or train a self-improving language model, and the agent does not compete with outside models. Only functional signs are claimed (choices of its own, persistence, a measurable difference from chance), never subjective consciousness. Work done by an outside model or an assistant is labelled as such and is not credited to the agent. The originals of Genesis and Reverse were two independent agents; they are frozen and no longer compete.

### First steps

1. Read this `AGENTS.md` first; it is the sole agent instruction entry point.
2. Inspect current code, workflows, tests and exact `main` SHA before making or describing changes.
3. Work from root `NEXT.md`, the sole local execution queue; cross-project steps are in the central Aether Roadmap. `docs/PLAN.md` is absent and MUST NOT be recreated.
4. CI (`.github/workflows/main.yml`) runs the Shared Core check. Do not edit text between Shared Core markers without explicit Owner approval.

### Role

Aether Lab is where the agent of the seven goals grows and is judged, on islands whose laws are drawn from a seed (`island/`). For the closed line of number sequences it was the world and the neutral judge. It gives the agent sequences, runs sessions and comparisons of versions in isolation, runs every claimed solution again and keeps the hidden terms. It never writes to the agents' repositories and never makes a challenger the champion itself.

### Non-negotiable rules

1. No copy of either agent's code lives here; a task, metric or default that favours one agent is a bug.
2. Code of a champion or challenger runs only in the jobs `run` of `world-session.yml` and `live` of `world-compare.yml`: no secret, no network (`unshare --net`), an empty environment, shown first by a probe. Jobs that read hidden terms or secrets load no agent code.
3. Refused, failed and malformed results are never passes.
4. Never weaken, skip or delete tests or checks. Never print or commit secrets.

### Project notes on Core C2 and C3

- C2: the private stores (`lab-ledger`, `ace-ledger`, `ace-history`, exam verdicts, `twin-history`, archives) live in `ecooorg/Aether-data`; workflows reach them through `ops/store.py` with `ECOOORG_DATA_TOKEN`. A file in a store is not a public raw URL: agents read the private store only from `AETHER_LAB_LEDGER_DIR`, and no public raw-URL fallback exists. The data and log archive workflows are kept and started by hand.
- C3: Lab CI runs on push. The `ecooorg-scheduler` Cloudflare Worker starts `world-session.yml` only after the Owner presses a button in the Control Center.

### Working rules

- Work directly on `main`, one coherent forward-only commit per logical change (Core C7); never force-push or rewrite history.
- Checks: `python -m pytest -q` and `ruff check .`.
- Repository text is English; chat language is in Core C6. Documentation is for AI agents: concise and backed by code.

### Rules of the island

1. World and judge (`physics.py`, `world.py`, `bench.py`, `judge.py`) and learners (`agents.py`, `model.py`, `second.py`, `third.py`, `ideas.py`) are kept apart; a learner never imports the laws. A test checks it.
2. A learner is frozen in a commit before the judge's islands are used, and is judged once with unchanged bars. Which seeds are used up is written in the development plan, section 4.
3. A choice between ideas is made on at least twelve fresh development islands and confirmed on others; differences are reported with their spread.

### Map

- `island/` — the islands, the judge, the learners and the workshop of ideas; contract in `island/README.md`. `.github/workflows/island.yml` lets lives run on up to 20 machines (`python -m island.trial`) and keeps them in `lab/island/` of `ecooorg/Aether-data`.

- `world/` — closed line: the world of the united agent: language, pack builder and manifest, formats, checker, sessions, comparisons. The pack itself is private data in `ecooorg/Aether-data` at `lab/world-pack/`; only jobs without agent code may read it.
- `.github/workflows/world-session.yml` — one session: `prepare` and `verify` read the pack and load no agent code; `run` loads both halves without network, secrets or the job's environment; `archive` keeps the board. Started by hand until phase 4.
- `tournament/` — closed line: bench, language 3 and prototypes of the tournament; rules in `tournament/README.md`. Every prototype has an entry in `tournament/register.json` (what it is for, where it stands); a new one gets its entry before it is written. `next-round.json` there, when present, is the prepared round that the Owner can start from the Control Center.
- `.github/workflows/tournament.yml` — one round: `prepare` and `judge` read the private packs and run no participant; `live` has no secret, no network and no term that the exam hides.
- `polygon/` — only the shared contract of self-improvement outcomes and its validator. The retired research rounds, Arena, ACE and closed prototypes are in private `Aether-data` under `archive/retired-code/`.
- `ops/store.py`, `ops/data-archive/` — private data stores and archives.
- `scripts/health_check.py` — health check published from Aether; no Lab workflow starts it.

## Recommended connectors — Aether_Lab

Connectors the AI assistant should have enabled for this project:

- **github**: commit directly to main (rule 0), dispatch and read workflow runs
- **Cloudflare**: `ecooorg-scheduler` Worker: cron, deployments, logs

## Goal and approach (Owner, 2026-12-25, updated 2026-12-26)

Aether is to develop initiative and motivation and through them ideas of its own, up to meaningful autonomy under the
Owner's control. While it is weak, outside models build mechanisms; such help is marked as
outside work, counted apart and shrinks as the agent's own results grow. The goal is to be reached frugally, by local
algorithms without huge language models inside. Before a new mechanism is built, open sources are checked for the best current
methods. The world, not a model, tells a right solution from a lucky one. Every mechanism stays only if it wins its own
comparison ([development plan](https://github.com/ecooorg/Aether/blob/main/docs/DEVELOPMENT_PLAN.md), section 4). When and how an outside model may be
asked is in [Operations](https://github.com/ecooorg/Aether/blob/main/docs/OPERATIONS.md), section 6.
