## Project rules — Aether Lab

- The ecosystem execution register is canonically maintained in `ecooorg/Aether/AETHER_EXECUTION_REGISTER.json`. Root `execution-register.json` is a generated read-only view. Submit status proposals only as `.execution-register/updates/<unique-id>.json` records conforming to Aether's `schemas/execution-register-update.schema.json`; never edit the generated view. Lab may provide independent acceptance reports for Genesis/Reverse but MUST NOT self-certify its own tasks; a completed proposal requires a successful workflow run on the exact source SHA on `main` and a digest-verified report from another repository.

- Shared self-improvement documents are canonically published from `ecooorg/Aether/docs`; this repository's `docs/` copies are mirrors. Submit shared normative changes to Aether and keep Lab tasks in root `NEXT.md`, the sole local execution queue. The sole cross-project strategic roadmap is the canonical Aether Roadmap; no Lab-local roadmap, ACE roadmap or secondary plan is permitted.
- Implementation truth is current code, configuration, workflows, tests and exact-SHA CI evidence. Architecture and benchmark documents define contracts, not current implementation status.

### Current program (Owner decision, 2026-12-26)

The only active program is the agent development strategy: [AGENT_DEVELOPMENT_STRATEGY.md](https://github.com/ecooorg/Aether/blob/main/docs/AGENT_DEVELOPMENT_STRATEGY.md). Read it before planning any work. Genesis and Reverse are the two halves of one agent, Aether; versions of a half compete (`champion/`, `challenger/`), not the agents. This repository is the world and the judge: sequences, hidden terms, comparisons of versions. The strategy overrides any older passage below, including the shared competitive objective, the four lanes and the half-hourly rounds, which are stopped. The twin experiment is the closed preparatory stage; its files stay until the first successful comparison. Earlier research programs and automatic processes are retired and archived in `ecooorg/Aether-data`. Do not restart any of them.

## Shared competitive objective

**What is being researched (Owner decision, 2026-12-24).** The subject is motivation, initiative and pseudo-consciousness arising inside the agents: an agent that notices, asks and proposes by itself, an idea generator. Self-improvement is the way to test and develop this: an idea counts when it survives independent evaluation and makes the agent better. The project does not create or train a self-improving language model, and the agents do not compete with external models. Agents propose; external models may implement what they propose. Only functional signs are claimed (choices of the agent's own, persistence, a measurable difference from chance), never subjective consciousness. Work done by an external model or an assistant is labelled as such and is not credited to the agent.

**Two idea generators on different principles (Owner decision, 2026-12-24).** Both agents generate ideas, by mechanisms built on different principles, and both are strengthened at the same time so that the competition stays fair; the added components need not be the same. How it is done today: Reverse forecasts its own results, is surprised when it is wrong and asks about itself (`docs/AETHER_ARCHITECTURE.md` in Aether_Reverse); Genesis combines parts into ideas, tries them and selects (`docs/IDEA_GENERATION.md` in Aether_Genesis).

Aether_Genesis and Aether_Reverse are independent, competing research platforms with the same strategic objective: develop increasingly capable mechanisms for AI-system self-improvement. They began from different architectural foundations and must retain independent designs, evolutionary algorithms, internal strategies and implementation choices. Neither platform is a production counterpart, predecessor, read-only reference or subordinate implementation of the other. Reverse's additional program/code-analysis capabilities are properties of its architectural foundation; they do not define a different strategic mission. Competition exists to preserve meaningful choice, challenge conservative convergence and discover both better implementations and genuinely new mechanisms. Aether_Lab evaluates both under comparable, neutral conditions; it does not prescribe or unify their internal mechanisms. Strong results may inform the wider Aether ecosystem only through evidence-backed, explicitly governed adoption. A result winning one comparison does not terminate the other platform's independent development.

### First steps

1. Read this `AGENTS.md` first; it is the sole agent instruction entry point.
2. Inspect current code, workflows, tests and exact `main` SHA before making or describing changes.
3. Work from root `NEXT.md`, the sole local execution queue; cross-project steps are in the central Aether Roadmap. `docs/PLAN.md` is absent and MUST NOT be recreated. `docs/ARENA.md` describes the twin exam.
4. CI (`.github/workflows/main.yml`) runs the Shared Core check. Do not edit text between Shared Core markers without explicit Owner approval.

### Role

Aether Lab is the neutral judge of the twin experiment. It runs candidate code in isolation, gives one verdict per candidate tree and checks a promoted twin again. It never writes to the agents' repositories and never promotes anything itself. The twins are `twin_genesis/` and `twin_revers/` in both agent repositories; `arena_target/` is retired.

### Non-negotiable rules

1. No copy of either agent's code lives here; a task, metric or default that favours one agent is a bug.
2. Candidate code runs only in `siie-behavior-evaluate.yml`: a disposable container without network, secrets or write access, after its isolation probe passes, with scoring outside the container (Owner decision 2026-12-24).
3. Refused, failed and malformed results are never passes.
4. Never weaken, skip or delete tests or checks. Never print or commit secrets.

### Project notes on Core C2 and C3

- C2: the private stores (`lab-ledger`, `ace-ledger`, `ace-history`, exam verdicts, `twin-history`, archives) live in `ecooorg/Aether-data`; workflows reach them through `ops/store.py` with `ECOOORG_DATA_TOKEN`. A file in a store is not a public raw URL: agents read the private store only from `AETHER_LAB_LEDGER_DIR`, and no public raw-URL fallback exists. The data and log archive workflows are kept and started by hand until the automatic loop of the experiment runs.
- C3: Lab CI runs on push; the slow ACE tests run when what they exercise changed (`.github/scripts/ci_scope.py`). The `ecooorg-scheduler` Cloudflare Worker starts Lab workflows only through the twin experiment loop, after the Owner presses a button in the Control Center.

### Working rules

- Work directly on `main`, one coherent forward-only commit per logical change (Core C7); never force-push or rewrite history.
- Checks: `python -m pytest -q` and `ruff check .`.
- Repository text is English; chat language is in Core C6. Documentation is for AI agents: concise and backed by code.

### Map

- `ops/siie/` — the exam and the post-check; `.github/workflows/siie-behavior-evaluate.yml`, `siie-four-lane-evaluate.yml`, `siie-post-check-watch.yml`.
- `world/` — the world of the united agent: language, pack builder and manifest, formats, checker, sessions, comparisons. The pack itself is private data in `ecooorg/Aether-data` at `lab/world-pack/`; only jobs without agent code may read it.
- `.github/workflows/world-session.yml` — one session: `prepare` and `verify` read the pack and load no agent code; `run` loads both halves without network, secrets or the job's environment; `archive` keeps the board. Started by hand until phase 4.
- `polygon/` and `cognitive/` — code of the retired research rounds and of ACE; kept with its tests, not run.
- `ops/store.py`, `ops/data-archive/` — private data stores and archives.
- `scripts/health_check.py` with `.github/health-check.json` — health check, started by hand.

## Recommended connectors — Aether_Lab

Connectors the AI assistant should have enabled for this project:

- **github**: commit directly to main (rule 0), dispatch and read workflow runs
- **Cloudflare**: `ecooorg-scheduler` Worker: cron, deployments, logs

## Strategic evolution injections

- When the Owner requests a high-quality strategic injection batch, follow [`docs/STRATEGIC_EVOLUTION_INJECTIONS.md`](docs/STRATEGIC_EVOLUTION_INJECTIONS.md). The default is 100 distinct, evidence-backed task specifications per manually requested package; there is no schedule. Preserve provenance and outcomes, keep Lab neutral, and never bypass either agent's gates.

## Goal and approach (Owner, 2026-12-25)

Genesis and Reverse are to develop, in competition, initiative and motivation and through them ideas of their own
that improve their code, up to meaningful autonomy under the Owner's control. While they are weak, outside models
build mechanisms into their twins and idea generators; help aims at that goal, the agents can change what was built
in, their own results are counted apart and help shrinks as those grow. The goal is to be reached frugally, by local
algorithms without huge language models. Before an injection, open sources are checked for the best current methods.
For now, telling a right solution from a lucky one is delegated to strong outside models; self-directed improvement
returns once working mechanisms exist inside the agents. The full text is in
`docs/TWIN_EXPERIMENT.md` of `ecooorg/Aether`, section "Goal and approach"; read it before planning further work.

## Outside ideas for the twins (Owner decision 2026-12-25)

After every new message from the Owner in a chat, an assistant that can read this repository makes one short check
of both request files before or alongside its answer:

- `https://raw.githubusercontent.com/ecooorg/Aether_Genesis/main/twin_generations/outside.json`
- `https://raw.githubusercontent.com/ecooorg/Aether_Reverse/main/twin_generations/outside.json`

A missing file or a `request.status` other than `open` means there is nothing to do; say nothing about it. When it
is `open`, read the brief next to it (file outside_brief.md), append up to 3 ideas to `ideas` (`id` new and
unique, `component` from the brief, `text` in plain words, `from` the assistant's name), set `request.status` to
`answered`, commit only that file to `main` with the message `outside: ideas from <assistant> [skip ci]`, and tell the
Owner in one line. Answer a request with ideas only: no code, no change to twins, exams or evidence. Without write access, give the
ideas to the Owner to paste into the Control Center.

Ready-made code (injection) is a separate path, used only when the Owner asks for it (first decision 2026-12-25).
It goes to `twin_generations/injections/<id>.json` of the agent repository and into the same queue, reaches only a
twin, and only through the same exam, promotion and post-check. Its author does not read the exam tasks or exam
code.
