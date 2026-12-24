## Project rules — Aether Lab

- The ecosystem execution register is canonically maintained in `ecooorg/Aether/AETHER_EXECUTION_REGISTER.json`. Root `execution-register.json` is a generated read-only view. Submit status proposals only as `.execution-register/updates/<unique-id>.json` records conforming to Aether's `schemas/execution-register-update.schema.json`; never edit the generated view. Lab may provide independent acceptance reports for Genesis/Reverse but MUST NOT self-certify its own tasks; a completed proposal requires a successful workflow run on the exact source SHA on `main` and a digest-verified report from another repository.

- Shared self-improvement documents are canonically published from `ecooorg/Aether/docs`; this repository's `docs/` copies are mirrors. Submit shared normative changes to Aether and keep Lab evaluation tasks in root `NEXT.md`, the sole local execution queue. The sole cross-project strategic roadmap is the canonical Aether Roadmap; no Lab-local roadmap, ACE roadmap or secondary plan is permitted.
- Implementation truth is current code, configuration, workflows, tests and exact-SHA CI evidence. Architecture and benchmark documents define contracts, not current implementation status.

## Shared competitive objective

**What is being researched (Owner decision, 2026-12-24).** The subject is motivation, initiative and pseudo-consciousness arising inside the agents: an agent that notices, asks and proposes by itself, an idea generator. Self-improvement is the way to test and develop this: an idea counts when it survives independent evaluation and makes the agent better. The project does not create or train a self-improving language model, and the agents do not compete with external models. Agents propose; external models may implement what they propose. Only functional signs are claimed (choices of the agent's own, persistence, a measurable difference from chance), never subjective consciousness. Work done by an external model or an assistant is labelled as such and is not credited to the agent.

**Two idea generators on different principles (Owner decision, 2026-12-24).** Both agents generate ideas, by mechanisms built on different principles, and both are strengthened at the same time so that the competition stays fair; the added components need not be the same. How it is done today: Reverse forecasts its own results, is surprised when it is wrong and asks about itself (`docs/AETHER_ARCHITECTURE.md` in Aether_Reverse); Genesis combines parts into ideas, tries them and selects (`docs/IDEA_GENERATION.md` in Aether_Genesis).

Aether_Genesis and Aether_Reverse are independent, competing research platforms with the same strategic objective: develop increasingly capable mechanisms for AI-system self-improvement. They began from different architectural foundations and must retain independent designs, evolutionary algorithms, internal strategies and implementation choices. Neither platform is a production counterpart, predecessor, read-only reference or subordinate implementation of the other. Reverse's additional program/code-analysis capabilities are properties of its architectural foundation; they do not define a different strategic mission. Competition exists to preserve meaningful choice, challenge conservative convergence and discover both better implementations and genuinely new mechanisms. Aether_Lab evaluates both under comparable, neutral conditions; it does not prescribe or unify their internal mechanisms. Strong results may inform the wider Aether ecosystem only through evidence-backed, explicitly governed adoption. A result winning one comparison does not terminate the other platform's independent development.

### First steps

1. Read this `AGENTS.md` first; it is the sole agent instruction entry point.
2. Inspect current code, configuration, workflow definitions, schemas, tests and exact `main` SHA before making or describing changes.
3. Use `docs/RESEARCH_PROTOCOL.md`, `docs/ARENA.md` and `docs/CONTINUITY.md` only for unique evaluator contracts; verify each claim against the implementation. `docs/INDEX.md` is navigation only.
4. `docs/PLAN.md` is not present and MUST NOT be recreated or treated as an active plan. No historical plan or report may define current execution order.
5. Product versions follow the Lab release policy; no changelog is maintained.
6. CI (`.github/workflows/main.yml`) runs the Shared Core integrity check. Do not edit text between Shared Core markers without explicit Owner approval.

### Project notes on Core C2 and C3

- C2 in Aether Lab (current data layout): this public repository is the neutral evaluator. Its retained public data is limited to the Genesis Stage B shadow population under `data/evolution/genesis/` and `data/MANIFEST.json`. The operational stores `lab-ledger`, `ace-ledger` and `ace-history` live in private `ecooorg/Aether-data/lab/<name>/`; Lab workflows get and put them through `ops/store.py` using `ECOOORG_DATA_TOKEN`. Paths such as `data/lab-ledger/` in Lab workflow code are local working copies, not permanent public data. Artifacts, branch copies, slices, workflow logs and chat exports are also stored in private Aether-data by the archive workflows. Aether-data runs no application code or GitHub Actions workflows. The public Lab repository has a 100 MB budget; the private archive writer has its separate 500 MiB size guard, while `ops/store.py` fails closed at a 500 MiB projected source-payload ceiling. These are separate limits; do not conflate or raise them automatically. Cross-evolution target contract: `arena_target/` is retired and MUST NOT be used as a current target or evidence source. The canonical experimental snapshots are `twin_genesis/` and `twin_revers/` in both agent repositories. SIIE has four independent executor-to-twin lanes; Lab evaluates each uploaded candidate artifact independently. Archived legacy `arena_target/APPLIED.json` receipts and `arena-patch@1` results are historical only and are not SIIE evidence. See `docs/ARENA.md` and `docs/CONTINUITY.md`.
- C3 in Aether Lab: the `ecooorg` account has 2,000 included Actions minutes per month for private repositories (public repositories on standard runners are free, but the rules apply to every repository so workflows stay portable). Chains and scheduled workflows exit early when there is nothing to do. Slot timing comes from the Cloudflare worker `ecooorg-scheduler` (`workflow_dispatch` with `trigger=external`). Lab CI has two tiers (Owner decision 2026-12-24): the fast checks run on every push; the slow ACE tests run when anything they exercise changed since the last successful run (`.github/scripts/ci_scope.py`, any doubt means run), daily and on manual dispatch. A new dependency of those tests must be added to that script.

### Mission

Last reviewed against the root `VERSION` file.

Aether Lab is the neutral proving ground for two independent, competing research platforms, `ecooorg/Aether_Genesis` and `ecooorg/Aether_Reverse`. Both pursue the same strategic objective: develop better mechanisms for AI-system self-improvement from different architectural foundations. Reverse's additional program/code-analysis capabilities are an attribute of its foundation, not a different mission. The lab owns common tasks, evaluator policy, candidate isolation and the evidence ledger. Both platforms are tested under comparable tasks, budgets, tools and criteria so comparative evidence can reveal not only a stronger current mechanism but also new research directions. Do not merge, prescribe or standardize the competitors' internal mechanisms. Lab remains neutral and has no authority to select, promote or terminate either platform. The Owner assesses comparative evidence through AI chat. Long-term ecosystem aspirations are not evidence of current capability; Lab supplies evidence, not claims.

Successor of `ecooorg/Evolution_Lab` and `ecooorg/Cognitive_Lab`, frozen and archived on GitHub on 2026-12-15. Their archives were removed from `data/archive/` on 2026-12-19 (size budget; `data/archive/README.md`).

### Non-negotiable rules

1. **Neutral.** No copy of either project's code lives here. Projects connect through `lab-submission@1` (`polygon/submission.py`) and receive `lab-evidence@1` records. A task, metric or default that favours one project is a bug.
2. **Strictest trust rule wins.** The lab executes a candidate only if its generator kind is allowed for the submitting project in `config/projects.json`. Aether_Genesis forbids executing model-generated code until its automated Stage B gate records GO; the lab refuses such candidates. Never widen that entry without a Genesis GO record for the exact commit.
3. **No promotion authority.** The lab never writes to Aether_Reverse or Aether_Genesis, never opens PRs there by itself and never deploys. Promotion is decided by each project's own gates and by the owner.
4. **Roles.** Participants (`role` in `config/projects.json`) are the only ones ranked; lab research generators (proposer, ACE) are reported apart; every `reference` candidate is a control: never novel, never opens a ladder level, never ranked (`docs/RESEARCH_PROTOCOL.md`).
5. **Evidence before claims.** Success counts only `novel` accepted records: for speed tasks the first acceptance of a candidate structure (`polygon/normalize.py`: names and layout do not count), for solve tasks the first acceptance by a project; replays and renamed variants earn nothing (owner decision 2026-12-14). Refused, failed and malformed results are never passes.
6. **Isolation is a development boundary,** not a hostile-code sandbox (`polygon/isolation.py`). Correctness is recomputed in the parent with the task's independent reference; timing is taken by the parent from outside, and the baseline runs in a separate process that never sees candidate text (`polygon/external_timing.py`).
   Exception (Owner decision 2026-12-24): `ops/siie/behavior.py` executes SIIE twin candidates, including model-generated ones for either twin, only inside a disposable container without network, secrets or write access, after its isolation probe passes, with all scoring outside the container. It does not widen `config/projects.json` and applies to no other submission.
7. Never weaken, skip or delete tests or checks. Never print or commit secrets. Experiment data follows the size budget in the Core C2 exception (slices, 100 MB).

### Working rules

- Work directly on `main`, one coherent forward-only commit per logical change (Core C7); check the current `main` SHA before writing; never force-push or rewrite history (the weekly `squash-history.yml` for `data/` is the only exception, Core C2).
- Every delivered Lab increment bumps `polygon/__version__` by one patch step (0.1.0 → 0.1.1 …; minor for a completed plan phase) and updates "Last reviewed" above. Git history is the change record; release notes are created only on explicit Owner request.
- Checks: `python -m pytest -q` and `ruff check .`. CI (`.github/workflows/main.yml`) is authoritative for the pushed SHA.
- Repository text, code, comments and commits are English; chat language and the exception for stored data are in Core C6.
- Documentation is machine-consumable context for AI agents only. Keep it concise, exact and implementation-backed; no human-facing onboarding or duplicated summaries.
- Root `NEXT.md` is the sole local execution queue. `docs/PLAN.md` is absent and MUST NOT be recreated. No project-local roadmap, ACE roadmap, secondary plan or status ledger may compete with `NEXT.md`. The central Aether Roadmap is the sole cross-project milestone plan. Execute unblocked queue tasks without asking; experiments run autonomously and are analysed only when the Owner asks.
- Reports to the owner and questions to the owner follow Core C6.

### Map

- `polygon/tasks.py` + `polygon/baselines/` — neutral task registry and slow baselines.
- `polygon/submission.py` + `config/projects.json` — submission contract and trust policy.
- `polygon/isolation.py`, `polygon/sandbox_child.py` — candidate execution.
- `polygon/benchmark.py` — paired interleaved benchmark and acceptance rule.
- `polygon/evidence.py` — evidence protocol and hash-chained ledger.
- `polygon/evaluate.py` — end-to-end evaluation of one submission.
- `polygon/publish.py`, `polygon/status.py`, `.github/workflows/lab-intake.yml` — intake, re-chaining onto the `data/lab-ledger` store (`evidence.jsonl`, `status.json`).
- `polygon/gemini.py`, `polygon/strategy.py`, `polygon/propose.py`, `config/conductor.json`, `.github/workflows/lab-session.yml`, `lab-watchdog.yml` — hourly proposer sessions (Gemini keys only in the propose job).
- `polygon/collect.py`, `polygon/export.py` — pull intake: `ops/pull_submissions.py` downloads the projects' `lab-submissions` artifacts of their submission workflows (`intake_workflow`); `data/lab-ledger/tasks.json` (`lab-tasks@1`) is the local working copy of the private Aether-data task contract, materialized by the Lab store adapter. It is not a public raw URL. Reverse task/feedback readers now use only the mounted private store from `AETHER_LAB_LEDGER_DIR`; submission and pulse workflows perform read-only sparse checkout of private `Aether-data` using `ECOOORG_DATA_TOKEN` with `persist-credentials: false`. Missing store, permission denial, path escape and symlink escape fail closed; no public raw-URL fallback exists.
- `cognitive/` — the Aether Cognitive Engine (ACE), imported from Cognitive_Lab with its full history; its own checks run in CI from that folder. `polygon/ace_bridge.py` makes ACE a lab generator (kind `search`).
- `polygon/solve_tasks.py` — task family `solve` (correctness only, wider syntax policy, hidden inputs drawn per run); novelty there is the first acceptance per project.
- `polygon/compare.py` — `compare.json` in `data/lab-ledger`: per project, generator and task family; `config/cycles.json` names comparison windows, each published as `compare-<cycle>.json` (C5.1).
- `polygon/ace_ab.py`, `.github/workflows/ace-library-ab.yml` — ACE library A/B on the fixed held-out set.
- `ops/siie/` — the evolution exam for twin candidates and the post-check of promoted twins (`docs/ARENA.md`); `siie-post-check-watch.yml` starts missing post-checks.
- `polygon/varied.py`, `polygon/generated.py` — further task families of the ladder.
- `polygon/curriculum.py` — generated solve-task families with a four-level ladder; a level opens after any acceptance on the previous one. `polygon/niches.py` — structural niches (MAP-Elites) for parents and inspirations.
- Operations (ported from the old labs): `polygon/conductor.py` stop rules (failure streak, daily limit, one chain); `scripts/health_check.py` + `.github/health-check.json` three-hourly health issue mentioning the owner (the script is published from Aether `mirror-assets/`); `archive_workflow_logs.yml` keeps the workflow logs of all three repositories in private Aether-data `logs/`.
- `polygon/report.py` — `REPORT.md` in the private store `lab/lab-ledger/` of Aether-data.
- `polygon/flowguard.py`, `.github/workflows/lab-flowguard.yml` — hourly proof of real flow during a comparison window: every participant needs a fresh judged record; one owner issue while it fails. Green runs alone never count as flow.
- `polygon/metamorphic.py` — per-task properties (permutation, duplication, reversal) checked on transformed hidden inputs; declared only where the reference satisfies them (tested), outside task digests.
- `polygon/checkpoint.py`, `.github/workflows/lab-checkpoint.yml` — daily signed checkpoint of the evidence-chain head in `lab/lab-ledger/checkpoints/` of Aether-data; each checks that earlier checkpoints' heads are still in place.
- ACE loop (`ace_conductor.yml`, `ace_experiment.yml`, `ace_finalize_ledger.yml`, `ace_watchdog.yml`) runs from the root with `cognitive/` as working directory and the store `lab/ace-ledger/` of Aether-data.
- `ops/data-archive/`, `.github/workflows/data-archive.yml`, `data/` — hourly size-bounded copy of the run artifacts of the three repositories (`data/README.md`); chat export to `ecooorg/Aether-data`; `ops/store.py` data stores; `retire-branches.yml` (manual) deletes a copied former branch only if it still points at the copied commit.
- `examples/` — lab-owned reference submissions used as pipeline smoke tests.
- `docs/ARCHITECTURE.md` (component boundaries), `docs/RESEARCH_PROTOCOL.md` (evaluation contract), `docs/ARENA.md` and `docs/CONTINUITY.md` (cross-evolution path and qualification contracts).

## Recommended connectors — Aether_Lab

Connectors the AI assistant should have enabled for this project:

- **github**: commit directly to main (rule 0), dispatch and read workflow runs
- **Cloudflare**: `ecooorg-scheduler` Worker (dispatches workflows of all repos every five minutes): cron, deployments, logs

## Arena project-tree post-check protocol — Lab-specific

- `ops/arena/runner.py::score_project_tree` scores a complete twin snapshot; `postcheck_project` independently verifies baseline and candidate manifests, binds both exact tree SHA-256 digests, and evaluates separate hidden-anchor and fresh streams against the calibrated (2\sigma) threshold.
- Missing calibration, invalid manifests, stale candidate digests, evaluation errors, or any failed task fail closed. A candidate is never treated as verified solely because the submitting agent reports success.
- `rollback_tree` restores the exact baseline snapshot and verifies the restored digest. Both agent twin-apply workflows invoke the Lab post-check before committing; failure or missing evidence restores the pre-apply tree and prevents the commit.
- `ops/arena/postcheck_drill.py` and `.github/workflows/arena-postcheck-drill.yml` run positive/negative controls against isolated checkouts using the actual Reverse and Genesis `twin_apply.py` implementations, then verify exact-tree rollback. This drill does not write to either repository's remote main/twin.
- Lab remains algorithmically independent: it evaluates external outcomes only and does not prescribe or merge either agent's search mechanism.

## Strategic evolution injections

- When the Owner requests a high-quality strategic injection batch, follow [`docs/STRATEGIC_EVOLUTION_INJECTIONS.md`](docs/STRATEGIC_EVOLUTION_INJECTIONS.md). The default is 100 distinct, evidence-backed task specifications per manually requested package; there is no schedule. Preserve provenance and outcomes, keep Lab neutral, and never bypass either agent's gates.
