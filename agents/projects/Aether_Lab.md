## Project rules — Aether Lab

- The state of all work, of every repository, has one source: [`AETHER_PROGRESS.json`](https://github.com/ecooorg/Aether/blob/main/AETHER_PROGRESS.json) in `ecooorg/Aether`; the register, the live state and the Control Center are made from it. Root `NEXT.md` only points there and keeps no list of tasks. No local roadmap, second plan or status ledger is permitted.

- Shared rules and the synchronization contract are published from `ecooorg/Aether`; the copies here are mirrors. Change them there.
- Implementation truth is current code, configuration, workflows, tests and exact-SHA CI evidence. Architecture and benchmark documents define contracts, not current implementation status.

### Current program (Owner decisions, 2026-12-29 and 2026-12-31)

**The main work is one agent that improves itself toward the seven goals** ([Goals](https://github.com/ecooorg/Aether/blob/main/docs/GOALS.md), section 0), checked on the [islands](https://github.com/ecooorg/Aether/blob/main/docs/NEW_WORLD.md) of Aether_Lab. The stages are in the [development plan](https://github.com/ecooorg/Aether/blob/main/docs/DEVELOPMENT_PLAN.md), their state only in [`AETHER_PROGRESS.json`](https://github.com/ecooorg/Aether/blob/main/AETHER_PROGRESS.json); how the agent is built in [Agent architecture](https://github.com/ecooorg/Aether/blob/main/docs/AGENT_ARCHITECTURE.md); every idea with its number in [Ideas](https://github.com/ecooorg/Aether/blob/main/docs/IDEAS.md). Read goals and plan before planning any work.

This repository holds the home of the agent (`agent/`), the islands, their judge and the workshop in which the agent grows (`island/`). The program of number sequences (champion in two halves, tournament, relays) was closed on 2026-12-29: its code is kept and checked, nothing in it is developed or restarted; its documents are in `ecooorg/Aether-data` under `archive/documentation-cleanup/2026-12-29/Aether/`. The stage with twin copies is closed and kept in `ecooorg/Aether-data` under `archive/twin-stage-2026-12-26/`. Do not restart any retired program or process.

## What the project is after

Stated in one place: [Goals](https://github.com/ecooorg/Aether/blob/main/docs/GOALS.md), section 0; no other document restates it. Rules that follow: no language model is trained or put
inside the agent; only functional signs are claimed (choices of its own, persistence, a measurable difference from chance), never subjective
experience; work done by an outside model or an assistant is labelled as such and is not credited to the agent. The originals of Genesis and
Reverse are frozen and do not compete.

### First steps

1. Read this `AGENTS.md` first; it is the sole agent instruction entry point.
2. Inspect current code, workflows, tests and exact `main` SHA before making or describing changes.
3. Take the next task from `AETHER_PROGRESS.json` of `ecooorg/Aether` and change its state only there. `docs/PLAN.md` is absent and MUST NOT be recreated.
4. CI (`.github/workflows/main.yml`) runs the Shared Core check. Do not edit text between Shared Core markers without explicit Owner approval.

### Role

Aether Lab is where the agent of the seven goals grows and is judged, on islands whose laws are drawn from a seed (`island/`). For the closed line of number sequences it was the world and the neutral judge. There it runs every claimed solution again and keeps the hidden terms. It never writes to the agents' repositories and never makes a challenger the champion itself.

### Non-negotiable rules

1. No copy of the code of Genesis or Reverse lives here; a task, metric or default that favours one agent is a bug.
2. Code of a champion or challenger runs only in the jobs `run` of `world-session.yml` and `live` of `world-compare.yml`: no secret, no network (`unshare --net`), an empty environment, shown first by a probe. Jobs that read hidden terms or secrets load no agent code.
3. Refused, failed and malformed results are never passes.
4. Never weaken, skip or delete tests or checks. Never print or commit secrets.

### Project notes on Core C2 and C3

- C2: the private stores (`lab-ledger`, exam verdicts, `twin-history`, archives) live in `ecooorg/Aether-data`; workflows reach them through `ops/store.py` with `ECOOORG_DATA_TOKEN`. A file in a store is not a public raw URL: agents read the private store only from `AETHER_LAB_LEDGER_DIR`, and no public raw-URL fallback exists. The data and log archive workflows are kept and started by hand.
- C3: Lab CI runs on push. The `ecooorg-scheduler` Cloudflare Worker starts `world-session.yml` only on a wish written by the Control Center; its page has no button for it since 2026-12-29.

### Working rules

- Work directly on `main`, one coherent forward-only commit per logical change (Core C7); never force-push or rewrite history.
- Checks: `python -m pytest -q` and `ruff check .`.
- Repository text is English; chat language is in Core C6. Documentation is for AI agents: concise and backed by code.

### Rules of the island

1. World and judge (`physics.py`, `world.py`, `bench.py`, `judge.py`) and learners (`agents.py`, `model.py`, `second.py`, `third.py`, `ideas.py`, `theory.py`, `theorist.py`, `reader.py`) are kept apart; a learner never imports the laws. A test checks it.
2. A learner is frozen in a commit before the judge's islands are used, and is judged once with unchanged bars. Which seeds are used up is written in the development plan, section 3.
3. A choice between ideas is made on at least twelve fresh development islands and confirmed on others; differences are reported with their spread.

### Map

- `agent/` — the home of the agent that evolution by generations replaces: passport, history, memory. The judge and the worlds are not in it.
- `island/` — the islands, the judge, the learners and the workshop of ideas; contract in `island/README.md`. `.github/workflows/island.yml` lets lives run on up to 12 machines, all series together; eight of GitHub's 20 are left for the checks of all repositories and for Aether_Train (`python -m island.trial`) and keeps them in `lab/island/` of `ecooorg/Aether-data`.

- `world/` — closed line: the world of the united agent: language, pack builder and manifest, formats, checker, sessions, comparisons. Its private data pack (`lab/world-pack/` of `ecooorg/Aether-data`) was removed on 31.12.2026 at the Owner's word, so the sessions, comparisons, rounds and relays that read it cannot run without restoring it from the history of that repository.
- `.github/workflows/world-session.yml` — one session: `prepare` and `verify` read the pack and load no agent code; `run` loads both halves without network, secrets or the job's environment; `archive` keeps the board.
- `tournament/` — closed line: bench, language 3 and prototypes of the tournament; rules in `tournament/README.md`. Every prototype has an entry in `tournament/register.json` (what it is for, where it stands).
- `.github/workflows/tournament.yml` — one round: `prepare` and `judge` read the private packs and run no participant; `live` has no secret, no network and no term that the exam hides.
- `polygon/` — only the shared contract of self-improvement outcomes and its validator. The retired research rounds, Arena, ACE and closed prototypes are in private `Aether-data` under `archive/retired-code/`.
- `ops/store.py`, `ops/data-archive/` — private data stores and archives.
- `scripts/health_check.py` — health check published from Aether; no Lab workflow starts it.

## Recommended connectors — Aether_Lab

Connectors the AI assistant should have enabled for this project:

- **github**: commit directly to main (rule 0), dispatch and read workflow runs
- **Cloudflare**: `ecooorg-scheduler` Worker: cron, deployments, logs

## Goal and approach

In [Goals](https://github.com/ecooorg/Aether/blob/main/docs/GOALS.md): section 0 is the goal, sections 3 and 4 how it is checked.
