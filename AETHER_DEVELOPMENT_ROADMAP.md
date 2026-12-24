# Aether Development Roadmap

**Document version:** 1.2.0  
**Baseline date:** 2026-12-23  
**Status:** Canonical cross-project strategic plan

## 1. Document contract

This document defines the ordered development milestones and cross-project dependencies for the Aether self-improvement system. The consolidated task inventory and evidence-backed status register is maintained in [`AETHER_EXECUTION_REGISTER.json`](AETHER_EXECUTION_REGISTER.json), with a generated owner-facing view in [`AETHER_EXECUTION_REGISTER.md`](AETHER_EXECUTION_REGISTER.md).

It does not redefine ecosystem goals, project missions, architecture, safety rules or authority. Those are normative in the relevant project `AGENTS.md` files and the shared specifications published from this repository.

It is not itself an operational task queue. The central `AETHER_EXECUTION_REGISTER.json` aggregates the cross-project milestones and all current project task entries into one status view; the Markdown projection provides a readable summary and full task table. Project-specific task decomposition, package IDs, blockers, checkboxes and exact-SHA evidence remain detailed in the owning project-root `NEXT.md`; these files are execution records, not competing cross-project status registers. No other project may create a second consolidated register, roadmap or independent capability/status ledger. The ownership, traceability, status lifecycle and validation contract is defined in [`docs/EXECUTION_ARCHITECTURE.md`](docs/EXECUTION_ARCHITECTURE.md). The Markdown projection is regenerated during canonical publication and checked in CI; do not edit it independently.

A milestone is complete only when its acceptance criteria are satisfied by implementation, tests, exact-SHA CI and independently verifiable evidence. A copied checkbox, document, interface or queued workflow is not completion.

## 2. Execution model

The roadmap coordinates three distinct workstreams:

| Workstream | Responsibility in this roadmap |
|---|---|
| Aether_Genesis | Independently implements and evolves its own self-improvement mechanisms and compatible external interfaces. |
| Aether_Reverse | Independently implements and evolves its own mechanisms on a different architectural foundation; its program/code-analysis capabilities remain additional platform capabilities. |
| Aether_Lab | Independently evaluates both platforms under comparable conditions, verifies evidence and reports limitations; it does not own or standardize either mechanism and has no promotion authority. |
| Aether | Publishes canonical shared governance, specifications and this cross-project roadmap. |
| Aether-data | Retains private operational data and archives under its path-specific access and retention rules; it is not an execution host. |

Genesis and Reverse may implement the same externally required contracts differently. Common milestones define observable interfaces, evidence, safety requirements and acceptance criteria—not a shared internal architecture or algorithm.

Work may proceed in parallel where dependencies allow. A blocked workstream does not authorize bypassing a dependency or weakening a gate in another workstream.

## 3. Baseline and evidence discipline

The initial documentation baseline was reviewed against these repository commits:

| Repository | Baseline commit | Role |
|---|---|---|
| `ecooorg/Aether_Genesis` | `8cbd506c63bd7834ceebf1ed1ede569a4e747252` | Independent research implementation |
| `ecooorg/Aether_Reverse` | `27d327522ec7f77574db2c3064ea49d8fcb300d2` | Independent research implementation |
| `ecooorg/Aether_Lab` | `5bc0a1aa513d10b3b091a70d404716f9b4e7875d` | Neutral evaluator |

These SHAs identify the documentation baseline, not proof that every implementation or runtime integration is qualified.

Status language in this roadmap is deliberately conservative:
- **Defined** — a shared target contract exists.
- **Partial** — implementation exists in at least one relevant component, but the complete cross-project acceptance criteria are not met.
- **Not verified** — no current exact-SHA evidence proves the required behavior.
- **Blocked** — a named external or upstream prerequisite prevents safe completion.

Project `NEXT.md` files contain actionable task detail and exact evidence; `AETHER_EXECUTION_REGISTER.json` provides the consolidated coordination ledger. Project-local changes are proposed to Aether and accepted only after ID, ownership, dependency and exact-SHA evidence validation. The validation workflow checks repository links and ledger integrity; it does not auto-accept status proposals. Update this roadmap only when cross-project milestone scope, order, dependency or acceptance criteria change, or when a milestone's overall status changes on verified evidence.

