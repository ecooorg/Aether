# Aether Development Roadmap

**Document version:** 1.0.0  
**Baseline date:** 2026-12-23  
**Status:** Initial cross-project execution baseline

## 1. Document contract

This document defines the ordered development milestones and cross-project dependencies for the Aether self-improvement system. The consolidated task inventory and three-state status view is maintained separately in [`AETHER_EXECUTION_REGISTER.md`](AETHER_EXECUTION_REGISTER.md).

It does not redefine ecosystem goals, project missions, architecture, safety rules or authority. Those are normative in the relevant project `AGENTS.md` files and the shared specifications published from this repository.

It is not itself an operational task queue. The central `AETHER_EXECUTION_REGISTER.md` aggregates the cross-project milestones and all current project task entries into one status view. Project-specific task decomposition, package IDs, blockers, checkboxes and exact-SHA evidence remain detailed in the owning project-root `NEXT.md`; these files are execution records, not competing cross-project status registers. No other project may create a second consolidated register, roadmap or independent capability/status ledger.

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

Project `NEXT.md` files contain actionable task detail and exact evidence; `AETHER_EXECUTION_REGISTER.md` provides the consolidated three-state status view and is refreshed whenever a task is added, removed, completed, reopened or materially re-scoped. Update this roadmap only when cross-project milestone scope, order, dependency or acceptance criteria change, or when a milestone's overall status changes on verified evidence.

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

## 11. Ordered implementation sequence and dependencies

| Order | Milestone | Primary workstream | Depends on |
|---:|---|---|---|
| 1 | Confirm shared interfaces, schemas and traceability identifiers | Aether + all projects | Current shared specifications |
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

Each project maintains its own `NEXT.md` using the shared structure defined by its project rules. It contains that project's current state, active packages, execution task detail, dependencies, blockers, acceptance evidence and next transition. The consolidated status view is maintained only in `AETHER_EXECUTION_REGISTER.md`.

- Genesis retains its P0–P6 execution discipline in its root `NEXT.md`; no local roadmap or capability/status ledger is maintained.
- Reverse retains its package IDs, operational work and local engineering queue.
- Lab retains its evaluator, benchmark, evidence and continuity work.
- Each local queue references the milestone IDs in this roadmap and the consolidated register; it does not create a competing cross-project milestone/status list.

Changes to this roadmap originate in `ecooorg/Aether`. Project-local task changes originate in the owning project and do not create a competing copy of the cross-project roadmap.
