## Project rules — Aether Genesis

- The ecosystem execution register is canonically maintained in `ecooorg/Aether/AETHER_EXECUTION_REGISTER.json`. This repository's root `execution-register.json` is a generated read-only view. Submit status proposals only as `.execution-register/updates/<unique-id>.json` records conforming to Aether's `schemas/execution-register-update.schema.json`; never edit the generated view. A `completed` proposal requires a successful workflow run on the exact source SHA on `main` and a digest-verified independent acceptance report from another repository.

- Shared rules and the synchronization contract are published from `ecooorg/Aether`; the copies here are mirrors. Change them there.

### Current program (Owner decisions, 2026-12-26 to 2026-12-29)

**Direction (Owner, 29.12.2026):** the main work is the seven goals in [Goals](https://github.com/ecooorg/Aether/blob/main/docs/GOALS.md), checked in [the new world](https://github.com/ecooorg/Aether/blob/main/docs/NEW_WORLD.md) (design agreed, to be built); read both before planning any work. Number sequences, the tournament and champion challengers are a side line: what was started is finished, nothing new is started there. Where the paragraph below differs, this one holds.

The only active program is the [agent development strategy](https://github.com/ecooorg/Aether/blob/main/docs/AGENT_DEVELOPMENT_STRATEGY.md). Genesis and Reverse are the two halves of one agent, Aether; versions of a half compete (`champion/`, `challenger/`), not the agents. This repository holds the half that asks how something is done and what it teaches: Solver and Dreamer. Development of the champion was paused on 2026-12-28 and resumed on 2026-12-29 (Owner): a change goes into `challenger/`, one mechanism at a time, and becomes the champion only by a won and confirmed comparison; until then the champion stays as it is. New concepts compete as prototypes in the [tournament](https://github.com/ecooorg/Aether_Lab/blob/main/tournament/README.md) of Aether_Lab. What is under way and next is in the [development plan](https://github.com/ecooorg/Aether/blob/main/docs/DEVELOPMENT_PLAN.md); read it before planning any work. The strategy overrides any older passage below. The preparatory stage with twin copies is closed and kept in `ecooorg/Aether-data` under `archive/twin-stage-2026-12-26/`. Do not restart any retired program or process.

## What is being researched (Owner decisions, 2026-12-24 and 2026-12-28)

The subject is motivation, initiative and pseudo-consciousness arising inside the agent: an agent that notices, asks and proposes by itself. Growth means right answers on sequences it has never seen, with false answers counted. The project does not create or train a self-improving language model, and the agent does not compete with outside models. Only functional signs are claimed (choices of its own, persistence, a measurable difference from chance), never subjective consciousness. Work done by an outside model or an assistant is labelled as such and is not credited to the agent. The originals of Genesis and Reverse were two independent agents; they are frozen and no longer compete.

### Project notes on Core C2 and C3

- C2 in Aether Genesis: `main` is the only permanent branch; private data, logs and archives live in `ecooorg/Aether-data`. Do not delete or trim data.
- C3 in Aether Genesis: workflows run on push for checks. `world-record.yml` takes the memory of a verified session from Aether_Lab; the scheduler of the Control Center starts it.
- The Shared Core is checked by `.github/scripts/agents-core-check.mjs` in `ci.yml`. Do not edit the text between the Shared Core markers without the Owner's approval. `scripts/security_gate.py` also requires the phrases "independent AI security audit", "second-model critique" and "automated launch gate" in this file or in `docs/SAFETY_AND_GOVERNANCE.md`.

### Related repositories

- `ecooorg/Aether_Reverse` holds the other half of the agent. The halves share nothing but the board and its message format, so either can be replaced alone.
- `ecooorg/Aether_Lab` is the world and the judge.
- `ecooorg/Evolution_Lab` and `ecooorg/Cognitive_Lab` are archived; their material is used only as pinned historical sources.

Genesis must remain independently buildable and must not acquire runtime dependencies on the other repositories by assumption. Cross-repository work is permitted only within the Owner-authorized scope of the current task.

### Aether_Lab

Aether_Lab is the world and the judge of the new agent (`world/` there). Stage B shadow execution is disabled and the current gate state is NO-GO: live agents are not changed. The research rounds are retired. The tournament of prototypes runs there and touches nothing here.

### First steps

Before changing code:
1. Read this `AGENTS.md` first. It is the sole agent instruction entry point.
2. Inspect the current `main` SHA, source code, configuration, workflow definitions, schemas and tests before interpreting any status claim.
3. Use `docs/INDEX.md` only to locate a unique technical contract; it is navigation, not an authority source.
4. Use root `NEXT.md` as the sole local execution queue. The central Aether Roadmap is the sole cross-project milestone plan. Neither planning source proves implementation; code, tests, workflows and exact-SHA evidence do.
5. For a specialized change, inspect the implementation and its tests first; consult a focused specification only where the contract cannot be derived from code.

### Verified development commands

Python target: **3.12+**. Core and tests must work offline and without API keys.

```bash
python -m pip install -e ".[dev]"
ruff check .
mypy
pytest --cov=aether_genesis --cov-report=term-missing --cov-fail-under=75
python scripts/check_english_artifacts.py
```

Run the narrowest relevant test first, then the full checks above for changes affecting shared behavior, safety, evaluation, configuration or release. CI is authoritative for the exact pushed SHA. Do not claim a check passed unless its result was observed.

### Product invariants

- Evidence precedes adoption. Model output, generated hypotheses, candidate claims and self-reported confidence are untrusted proposals, not facts.
- Preserve provenance: candidate/source digests, parent lineage, evaluator identity/version, suite identity/version, seeds, budgets, configuration and worker policy must remain bound to results.
- Candidate generation, candidate execution, evaluation, evidence storage and release/promotion are separate trust responsibilities.
- Inconclusive, incomplete, timed-out, malformed or evaluator-error results are never passes and must not enter success-rate denominators.
- Compare candidates with a pinned parent and baseline; enforce protected capability floors and fail closed on missing required metrics or identity mismatches.
- Preserve diversity and lineage, but novelty never bypasses correctness, regression or governance gates.
- Keep interfaces provider-neutral. Add a provider only behind a bounded contract; do not make core correctness depend on a live model or network service.
- Keep the trusted runtime immutable to candidate code. Archive acceptance is not promotion; promotion/deployment requires a separate automated gate with independent AI security review and second-model critique; no single model may self-approve.
- Prefer the smallest evidence-backed change. Do not add parallel subsystems when an existing bounded context can be extended.

### Safety and authorization boundaries

- Candidate execution, network access and the Docker backend remain disabled unless explicitly configured. Preserve safe defaults.
- The local POSIX runner and Python audit hooks are development conveniences, **not** security sandboxes. Never use them to execute hostile candidates or claim containment.
- The Docker worker is acceptable for untrusted code only after a real target-host check confirms Linux, rootless daemon mode, immutable image digest, runtime/kernel posture, resource enforcement and adversarial integration tests. Docker shares the host kernel; use a disposable micro-VM if the threat model requires a stronger boundary.
- Never pass secrets, Git credentials, cloud credentials, model-provider keys, deployment tokens, host mounts or protected evaluation data to a candidate worker.
- Candidate workers must have no permission to write repository refs, releases, deployments, evaluator policy, protected suites or other ecooorg repositories.
- Never enable network access for a candidate as a workaround. Keep evaluator and protected holdout assets outside candidate-readable paths.
- Preserve kill switches, resource limits, digest checks, immutable manifests and evidence integrity checks. Never weaken or bypass them to make tests or a trial pass.
- Do not start an untrusted evolution batch until every applicable P0–P6 exit criterion has objective evidence, an independent AI security audit and a second-model critique are complete, and the automated launch gate records GO for the exact commit and worker image. No model may approve its own implementation; development authorization is not authorization to execute arbitrary candidate code.
- The owner's standing authorization for autonomous repository development does not waive security gates, authorize hostile-code execution, or permit production promotion.

### Execution discipline

1. Work only on what the development plan names as under way or next; the pause of the champion covers `champion/`, `challenger/` and `journal/`.
2. A failed test, lint, type check or CI run is an engineering issue: inspect the complete failure, fix the cause and rerun affected checks. Never weaken a gate.
3. If a task needs unavailable infrastructure or credentials, record it as externally blocked with exact evidence and go on with independent work.
4. Root `NEXT.md` is the only local task list. A unit test of a policy builder is not proof of real host isolation.

### Git and release workflow

- Work directly on `main` for all authorized Aether Genesis development. Do not create development branches or pull requests; do not request per-change confirmation. This is the owner's explicit standing instruction.
- Before each write, inspect the current `main` SHA. Use expected-SHA/fast-forward updates; never force-push, rewrite history or overwrite concurrent work.
- Deliver one coherent commit per logical change (Core C7), with a descriptive message. Commit messages and all repository-authored text are English.
- Never commit secrets, credentials, private keys, access tokens or protected evaluation assets. Use GitHub-managed secrets only where a workflow explicitly requires them; never print their values.
- Update relevant tests and documentation with the implementation. Do not leave docs claiming a feature is operational when only an interface or unit-tested command exists.
- Change Genesis's root `VERSION` deliberately when a product release is warranted. Hatchling reads package build metadata directly from that file. CI validates the SemVer value; no release-cycle marker, version ledger, generated version commit or automatic tag is used.
- Never alter other ecooorg repositories or their release/version metadata as part of Genesis work.

### Language, locale and artifacts

- Application, source, comments, documentation, configuration descriptions, logs, generated artifacts and commit messages are English; chat language and the exception for stored data are in Core C6.
- Project locale is Zurich, Switzerland; use `Europe/Zurich` for user-facing times. Store machine timestamps as timezone-aware ISO 8601, preferably UTC.
- Keep files UTF-8. Preserve raw external/user data and copies of dialogues and model answers verbatim, in their original language (Core C6). `scripts/check_english_artifacts.py` rejects Cyrillic in repository text files, so raw user content and dialogue exports live only in private `ecooorg/Aether-data`, not in public `Aether_Lab` data or this repository. Public Lab data is limited to the Genesis Stage B shadow population and its manifest. Do not introduce Russian prose into project-authored artifacts.

### Definition of done and reporting

A task is complete only when its implementation, negative/failure behavior, relevant tests, documentation and required CI evidence all agree on the exact final SHA. External prerequisites remain explicitly pending; never imply security certification, hidden-suite independence, production readiness or autonomous evolution without proof.

Report briefly in Russian or English: what changed, exact commit SHA and CI run/result, what remains unverified, and any precise owner action. Do not ask the owner to run shell commands when the repository can encode the check in CI. Ask only for a genuine decision, permission or external action that cannot safely be inferred.

### Focused references

They describe the frozen original; the new half is described in the [architecture of the united agent](https://github.com/ecooorg/Aether/blob/main/docs/UNITED_AGENT_ARCHITECTURE.md).

- Architecture and trust zones: `docs/ARCHITECTURE.md`
- Threats and residual risks: `docs/THREAT_MODEL.md`
- Safety, evaluation and promotion rules: `docs/SAFETY_AND_GOVERNANCE.md`
- Human-free Stage B launch gate: `docs/STAGE_B_AUTOMATED_GATE.md`
- Local execution queue: root `NEXT.md`; implementation state: code, configuration, workflows, tests and exact-SHA CI/evidence.
- Evidence and evaluation contracts: `docs/EVIDENCE_AND_EVALUATION.md`
- Declarative skill learning, refinement and transfer limits: `docs/LEARNING_AND_TRANSFER.md`
- Strategy comparison, meta-learning and adaptive-budget limits: `docs/META_LEARNING.md`
- Gemini ten-key rotation, model cascades and API budgets: `docs/MODEL_PROVIDERS.md`
- Versions: root `VERSION` and the [versioning standard](https://github.com/ecooorg/Aether/blob/main/VERSIONING_STANDARD.md)

## Recommended connectors — Aether_Genesis

Connectors the AI assistant should have enabled for this project:

- **github**: commit directly to main (rule 0), read workflow runs and files
- **Cloudflare**: Workers and cron schedules used by the Aether projects: deployments and logs

## The original and the new half

**What works and what is frozen.** The new half lives in `champion/`, `challenger/` and `journal/`; everything else, above all
`src/aether_genesis/`, is the frozen original of the earlier agent: a store of ready parts that is read, tested and kept working,
but not developed. Nothing is moved into the original without a separate Owner decision.

**Self-evolution stays off.** `evolution_enabled: false` and `test_evolution_enabled: false` remain; Stage B stays NO-GO. A result of
the new half is no evidence that the original may evolve by itself.

**Where versions run.** Code of a champion or challenger runs only in the jobs of Aether_Lab without secrets and network
(`world-session.yml`, `world-compare.yml`) and in the tests of `champion.yml`. A challenger enters `champion/` only by a promised, won and
confirmed comparison, or as a change that is shown to alter no result. Both are recorded in `journal/`.

**Source-payload ceilings.** Run `python scripts/size_limits.py` before a commit that adds data. Working-tree files without Git internals must
stay at or below 20 MiB, the Aether-data default-branch tree at or below 500 MiB. Missing, truncated or stale evidence fails closed.
Never raise a cap automatically, and never use GitHub's repository `size`, commit count or history size as a proxy.

## Mandatory Gemini provider policy

- The only permitted Gemini API model IDs are `gemini-3.5-flash-lite` and `gemini-3.1-flash-lite`, in that order. Both normal and deep/strong calls use this same two-model cascade. No other model ID, legacy override, profile override, hidden fallback, or silent substitution is allowed.
- A workflow that calls Gemini must expose all ten distinct secrets `GEMINI_API_KEY` and `GEMINI_API_KEY_1` through `GEMINI_API_KEY_9`, set `GEMINI_REQUIRE_ALL_KEYS=true` and fail closed if any slot is absent or duplicated. Only `independent-ai-security-audit.yml` calls Gemini now, after a run of the rootless Docker check.
- Key selection is a persisted round-robin cursor across workflow runs. Every attempted model/key request advances to the next configured key; the cursor is stored in the agent's private tracked state file and committed with the task receipt. A new request or workflow must never restart at slot 1 unless slot 10 was the last key used.
- Gemini failures must preserve sanitized provider HTTP status, provider error status/reason/message, and request diagnostics while redacting all key material. Do not infer quota exhaustion from HTTP 429 alone; distinguish model/path errors, invalid request/schema, permission, quota, and transient service errors.
- Keep candidate generation inert; these provider rules do not grant permission to execute or promote candidate code.
- Model context is bounded to 128 KiB of source text per generation request. Do not raise this cap without measuring Gemini input tokens; the Free Tier can enforce a per-model input-tokens-per-minute quota even when API keys belong to different projects.

## Goal and approach (Owner, 2026-12-25, updated 2026-12-26)

The two halves of Aether are to develop, together, initiative and motivation and through them ideas of their own, up to
meaningful autonomy under the Owner's control. While they are weak, outside models build mechanisms; such help is marked as
outside work, counted apart and shrinks as the agent's own results grow. The goal is to be reached frugally, by local
algorithms without huge language models inside. Before a new mechanism is built, open sources are checked for the best current
methods. The world, not a model, tells a right solution from a lucky one. Every mechanism stays only if it wins its own
comparison ([strategy](https://github.com/ecooorg/Aether/blob/main/docs/AGENT_DEVELOPMENT_STRATEGY.md),
[rules of comparison](https://github.com/ecooorg/Aether/blob/main/docs/EVALUATION_PROTOCOL.md)). When and how an outside model may be
asked is in [Operations](https://github.com/ecooorg/Aether/blob/main/docs/OPERATIONS.md), section 6.