## 4. Shared model orchestration milestones

The model-orchestration milestones are cumulative. Later routing behavior must not be claimed until the preceding measurement and capability requirements are satisfied.

### MR0 — Measured model registry

**Outcome:** Both research platforms can load a versioned, provenance-backed registry of model capabilities and measured operating characteristics.

Required profile dimensions include:
- Model/provider identity, immutable model revision where available, modality and supported tools.
- Context and output limits.
- Capability/task-family coverage.
- Measured quality, latency, cost and reliability.
- Availability, measurement freshness, measurement method and sample size.
- Configuration version, evidence references and validity bounds.

Acceptance:
- Profiles are schema-validated, provenance-bound and reproducible.
- Missing, stale, unmeasured or invalid profiles are not silently treated as qualified.
- Registry updates are versioned and auditable.
- Lab can independently validate profile provenance and measurement methodology.

**Baseline assessment:** Partial implementation is recorded in the local Genesis and Reverse execution records. Reverse's committed profile registry is reported empty pending independent measurements. Cross-platform measured-profile qualification is not yet verified.

### MR1 — Capability-aware routing

**Outcome:** A request is routed only to a model whose measured profile satisfies the required capability floor.

Required task families include architecture, research, hypothesis formation, code analysis, code generation, refactoring, critique, testing, evidence evaluation and coordination.

Acceptance:
- Routing uses MR0-qualified profiles and explicit capability floors.
- Every decision records candidate models, selected model, rejected alternatives and reasons.
- Tool, modality, context, privacy, permission and budget constraints are enforced.
- Ambiguous tasks follow an explicit classification or refusal path.
- Genesis and Reverse expose compatible routing evidence while retaining independent router implementations.
- Lab can replay and independently assess routing decisions.

**Baseline assessment:** Partial routing contracts and implementation are recorded; live qualification against independently measured profiles is not verified.

### MR2 — Adaptive routing optimization

**Outcome:** Routing can optimize within explicit policy constraints using measured quality, cost, latency, reliability, task complexity, history and evidence.

Acceptance:
- Optimization objectives and hard constraints are explicit and versioned.
- Decisions are reproducible from recorded inputs and profile versions.
- Exploration cannot bypass minimum capability, privacy, security or budget floors.
- Evaluation compares adaptive routing against a pinned non-adaptive baseline.
- Lab independently verifies gains, regressions and uncertainty.

**Baseline assessment:** Not verified as a fully calibrated, cross-platform runtime capability.

### MR3 — Fail-closed fallback and no-silent-downgrade

**Outcome:** A platform refuses or explicitly reports degraded operation when no qualified route satisfies the task's minimum requirements.

Acceptance:
- Missing provider/model, exhausted budget, insufficient capability, latency/quality violation, fallback failure, policy conflict and unverifiable profile all have explicit outcomes.
- No lower-capability model is substituted silently.
- Every switch, rejection, refusal and fallback is recorded with provenance.
- Negative tests cover each failure mode.
- Lab independently verifies the no-silent-downgrade contract.

**Baseline assessment:** Fail-closed target contracts exist; full negative and cross-platform acceptance evidence remains to be verified.

## 5. Seven-role execution model

Both Genesis and Reverse must implement the seven logical responsibilities with distinct contracts and authority boundaries:

| Role | Required responsibility |
|---|---|
| Strategic Architect | Architecture, system direction, constraints, alternatives and measurable design criteria. |
| Researcher | Source-backed research, hypotheses, confidence, uncertainty and evidence gaps. |
| Engineer | Bounded implementation, tests, integration and exact-SHA evidence. |
| Critic | Independent adversarial review, counterexamples, regression and security findings; may block. |
| Evaluator | Independent measurement, baselines, limitations and acceptance verdict; cannot authorize deployment. |
| Coordinator | Task classification, routing, lifecycle, dependency and handoff control; cannot self-certify. |
| Routine Worker | Least-privilege execution of bounded repeatable work; no architecture, security or promotion authority. |

