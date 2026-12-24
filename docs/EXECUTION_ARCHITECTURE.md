# Aether Execution Architecture

**Status:** Canonical architecture  
**Owner:** `ecooorg/Aether`  
**Applies to:** Aether, Aether_Genesis, Aether_Reverse, Aether_Lab and Aether-data

## 1. Sources of truth

| Artifact | Authority | Scope |
|---|---|---|
| `AGENTS.md` | Normative rules | Authority, safety, project boundaries and operating rules |
| `AETHER_DEVELOPMENT_ROADMAP.md` | Strategic plan | Ecosystem milestones, order, dependencies and acceptance criteria |
| `AETHER_EXECUTION_REGISTER.json` | Canonical coordination ledger | Stable task IDs, owners, participating projects, statuses, dependencies and evidence |
| Project-root `NEXT.md` | Local execution plan | Project-owned packages, actionable work, local blockers and next transition |
| CI and evidence artifacts | Verification sources | Exact-SHA proof; never replaced by copied status text |

No artifact may silently assume another artifact's authority. A roadmap milestone is not a task queue; a local queue is not a second ecosystem register; a register status is not proof without evidence.

## 2. Ownership and publication

- The Roadmap and JSON register are edited only in Aether on `main`.
- Genesis, Reverse and Lab own their respective `NEXT.md` files on their own `main` branches.
- Aether-data is an archive and operational-data repository, not an execution host; it has no independent `NEXT.md`.
- The Roadmap is referenced by URL and is not copied into the other repositories.
- Local NEXT files are not mirrored or overwritten by Aether.
- The historical `AETHER_EXECUTION_REGISTER.md` is audit-only. The JSON file is the only live register.

## 3. Traceability contract

Every coordinated item must have a stable register ID and an owner. Project-owned work must identify its owning repository and local queue/package reference. Cross-project work must list all participating repositories and its parent roadmap milestone(s). Dependencies use register IDs, not titles or row numbers.

The register's `traceability` metadata declares these rules. Every coordinated item carries a non-empty `roadmap_milestones` array using stable `RM-*` identifiers defined in Roadmap section 15. Each project-owned item also carries a `local_queue` object; Aether governance and Aether-data archive items use `null`. Each item carries:
- `roadmap_milestones`: stable milestone identifiers from the Roadmap;
- `local_queue`: `{ repository, path, package }` identifying the owning local execution record;
- `evidence`: exact-SHA, CI, test, artifact or independent-review references.

Do not infer a completed state from a checkbox, prose summary, successful workflow unrelated to the exact SHA, or a mirrored document.

## 4. Status lifecycle

Allowed statuses are `queued`, `in_progress`, `blocked`, `review_required` and `completed`. Reopening is represented by changing a completed item back to `in_progress` and preserving its history in the update/audit record.

A project may propose a status change and submit evidence. Only the canonical register update process accepts the change. A local task's completion never automatically completes its parent milestone. Parent milestone acceptance requires every mandatory child and independent acceptance condition in the Roadmap.

Historical baseline statuses remain historical until revalidated. Missing evidence is not positive evidence and must not be fabricated to make the ledger appear current.

## 5. Synchronization and validation

Synchronization is intentionally asymmetric:
1. Aether publishes canonical Roadmap and register changes.
2. Each project maintains its own NEXT and reports changes/evidence through a structured proposal.
3. Aether validates IDs, ownership, dependencies, exact-SHA evidence and required independent checks before changing canonical status.
4. A validation workflow checks the cross-repository contracts and stale/broken references.

This workflow validates the architecture and links; it does not auto-accept status proposals or rewrite local execution queues.

## 6. Conflict resolution

- Roadmap scope/order/acceptance conflicts: resolve in Aether's canonical Roadmap.
- Task status/evidence/dependency conflicts: resolve in the canonical JSON register.
- Local ordering, package detail and local blockers: resolve in the owning repository's NEXT.
- Project authority/safety conflicts: resolve under canonical AGENTS rules; this architecture cannot override them.

When sources disagree, do not choose the more optimistic status. Keep the canonical status conservative and record the discrepancy for reconciliation.
