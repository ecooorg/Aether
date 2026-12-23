# Aether Ecosystem — Consolidated Execution Register

**Canonical location:** `ecooorg/Aether/AETHER_EXECUTION_REGISTER.md`  
**Snapshot date:** 2026-12-23  
**Register version:** 1.0.1  
**Companion strategy:** [AETHER_DEVELOPMENT_ROADMAP.md](AETHER_DEVELOPMENT_ROADMAP.md)

## 1. Purpose and authority

This is the single consolidated, human-readable task and status view for the Aether ecosystem. It brings together:
- cross-project development milestones from the canonical Aether Roadmap;
- actionable tasks from the Genesis, Reverse and Lab root `NEXT.md` execution queues;
- completed work that is explicitly checked off or described as implemented in the owning execution queue.

The register does not replace the Roadmap's strategic scope, project `AGENTS.md` authority boundaries, local `NEXT.md` task detail, source code, configuration, tests, workflows or exact-SHA CI evidence.

**Status authority:** this register is the one cross-project status view. Each owning `NEXT.md` remains the detailed execution record and evidence source. A status shown here is a summary of the latest available local package/task state, not proof by itself that code works.

## 2. Status definitions

| Status | Meaning |
|---|---|
| **выполнено** | The owning queue explicitly marks the task complete, or the implementation scope is explicitly recorded as implemented. This label does not imply broader package acceptance unless the acceptance criteria and exact-SHA evidence are also satisfied. |
| **в процессе** | Work has started, implementation exists partially, or verification/evidence needed to close the task is actively outstanding. |
| **в очереди** | Work has not started, is explicitly queued, or is blocked behind a prerequisite. |

No fourth status is used. Where implementation exists but verification is missing, the status remains **в процессе** or **в очереди**, never **выполнено**.

## 3. Cross-project milestones

The sequence and acceptance criteria are defined in the [canonical Roadmap](AETHER_DEVELOPMENT_ROADMAP.md). Statuses below summarize the Roadmap's baseline assessments and the project queues as of the snapshot date.

| ID | Milestone | Owning workstream(s) | Status | Current summary |
|---|---|---|---|---|
| EC-01 | Confirm shared interfaces, schemas and traceability identifiers | Aether + all projects | **в процессе** | Shared specifications and mirrors exist; end-to-end traceability enforcement is not complete. |
| MR0 | Complete measured model registry | Genesis + Reverse; Lab validates | **в процессе** | Registry contracts exist; independently measured, provenance-qualified profiles and cross-platform qualification remain outstanding. |
| MR1 | Complete capability-aware routing | Genesis + Reverse; Lab validates | **в процессе** | Routing contracts and partial adapters exist; live qualification against measured profiles is not established. |
| MR2 | Complete adaptive routing optimization | Genesis + Reverse; Lab validates | **в очереди** | Fully calibrated adaptive optimization is not verified; depends on MR0/MR1. |
| MR3 | Complete fail-closed fallback and no-silent-downgrade | Genesis + Reverse; Lab validates | **в процессе** | Fail-closed contracts exist; full negative and independent cross-platform acceptance evidence remains open. |
| EC-06 | Implement and independently verify seven roles | Genesis + Reverse; Lab validates | **в процессе** | Role contracts and partial adapters exist; distinct runtime responsibilities and independent verification remain open. |
| EC-07 | Complete real lifecycle and receiver-validated handoffs | Genesis + Reverse; Lab validates | **в процессе** | Partial lifecycle and digest-bound handoffs exist; full provider-backed cross-platform execution is unverified. |
| EC-08 | Complete paired whole-agent benchmark and ECI calibration | Lab | **в очереди** | Candidate-level evaluation exists; whole-agent adapters, paired runs and independent ECI calibration are not verified. |
| EC-09 | Complete receiver-side validation and rollback proof | Genesis + Reverse; Lab verifies | **в процессе** | Reverse records broader implementation; Genesis has remaining decision/rollback transitions; end-to-end acceptance remains open. |
| EC-10 | Complete evidence traceability enforcement | All projects; Lab audits | **в процессе** | Specifications and matrices exist; automated stale/missing/mismatched evidence enforcement is incomplete. |
| EC-11 | Complete cross-project integration and bidirectional qualification | All projects | **в процессе** | Target/receipt protocols and workflows exist; fresh accepted rounds, both-direction post-checks and 72-hour qualification remain outstanding. |
| EC-12 | Complete full verification on exact SHAs | All projects | **в очереди** | Full unit, contract, integration, end-to-end, negative, failure-injection, regression and security acceptance follows implementation milestones. |
| EC-13 | Independently verify final evidence and publish milestone status | Lab + Aether | **в очереди** | Final independent acceptance and ecosystem publication follow EC-12. |