Each role contract must define at least: stable ID and version, purpose, input/output schemas, authority, MR routing requirements, context/memory boundaries, handoff contract, error handling, timeouts, retries, audit events, unit tests and integration tests.

Acceptance:
- Roles are distinct runtime responsibilities, not seven prompts backed by one undifferentiated handler.
- Role permissions are least-privilege and independently testable.
- Critical roles use independently qualified model profiles where required.
- Both platforms retain different internal implementations.
- Lab verifies contracts, permissions, handoffs and observed role behavior in both platforms.

**Baseline assessment:** Role definitions are present in shared specifications. Partial role adapters/orchestration are recorded in project execution notes; complete independently verified runtime coverage in both platforms is not yet established.

## 6. Lifecycle and handoff milestones

**Outcome:** The platforms execute a bounded, auditable lifecycle with receiver-validated handoffs.

The target lifecycle is:

`Coordinator → Researcher → Strategic Architect → Critic → Engineer → Evaluator → Critic → Coordinator`

Routine Worker may be used only for bounded repeatable steps.

Every handoff binds:
- Task and handoff IDs.
- Sender and receiver role IDs and versions.
- Source repository and exact source SHA.
- Input and output schema versions and digests.
- Model/profile/configuration provenance.
- Timestamp, result and validation status.
- Evidence references and explicit authority.

Acceptance:
- The receiver validates every handoff; sender assertions alone are untrusted.
- Critic/Evaluator rejection returns work to the correct prior stage within bounded retry/rework limits.
- Coordinator records dependencies and terminal state but cannot approve its own work.
- Missing, malformed, stale or mismatched handoffs fail closed.
- Integration tests exercise real boundaries, not mocks alone.

**Baseline assessment:** Partial lifecycle and digest-bound handoff implementations are recorded in Genesis and Reverse. Full provider-backed, cross-platform lifecycle execution remains unverified.

## 7. Whole-agent evaluation milestones (Lab)

**Outcome:** Lab can evaluate the complete Genesis and Reverse platforms, not merely individual candidate patches or isolated functions.

The benchmark must cover 20 capability categories:
1. Architecture.
2. Research.
3. Hypothesis formation.
4. Planning.
5. Code generation.
6. Debugging.
7. Refactoring.
8. Critique.
9. Self-error detection.
10. Independent verification.
11. Tool use.
12. Model routing.
13. Reliability.
14. Security.
15. Evidence quality.
16. Memory.
17. Collaboration.
18. Recovery.
19. Cost efficiency.
20. Stability.

Acceptance:
- Both platforms receive identical task definitions, inputs, scoring rules, budgets, tools and comparable environments.
- Benchmarks include versioned task IDs, category, difficulty, inputs, expected outcomes, controls, negative cases and pinned baselines.
- Both process quality and final outcomes are measured.
- The Evolution Capability Index (ECI) is calibrated from sufficient independent samples; it is unavailable when calibration requirements are not met.
- Reports include category and aggregate scores, sample sizes, baselines, methodology, dates, confidence intervals where applicable and limitations.
- Public baseline suites are not described as confidential or hidden holdouts.
- Lab does not modify, promote or select either competitor.

**Baseline assessment:** Candidate-level evaluation and a 20-category public benchmark contract are recorded. Whole-agent runtime adapters, paired whole-agent execution and independently validated ECI calibration are not yet verified.

## 8. Receiver-side revalidation and transfer

**Outcome:** A receiving platform independently validates any transferred patch, knowledge item, hypothesis, artifact or research result before accepting it.

