## Project rules — Aether Lab

- The ecosystem execution register is canonically maintained in `ecooorg/Aether/AETHER_EXECUTION_REGISTER.json`. Root `execution-register.json` is a generated read-only view. Submit status proposals only as `.execution-register/updates/<unique-id>.json` records conforming to Aether's `schemas/execution-register-update.schema.json`; never edit the generated view. Lab may provide independent acceptance reports for Genesis/Reverse but MUST NOT self-certify its own tasks; a completed proposal requires a successful workflow run on the exact source SHA on `main` and a digest-verified report from another repository.

- Shared self-improvement documents are canonically published from `ecooorg/Aether/docs`; this repository's `docs/` copies are mirrors. Submit shared normative changes to Aether and keep Lab tasks in root `NEXT.md`, the sole local execution queue. The sole cross-project strategic roadmap is the canonical Aether Roadmap; no Lab-local roadmap, ACE roadmap or secondary plan is permitted.
- Implementation truth is current code, configuration, workflows, tests and exact-SHA CI evidence. Architecture and benchmark documents define contracts, not current implementation status.

### Current program (Owner decision, 2026-12-26)

The only active program is the agent development strategy: [AGENT_DEVELOPMENT_STRATEGY.md](https://github.com/ecooorg/Aether/blob/main/docs/AGENT_DEVELOPMENT_STRATEGY.md). Read it before planning any work. Genesis and Reverse are the two halves of one agent, Aether; versions of a half compete (`champion/`, `challenger/`), not the agents. This repository is the world and the judge: sequences, hidden terms, comparisons of versions. The strategy overrides any older passage below. The preparatory stage with twin copies is closed: its copies, tools, workflows and old exam left the active repositories on 2026-12-26 and are kept in `ecooorg/Aether-data` under `archive/twin-stage-2026-12-26/`. Do not restart any retired program or process.

## Shared competitive objective

**What is being researched (Owner decision, 2026-12-24).** The subject is motivation, initiative and pseudo-consciousness arising inside the agents: an agent that notices, asks and proposes by itself, an idea generator. Self-improvement is the way to test and develop this: an idea counts when it survives independent evaluation and makes the agent better. The project does not create or train a self-improving language model, and the agents do not compete with external models. Agents propose; external models may implement what they propose. Only functional signs are claimed (choices of the agent's own, persistence, a measurable difference from chance), never subjective consciousness. Work done by an external model or an assistant is labelled as such and is not credited to the agent.

**Two idea generators on different principles (Owner decision, 2026-12-24).** Both agents generate ideas, by mechanisms built on different principles, and both are strengthened at the same time so that the competition stays fair; the added components need not be the same. How it is done today: Reverse forecasts its own results, is surprised when it is wrong and asks about itself (`docs/AETHER_ARCHITECTURE.md` in Aether_Reverse); Genesis combines parts into ideas, tries them and selects (`docs/IDEA_GENERATION.md` in Aether_Genesis).

Aether_Genesis and Aether_Reverse are independent, competing research platforms with the same strategic objective: develop increasingly capable mechanisms for AI-system self-improvement. They began from different architectural foundations and must retain independent designs, evolutionary algorithms, internal strategies and implementation choices. Neither platform is a production counterpart, predecessor, read-only reference or subordinate implementation of the other. Reverse's additional program/code-analysis capabilities are properties of its architectural foundation; they do not define a different strategic mission. Competition exists to preserve meaningful choice, challenge conservative convergence and discover both better implementations and genuinely new mechanisms. Aether_Lab evaluates both under comparable, neutral conditions; it does not prescribe or unify their internal mechanisms. Strong results may inform the wider Aether ecosystem only through evidence-backed, explicitly governed adoption. A result winning one comparison does not terminate the other platform's independent development.

### First steps

1. Read this `AGENTS.md` first; it is the sole agent instruction entry point.
2. Inspect current code, workflows, tests and exact `main` SHA before making or describing changes.
3. Work from root `NEXT.md`, the sole local execution queue; cross-project steps are in the central Aether Roadmap. `docs/PLAN.md` is absent and MUST NOT be recreated. `docs/ARENA.md` describes the retired exam of the twin copies.
4. CI (`.github/workflows/main.yml`) runs the Shared Core check. Do not edit text between Shared Core markers without explicit Owner approval.

### Role

Aether Lab is the world and the neutral judge of the agent Aether. It gives the agent sequences, runs sessions and comparisons of versions in isolation, runs every claimed solution again and keeps the hidden terms. It never writes to the agents' repositories and never makes a challenger the champion itself.

### Non-negotiable rules

1. No copy of either agent's code lives here; a task, metric or default that favours one agent is a bug.
2. Code of a champion or challenger runs only in the jobs `run` of `world-session.yml` and `live` of `world-compare.yml`: no secret, no network (`unshare --net`), an empty environment, shown first by a probe. Jobs that read hidden terms or secrets load no agent code.
3. Refused, failed and malformed results are never passes.
4. Never weaken, skip or delete tests or checks. Never print or commit secrets.

### Project notes on Core C2 and C3

- C2: the private stores (`lab-ledger`, `ace-ledger`, `ace-history`, exam verdicts, `twin-history`, archives) live in `ecooorg/Aether-data`; workflows reach them through `ops/store.py` with `ECOOORG_DATA_TOKEN`. A file in a store is not a public raw URL: agents read the private store only from `AETHER_LAB_LEDGER_DIR`, and no public raw-URL fallback exists. The data and log archive workflows are kept and started by hand.
- C3: Lab CI runs on push; the slow ACE tests run when what they exercise changed (`.github/scripts/ci_scope.py`). The `ecooorg-scheduler` Cloudflare Worker starts `world-session.yml` only after the Owner presses a button in the Control Center.

### Working rules

- Work directly on `main`, one coherent forward-only commit per logical change (Core C7); never force-push or rewrite history.
- Checks: `python -m pytest -q` and `ruff check .`.
- Repository text is English; chat language is in Core C6. Documentation is for AI agents: concise and backed by code.

### Map

- `world/` — the world of the united agent: language, pack builder and manifest, formats, checker, sessions, comparisons. The pack itself is private data in `ecooorg/Aether-data` at `lab/world-pack/`; only jobs without agent code may read it.
- `.github/workflows/world-session.yml` — one session: `prepare` and `verify` read the pack and load no agent code; `run` loads both halves without network, secrets or the job's environment; `archive` keeps the board. Started by hand until phase 4.
- `polygon/` and `cognitive/` — code of the retired research rounds and of ACE; kept with its tests, not run.
- `ops/store.py`, `ops/data-archive/` — private data stores and archives.
- `scripts/health_check.py` with `.github/health-check.json` — health check, started by hand.

## Recommended connectors — Aether_Lab

Connectors the AI assistant should have enabled for this project:

- **github**: commit directly to main (rule 0), dispatch and read workflow runs
- **Cloudflare**: `ecooorg-scheduler` Worker: cron, deployments, logs

## Goal and approach (Owner, 2026-12-25, updated 2026-12-26)

The two halves of Aether are to develop, together, initiative and motivation and through them ideas of their own, up to
meaningful autonomy under the Owner's control. While they are weak, outside models build mechanisms; such help is marked as
outside work, counted apart and shrinks as the agent's own results grow. The goal is to be reached frugally, by local
algorithms without huge language models inside. Before a new mechanism is built, open sources are checked for the best current
methods. The world, not a model, tells a right solution from a lucky one. Every mechanism stays only if it wins its own
comparison ([strategy](https://github.com/ecooorg/Aether/blob/main/docs/AGENT_DEVELOPMENT_STRATEGY.md),
[rules of comparison](https://github.com/ecooorg/Aether/blob/main/docs/EVALUATION_PROTOCOL.md)). When and how an outside model may be
asked is in [Operations](https://github.com/ecooorg/Aether/blob/main/docs/OPERATIONS.md), section 6.