## 4. Genesis — local execution tasks

**Source queue:** [Aether_Genesis/NEXT.md](https://github.com/ecooorg/Aether_Genesis/blob/main/NEXT.md)  
**Source snapshot SHA:** `fd42ba88075a61a80ecc982b65835343f2727c9d`

| ID | Task | Status |
|---|---|---|
| G1-01 | Extend Genesis EvolutionEngine to operate on complete project trees and isolated `arena_target/` copies. | **в процессе** |
| G1-02 | Use the same substantive generation, validation, evaluation/Critic, selection, application-gate, post-check and rollback pipeline for cross-evolution and future self-target mode. | **в процессе** |
| G1-03 | Preserve the independent Genesis mechanism; do not copy or merge Reverse's algorithm. | **в процессе** |
| G1-04 | Keep trial writes confined to Owner-authorized isolated targets; never mutate live core or `main`. | **в процессе** |
| G1-05 | Prove failure handling, digest binding, rollback and receiver-side evidence with focused tests. | **в процессе** |
| G2-01 | Complete receiver-validation states and receipt-backed rollback behavior missing from `transfer_validation.py`. | **в процессе** |
| G2-02 | Keep model profiles provenance-bound; do not claim provider routing or MR2 optimization before independent measurements and live adapter tests. | **в процессе** |
| G2-03 | Keep experiment-queue semantics, replay and evidence integrity aligned with implementation and tests. | **в процессе** |
| G2-04 | Add signed checkpoints anchored in independently controlled storage. | **в процессе** |
| G2-05 | Provide a separately operated evaluator and independently controlled confidential benchmark corpus. | **в процессе** |
| G2-06 | Run adversarial container-escape tests against the hostile-candidate threat model. | **в процессе** |
| G2-07 | Run physical host power-loss and daemon-loss drills and restore onto a separate clean machine. | **в процессе** |
| G2-08 | Complete an independent AI security audit and a separate second-model critique with exact commit, worker image and evidence. | **в процессе** |
| G2-09 | Keep optional canary integration blocked until exact-SHA assurance gates pass and separate Owner authorization is granted. | **в процессе** |
| G3-01 | Complete applicable unit, integration, negative, failure-injection and regression tests for G1/G2 increments. | **в процессе** |
| G3-02 | Complete Ruff, mypy, pytest coverage, English-artifact checks and required CI on the final SHA. | **в процессе** |
| G3-03 | Obtain independent AI security audit and second-model critique before any Stage B authorization request. | **в очереди** |
| G3-04 | Keep the automated Stage B gate fail-closed; require exact-commit/worker-image GO evidence and separate Owner authorization. | **в процессе** |

**Package-level interpretation:** G1 is active; G2 is partial with external assurance prerequisites open; G3 verification is partial. Stage B remains NO-GO. No entry authorizes candidate execution, canary integration or self-evolution.

## 5. Reverse — local execution tasks

**Source queue:** [Aether_Reverse/NEXT.md](https://github.com/ecooorg/Aether_Reverse/blob/main/NEXT.md)  
**Source snapshot SHA:** `376be39fbe59b735b0036401d3a9f6138459fc5c`

| ID | Task | Status |
|---|---|---|
| A-01 | Route both private Lab ledger readers through mounted `AETHER_LAB_LEDGER_DIR`; fail closed on missing store, path escape and read errors. | **выполнено** |
| A-02 | Use existing `ECOOORG_DATA_TOKEN` for sparse, read-only checkout in submission and pulse workflows. | **выполнено** |
| A-03 | Cover private path resolution, permission denial, missing records, path/symlink escape and fail-closed behavior with regression tests. | **выполнено** |
| A-04 | Use isolated `arena_target/` copies for Genesis/Reverse receiver sync and rollback workflows; align Lab paths. | **выполнено** |
| A-05 | Bind Lab result and post-check reports to exact evaluator revision/version and avoid target-tree digest self-reference. | **выполнено** |
| A-06 | Bind `APPLIED.json` to exact patch/result/baseline/result-tree digests and round/evaluator provenance; fail closed on missing provenance or unsafe patch names. | **выполнено** |
| A-07 | Attach independent Lab post-check report and digest to receiver receipts; verify receipt chains and provenance. | **выполнено** |
| A-08 | Enforce the authorized 500 MiB Aether-data source-payload ceiling in writers, source-tree guards and configs. | **выполнено** |
| A-09 | Run and record full restore rehearsal for Lab/ACE ledgers, Reverse memory, manifests and evidence-chain checkpoints. | **в процессе** |
| A-10 | Resolve the 13/32 Health Check problems, including workflow freshness and ledger/ACE continuity. | **в очереди** |
| A-11 | Repair Arena/continuity monitor failures and complete a continuous 72-hour observation window. | **в очереди** |
| CG-09 | Implement deterministic E4 evidence producer in shadow-only mode, without publication or execution authority. | **выполнено** |
| CG-13 | Enforce host-side TypeScript `tsc --noEmit` before sandbox execution with bounded diagnostics repair; exact CI verification remains pending. | **в процессе** |
| EV-02 | Verify admission-prefilter forecast integration with implementation and test evidence. | **в очереди** |
| EV-03 | Verify E4-measurable target filtering with implementation and test evidence. | **в очереди** |
| EV-06 | Verify candidate process/quality evidence attribution. | **в очереди** |
| EV-07 | Verify deterministic operation-count evidence. | **в очереди** |
| EV-08 | Verify E4 baseline operation attribution and candidate filtering. | **в очереди** |
| A-12 | Regenerate the Lab evaluation report against current Lab code and current evidence; do not reuse stale reports. | **в очереди** |
| A-13 | Add agent-level capability evaluation, routing coverage, no-silent-downgrade checks and calibrated ECI. | **в очереди** |
| A-14 | Add cross-agent knowledge-transfer validation with provenance-bound inputs, destination verification and rollback evidence. | **в очереди** |
| A-15 | Complete lifecycle integration and fair capability comparison, updating requirements only on code and exact-SHA test evidence. | **в очереди** |

**Package-level interpretation:** Package 1 is accepted; Package 2 is implemented in part but fresh accepted-round and both-direction post-check evidence remain open; Package 3 restore rehearsal is open; Packages 4–6 remain queued behind dependencies. Both self-evolution flags remain false and `qualified_72h=false`.

## 6. Lab — local execution tasks

**Source queue:** [Aether_Lab/NEXT.md](https://github.com/ecooorg/Aether_Lab/blob/main/NEXT.md)  
**Source snapshot SHA:** `79962dc73765eab8f9f39b9ca13ebfe5614a9135`

| ID | Task | Status |
|---|---|---|
| L1-01 | Implement whole-agent runtime adapters for both complete agents. | **в процессе** |
| L1-02 | Execute reproducible paired benchmarks across all 20 capability categories with identical inputs, budgets, tools, evaluator and baselines. | **в процессе** |
| L1-03 | Calibrate ECI only after minimum independent sample and validation requirements are met. | **в процессе** |
| L1-04 | Publish category/aggregate scores, process/result scoring, sample sizes, baselines, methodology, confidence intervals and limitations. | **в процессе** |
| L1-05 | Keep ECI unavailable when calibration evidence is missing, stale, mixed-baseline or invalid. | **в процессе** |
| L2-01 | Independently validate MR0–MR3 registry, routing, adaptive optimization and no-silent-downgrade in both platforms. | **в очереди** |
| L2-02 | Verify seven role contracts, permissions and distinct runtime responsibilities in Genesis and Reverse. | **в очереди** |
| L2-03 | Exercise the real eight-stage lifecycle across the two platforms. | **в очереди** |
| L2-04 | Verify receiver-validated handoffs, rejection/rework, timeouts, retries and fail-closed behavior through real interfaces. | **в очереди** |
| L3-01 | Independently validate patches, knowledge, hypotheses, artifacts and research results at the receiving platform. | **в процессе** |
| L3-02 | Verify source identity/revision, digest, schema, compatibility, dependencies, baseline/environment, semantics, security, tests, evaluator evidence and rollback. | **в процессе** |
| L3-03 | Verify ACCEPTED, ACCEPTED_WITH_LIMITATIONS, REJECTED, NEEDS_REVIEW and receipt-backed ROLLED_BACK decisions. | **в процессе** |
| L3-04 | Add negative tests for corruption, stale baseline, source substitution, incompatible schema, malicious artifacts, false claims, conflicts, failed tests and rollback. | **в процессе** |
| L4-01 | Enforce the full Requirement → Design → Implementation → Test → CI → exact SHA → Artifact → Independent Validation → Final Status chain. | **в процессе** |
| L4-02 | Detect missing, stale, mismatched, corrupted and fabricated evidence. | **в процессе** |
| L4-03 | Bind evidence to repository, exact SHA, requirement/component IDs, artifact digest, test/CI IDs, provenance, timestamp, result and independent validation. | **в процессе** |
| L4-04 | Prevent DONE without implementation, passing exact-SHA checks and required independent evidence. | **в процессе** |
| L5-01 | Complete fresh exact-SHA verification for both Arena directions. | **в процессе** |
| L5-02 | Require accepted results, receiver post-check receipts and matching target/result digests in both directions. | **в процессе** |
| L5-03 | Run uninterrupted 72-hour GREEN monitor interval. | **в процессе** |
| L5-04 | Keep `qualified_72h=false` until the full evidence window is independently verified. | **в процессе** |
| L6-01 | Improve predictive planning on a held-out task family with separate-seed calibration and evaluation. | **в очереди** |
| L6-02 | Measure cumulative improvement from prior experience across consecutive real-ledger runs on a new held-out task family. | **в очереди** |
| L6-03 | Run and retain ACE failure-recovery drills, including interrupted experiment/finalization and ledger recovery. | **в очереди** |
| L6-04 | Complete read-only Reverse reuse-boundary comparison for prediction, planning and evidence interfaces. | **в очереди** |
| L6-05 | Only after independently demonstrated cumulative held-out improvement, define a read-only export format and risk assessment; production integration requires separate Owner decision. | **в очереди** |

**Package-level interpretation:** L1 is partial; L2 remains unverified end to end; L3 has contracts/protocols but incomplete acceptance; L4 enforcement is incomplete; L5 has verifier/workflows but lacks fresh accepted evidence and uninterrupted qualification; L6 is ACE-specific queued research. Lab retains no promotion authority.

## 7. Aether and Aether-data repository responsibilities

| Repository | Active execution tasks in this register | Status |
|---|---|---|
| `ecooorg/Aether` | Maintain the canonical Roadmap, this consolidated register, shared normative specifications, mirror integrity and publication evidence. | **в процессе** |
| `ecooorg/Aether-data` | Retain private operational data and historical archives; maintain manifests, access boundaries and provenance. It is not an execution host and has no independent project task queue. | **в процессе** |

Aether publication work is governance/documentation maintenance, not a runtime research workstream. Aether-data's archive and branch snapshots are historical/non-authoritative and must not be treated as live task queues.

## 8. Current portfolio summary

| Status | Count |
|---|---:|
| **выполнено** | 9 |
| **в процессе** | 39 |
| **в очереди** | 29 |
| **Total register entries** | 77 |

Counts include cross-project milestones and local task rows. They are inventory counts, not completion percentages; milestones and their decomposed tasks overlap by design.

## 9. Update protocol

1. When a project adds, removes, splits, merges or materially re-scopes a task, update its root `NEXT.md` first.
2. Refresh this register in the same logical change or immediately after it; preserve task IDs where possible.
3. Mark a task **выполнено** only when the owning queue records completion and the relevant implementation/tests/evidence support that claim.
4. A green CI run on an older SHA does not close a task on a newer SHA.
5. Do not mark a package or cross-project milestone complete merely because its individual tasks are checked; evaluate the milestone's complete acceptance criteria.
6. Never weaken project-specific security, execution, privacy, evaluation or Owner-authorization gates to improve status.
7. Aether remains the only publisher of this cross-project register. Project queues link here; they do not maintain a second ecosystem-wide roll-up.

## 10. Source revisions used for this snapshot

| Source | Commit / blob SHA |
|---|---|
| Aether Roadmap | `4dd2915e31cb70d4c9bdff0b8e267239fc25c757` |
| Aether Genesis NEXT.md | `1f0fffc1255bff53103b3024ff3a1ea67506bf6a` (blob SHA) |
| Aether Reverse NEXT.md | `fc0809e28b29511e91e0aa804869e2893c353c92` (blob SHA) |
| Aether Lab NEXT.md | `79962dc73765eab8f9f39b9ca13ebfe5614a9135` (blob SHA) |

**Freshness warning:** this register is a dated snapshot, refreshed on 2026-12-23 against the current Genesis, Reverse and Lab root queues. Before acting on any task, inspect the owning repository's current `main`, local queue, implementation and exact-SHA checks. A snapshot is not a substitute for live verification.