Acceptance:
- Validate sender/receiver identity, source revision, artifact digest, schema, path safety, dependencies, target baseline, environment, semantics, security, tests, independent evaluation, evidence and rollback readiness.
- Persist explicit decisions: `ACCEPTED`, `ACCEPTED_WITH_LIMITATIONS`, `REJECTED`, `NEEDS_REVIEW` and receipt-backed `ROLLED_BACK`.
- Fail closed on missing provenance, invalid digest, stale baseline, incompatible schema, false claims, conflicts, failed tests or missing evaluator evidence.
- High-impact transfers require independent evaluation.
- Application to a twin or isolated target is not authority to modify a live source tree.
- Rollback restores and verifies the exact pre-application state.

**Baseline assessment:** Reverse records a broader receiver-validation implementation; Genesis records partial validation with remaining decision/rollback transitions. End-to-end acceptance across both receiving platforms is not verified.

## 9. Evidence traceability

**Outcome:** Every requirement and claimed capability can be traced through implementation and independent verification.

Required chain:

`Requirement → Design → Implementation → Test → CI → Exact SHA → Artifact → Independent Validation → Final Status`

Acceptance:
- Evidence records bind requirement/component IDs, repository, exact SHA, path, artifact digest, test and CI run IDs, model/role provenance, timestamp, result and independent validation.
- Hash integrity, chain continuity, artifact references, stale evidence and source-SHA mismatches are checked.
- `DONE` is impossible without implementation, passing tests, exact-SHA CI and required independent evidence.
- Copied specifications never imply implementation.
- Lab detects missing, stale, mismatched or fabricated evidence.
- Repository-specific implementation status remains separate in the traceability matrix.

**Baseline assessment:** Shared requirements registry and traceability matrix exist. Fully automated evidence-chain enforcement and complete requirement-to-runtime proof remain unverified.

## 10. Cross-project integration

**Outcome:** Genesis, Reverse and Lab interoperate through versioned external contracts while preserving independent internal architectures.

Required shared contracts include:
- Task and work-package identity.
- Role and routing evidence.
- Lifecycle and handoff records.
- Evaluation and result records.
- Transfer and receiver-validation records.
- Provenance and artifact references.
- Requirement and evidence traceability.

Acceptance:
- Contract versions and compatibility rules are explicit.
- Each platform maps its internal structures to shared external contracts through its own adapters.
- Lab verifies both directions and reports discrepancies.
- No common contract requires shared source code or a shared evolution algorithm.
- Private Aether-data paths remain private and access remains least-privilege.
- Cross-evolution receipts bind exact source, target, patch, evaluator and post-check digests.

**Baseline assessment:** Shared manifests, Arena target/receipt protocols and some bidirectional workflows exist. Fresh accepted rounds, both-direction post-check evidence and sustained continuity qualification remain outstanding.

## 10A. Strategic Intelligence Injection Engine (SIIE)

**Outcome:** Whenever a capable external assistant/model is granted a meaningful repository context for Aether work, an independent background process can use that stronger reasoning capability to discover high-leverage improvements and deliver evidence-grounded, agent-specific strategic injection packages to Genesis and Reverse. This closes the gap between manually authored strategic packages and the existing automated intake/execution lanes.

**Status:** Partial implementation. A signed, idempotent access-event intake, fail-closed model-qualification policy, durable event ledger workflow and integration contract now exist in Aether. Automatic strong-model invocation, background research, package generation/validation/distribution, outcome learning and end-to-end effectiveness qualification remain **not implemented or not verified**. The event intake is not yet activated until its HMAC secret and trusted producer are configured.

### Implementation state (2026-12-24)

Implemented in Aether: `scripts/siie/coordinator.py` validates the event schema, exact repository SHAs and HMAC-SHA256 signature, deduplicates immutable event IDs, records safe metadata in `state/siie/events.jsonl` and defers events unless the exact model profile is qualified and research is enabled. `.github/workflows/siie-access-event.yml` accepts trusted `repository_dispatch` events and manual signed test events. `config/siie-policy.json` keeps research disabled with an empty registry of qualified models.

Implemented across the agents and Lab: the four-lane fan-out; full text-source twins with weekly generations; multi-file candidate generation into isolated snapshots; static validation; the behavior exam in disposable containers; gated promotion; an independent post-check of the promoted twin that undoes it on failure; manual rollback. A rehearsal on 2026-12-24 with two helpful and two harmful reviewed patches accepted only the helpful ones. The gates are described in `docs/SIIE_FOUR_LANE_EVOLUTION.md`.

Not implemented or not shown: a trusted model-host event producer, a measured strong-model profile, the asynchronous research adapter, automatic package generation and distribution, outcome learning, and a candidate written by an agent's own mechanism that passes the exam. Automatic intake is paused.

### Conditions for starting the main evolution

Approved by the Owner on 2026-12-24. They replace the wish for an "ideal state"; starting still needs the Owner's word.

| Condition | How it is shown | State on 2026-12-24 |
|---|---|---|
| The exam tells better from worse | an agent against itself gives exactly zero; known improvement and known regression are recognized | met |
| Rehearsal | helpful patches accepted, harmful ones rejected, a promotion rolled back without a trace | met |
| Documents match the code | no dead paths (checked in CI) and no statement that contradicts code or an Owner decision; the register's task statuses are an open Owner decision | met except the register |
| Three days without a real failure | health checks and required workflows of all three repositories from 2026-12-24 evening; expected refusals do not count | running until 2026-12-27 |
| Baseline fixed and twins refreshed | a tag of the starting version (needs the Owner's authorization), then a new generation of all four twins | after the three days |

These three days are not the 72-hour continuity qualification (`qualified_72h`), which additionally needs accepted rounds in both directions. The large evolution modules are deliberately not rewritten before the start.

### Architecture and authority boundaries

SIIE is a cross-project orchestration capability with five separable components:

1. **Repository-access event adapter (Aether / integration host).** Emits a signed, auditable event when a capable assistant session is granted or refreshes meaningful read access to one or more Aether repositories. A normal file fetch is not a separate trigger. Events include session/event ID, actor/model identity and capability tier, repository set, access scope, timestamp, and the exact observed repository HEAD SHAs. If the host cannot expose a trustworthy access event, that integration is explicitly marked unsupported; it must not infer access from unrelated activity.
2. **Background research coordinator (Aether).** Claims events asynchronously, independently of the user's foreground task. It coalesces duplicate events for the same session/repository snapshot, enforces cooldowns, concurrency and budget limits, and never blocks or changes the foreground task. It schedules a research run only when a new or materially changed snapshot merits analysis.
3. **Strong-model strategy researcher (external provider adapter).** Uses an explicitly configured, qualified strong model to inspect permitted repository state and recent Lab evidence. It identifies verified problems separately from hypotheses, compares prior injection outcomes, deduplicates proposals, and generates concrete, testable engineering tasks. Model identity, revision where available, prompt/policy version, tools, budget and source SHAs are recorded. Provider unavailability, insufficient capability, budget exhaustion or policy denial produces a visible deferred/failed state; it does not silently substitute a weaker model.
4. **Package validator and four-lane distributor (Aether).** Validates schema, provenance, source freshness, target assignment, dependency graph, content safety, novelty/overlap and quality thresholds. Each shared package is expanded into four independently traceable lanes: Genesis→twin_genesis, Genesis→twin_revers, Reverse→twin_genesis, Reverse→twin_revers. Both agents receive the same package and independently adapt each item to both twins. No shared internal evolution algorithm is imposed.
5. **Outcome and learning collector (Genesis / Reverse / Lab; coordinated by Aether).** Collects each agent's interpretation, execution state, candidate/test/evaluator references, measured deltas, rejection/failure reasons and rollback receipts. Lab independently evaluates outcomes. Verified lessons feed subsequent strategy selection; unverified claims never become positive learning signals.

Aether owns cross-project event orchestration, shared package contracts, dispatch receipts and the canonical roadmap. Genesis and Reverse own their independent package adapters, prioritization, implementation and execution mechanisms. Lab owns independent measurement and verdicts, not proposal generation, implementation, promotion or deployment. Aether-data may retain private operational evidence only under its existing access, retention and manifest rules; public packages must contain safe references/aggregates, never secrets or private payloads.

### Triggers and scheduling semantics

- **Primary access trigger:** a capable assistant session is granted repository access or loads/refreshes a meaningful repository snapshot for an Aether task. The event starts an asynchronous research request after the foreground interaction has been safely handed off; it does not wait for the user's task to finish.
- **Material-change trigger:** a repository HEAD, relevant project queue, CI/health state, Lab evaluation result or prior injection outcome changes materially since the last completed analysis. The coordinator may use this to refresh an already-open session's research context.
- **Manual trigger:** an explicit Owner request for a new package or targeted strategic analysis. This path remains available even when automatic event integration is unavailable.
- **Optional periodic safety-net trigger:** a configurable scheduled scan may detect missed access events or newly accumulated evidence. Its cadence and provider budget must be configured and recorded; no fixed interval is assumed by this roadmap.

Events are idempotent. Repeated file reads and duplicate webhook deliveries must not create duplicate research runs or duplicate packages. Coalesce by session + repository snapshot + analysis-policy version; apply a configurable cooldown and maximum concurrent runs. A new run is warranted when the snapshot/policy materially changes, the cooldown expires, or the Owner explicitly requests it. The coordinator must expose queued, running, completed, deferred, failed and cancelled states with reasons. Foreground work continues if SIIE is unavailable.

### Research and injection package contract

Before generating proposals, the researcher reads each target's current `AGENTS.md`, `NEXT.md`, relevant architecture/protocol documents, code, tests, workflows and exact-SHA CI/evaluation evidence. It also reviews previous injection packages and outcomes, including failed, rejected, regressive and inconclusive results. The Aether Roadmap supplies cross-project sequencing, not implementation-status evidence.

Each injection must preserve the existing strategic-injection schema: stable ID; target; observed problem; source-backed evidence with exact repository revisions; hypothesis; preferred technical design; credible alternative; bounded implementation steps; measurable acceptance/rejection criteria; tests/experiments; risks/constraints; dependencies; rollback; novelty/overlap; and model/source provenance. The manifest records event/session ID, package ID, preparation time, model/provider/revision, policy/prompt/tool versions, source repository HEAD SHAs, requested/delivered counts, target assignments, dependency graph, deduplication/quality review and evidence gaps.

The historical default of 100 proposals is a planning default only, not a mandatory quota or execution batch size. Quality takes precedence: emit fewer proposals when fewer meet the evidence and distinctness bar; never pad. For concepts relevant to both agents, provide independent target-specific designs or explain why adaptation is not appropriate. Shared package semantics do not imply shared algorithms or code.

### Intake, execution and state transitions

The lifecycle is:

`ACCESS_EVENT → RESEARCH_QUEUED → RESEARCHING → PACKAGE_VALIDATION → TARGET_ADAPTATION → DISPATCHED → AGENT_INTAKE → AGENT_PROCESSING → INDEPENDENT_EVALUATION → OUTCOME_RECORDED → LEARNING_INPUT`

Any stage may transition to `DEFERRED`, `FAILED_CLOSED`, `REJECTED` or `CANCELLED` with a durable reason and provenance. Package acceptance is not task acceptance; task intake is not implementation; candidate generation is not execution; a green workflow is not a capability gain. Genesis and Reverse process their own adapted tasks independently under their own gates. Lab evaluates exact candidates against pinned baselines. No proposal grants write access, candidate execution permission, live-source modification, deployment, release or self-evolution authority.

The mechanism must reuse and extend existing strategic-injection intake lanes rather than create parallel execution engines. Existing trial-only/twin-only boundaries, P0–P6/Stage gates, protected paths, resource ceilings, independent Critic/Evaluator requirements, rollback and explicit Owner authorization remain controlling. Self-evolution flags remain unchanged unless the Owner separately authorizes a future phase.

### Operational and effectiveness acceptance criteria

SIIE is operational only when all applicable criteria are demonstrated on exact source SHAs:

- **Trigger integrity:** access events are emitted for supported repository-access sessions, authenticated, deduplicated and bound to exact observed repository SHAs; duplicate reads/deliveries do not multiply jobs.
- **Background isolation:** the research job runs asynchronously; foreground tasks are neither blocked nor mutated by the worker; worker failure cannot corrupt or cancel foreground work.
- **Strong-model provenance:** every generated package identifies the actual provider/model/revision where available, policy version, source SHAs, budget and run ID. No silent fallback to a weaker model is permitted.
- **Freshness and grounding:** every factual problem claim links to current source/test/CI/Lab evidence or is explicitly labelled a hypothesis/unverified claim. Stale snapshots are rejected or re-researched.
- **Package quality:** schema validation, stable IDs, target correctness, meaningful distinctness, deduplication, evidence coverage, dependency validity and measurable acceptance/rejection criteria pass. Under-quota output is allowed; fabricated quota completion is not.
- **Safe distribution:** Genesis and Reverse receive only their independently adapted, validated packages through existing intake interfaces. Invalid, unsafe, stale or malformed packages are quarantined with reasons. No direct source-tree mutation occurs.
- **End-to-end traceability:** event → research run → package → item → target receipt → agent task/candidate → tests/CI → Lab verdict → final outcome is reproducible from immutable IDs, digests and exact SHAs.
- **Failure handling:** provider outage, rate limit, budget exhaustion, stale SHA, schema failure, duplicate event, partial dispatch, worker interruption and receiver rejection are covered by negative/failure-injection tests; retries are bounded and idempotent.
- **Privacy and least privilege:** the worker reads only authorized paths; secrets, credentials, private user data and protected evaluation assets are excluded from model prompts and public artifacts; Aether-data boundaries remain enforced.
- **Independent effectiveness:** Lab compares injection-derived candidates with pinned baselines and reports accepted improvements, regressions, failures, sample sizes, costs and uncertainty. A capability-gain claim requires reproducible positive results without breaching regression or safety floors; proposal count, workflow-green status or candidate-generation rate alone never demonstrates success.
- **No authority escalation:** tests prove SIIE cannot execute candidate code, write live agent source, change gates, promote/deploy, or enable self-evolution.

**Baseline assessment:** Protocol and manual package preparation are documented. Reverse has a serialized intake workflow that processes already-created package tasks and records append-only outcomes; its protocol explicitly says strong-model package preparation is manual and has no schedule or automatic model call. Genesis documents strategic injection handling and independent evolution boundaries, but current automatic strong-model research dispatch was not verified in this audit. Cross-project event capture, background orchestration, automatic package generation, reliable bidirectional dispatch and Lab-measured effectiveness remain **not verified**.

## 11. Ordered implementation sequence and dependencies

| Order | Milestone | Primary workstream | Depends on |
|---:|---|---|---|
| 1 | Confirm shared interfaces, schemas and traceability identifiers | Aether + all projects | Current shared specifications |
| 1a | Implement SIIE access-event adapter, background coordinator, strong-model research adapter, package validation/distribution and outcome collector (shadow/queue-only first) | Aether; Genesis + Reverse expose independent intake adapters; Lab validates | 1; existing strategic-injection contracts and project safety gates |
| 2 | Complete MR0 measured model registry | Genesis + Reverse; Lab validates | 1 |
| 3 | Complete MR1 capability-aware routing | Genesis + Reverse; Lab validates | 2 |
| 4 | Complete MR2 adaptive routing | Genesis + Reverse; Lab validates | 2, 3 |
| 5 | Complete MR3 fail-closed fallback | Genesis + Reverse; Lab validates | 2, 3 |
| 6 | Implement and verify seven roles independently in both platforms | Genesis + Reverse | 1, 2, 3, 5 |
| 7 | Complete real lifecycle and receiver-validated handoffs | Genesis + Reverse | 6 |
| 8 | Complete paired whole-agent benchmark and ECI calibration | Lab | 2–7 |
| 9 | Complete receiver-side validation and rollback proof in both directions | Genesis + Reverse; Lab verifies | 7, 8 |
| 10 | Complete evidence traceability enforcement | All projects; Lab independently audits | 1–9 |
| 11 | Complete cross-project integration and bidirectional qualification | All projects | 7–10 |
| 12 | Run full unit, contract, integration, end-to-end, negative, failure-injection, regression and security verification | All projects | 2–11 |
| 13 | Independently verify final evidence and publish milestone status | Lab + Aether | 12 |

Independent implementation work may proceed in parallel within a milestone. The dependency order governs acceptance, not a prohibition on useful preparatory work.

## 12. Verification and release gates

A milestone is accepted only when all applicable evidence exists for the exact source SHA:

- Unit and contract tests pass.
- Integration and end-to-end tests exercise real interfaces.
- Negative, failure-injection, regression and security tests pass.
- Required repository CI is green.
- Artifact and provenance digests verify.
- Lab independently reproduces the relevant evaluation.
- Known limitations and external prerequisites are explicit.
- No safety, privacy, authority or promotion gate was weakened.

The following remain separate and must not be conflated:
- Development implementation.
- Isolated candidate execution.
- Twin/receiver application.
- Independent evaluation and post-check.
- Live self-evolution or production promotion.

No roadmap milestone grants execution, publication, deployment or self-evolution authority. Existing project-specific gates and Owner decisions remain controlling.

## 13. Ecosystem adoption

After sufficient comparable evidence exists, the Owner may decide whether a mechanism or component should be adopted by the wider Aether ecosystem.

Adoption requires:
- A traceable source and exact revision.
- Independent evaluation and documented limitations.
- Receiver-side compatibility, security and regression validation.
- Explicit authorization from the relevant project authority and Owner.
- A rollback path and preserved provenance.

Selecting a stronger result for a particular task or evaluation does not terminate the other platform's independent research or establish a permanent winner. New mechanisms and alternative approaches remain eligible for future competition.

## 14. Project-local execution

Each project maintains its own `NEXT.md` using the shared structure defined by its project rules. It contains that project's current state, active packages, execution task detail, dependencies, blockers, acceptance evidence and next transition. The consolidated status view is maintained only in `AETHER_EXECUTION_REGISTER.json`. `NEXT.md` files link to the canonical JSON register and this Roadmap; they are not synchronized as byte-identical mirrors.

- Genesis retains its P0–P6 execution discipline in its root `NEXT.md`; no local roadmap or capability/status ledger is maintained.
- Reverse retains its package IDs, operational work and local engineering queue.
- Lab retains its evaluator, benchmark, evidence and continuity work.
- Each local queue references the milestone IDs in this roadmap and the consolidated register; it does not create a competing cross-project milestone/status list.

Changes to this roadmap originate in `ecooorg/Aether`. Project-local task changes originate in the owning project and do not create a competing copy of the cross-project roadmap.


## 15. Stable roadmap milestone identifiers

These identifiers are the canonical parent references used by the execution register. They are stable interfaces; changing their meaning requires an explicit Roadmap change and migration of affected register references.

| Milestone ID | Roadmap scope |
|---|---|
| `RM-GOVERNANCE` | Ecosystem governance, shared interfaces and canonical publication |
| `RM-ARCHIVE` | Private operational data, archive integrity and restore readiness |
| `RM-TRACEABILITY` | Requirement-to-implementation traceability and evidence integrity |
| `RM-MR0` | Measured model registry |
| `RM-MR1` | Capability-aware routing |
| `RM-MR2` | Adaptive routing optimization |
| `RM-MR3` | Fail-closed fallback and no-silent-downgrade |
| `RM-ROLES` | Seven-role execution model |
| `RM-LIFECYCLE` | Lifecycle orchestration and receiver-validated handoffs |
| `RM-WHOLE-AGENT` | Whole-agent evaluation and calibrated ECI |
| `RM-RECEIVER` | Receiver-side revalidation, transfer and rollback |
| `RM-INTEGRATION` | Cross-project integration, bidirectional qualification and continuity |
| `RM-SIIE` | Strategic Intelligence Injection Engine |
| `RM-VERIFICATION` | Exact-SHA verification, independent acceptance and release gates |
| `RM-ADOPTION` | Ecosystem adoption and bounded cross-project capability expansion |
