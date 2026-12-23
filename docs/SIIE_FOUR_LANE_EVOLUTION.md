# Four-lane twin evolution contract

## Canonical target model

`arena_target/` is a retired legacy target layout. It is not an active evolution
surface, must not receive new candidates or packages, and must not be recreated
by synchronization workflows. Historical records may mention it for provenance
only. The canonical isolated project copies are:

- `twin_genesis/` — pinned source snapshot of Aether_Genesis.
- `twin_revers/` — pinned source snapshot of Aether_Reverse.

Each agent must operate on both copies. Every shared strategic package is
expanded into four independent lanes:

| Executor | `twin_genesis/` | `twin_revers/` |
|---|---|---|
| Genesis | Genesis evolves its own copy | Genesis evolves Reverse's copy |
| Reverse | Reverse evolves Genesis's copy | Reverse evolves its own copy |

Thus the same injection is independently adapted and evaluated four times.
Agent identity never overrides target identity. The two agents retain their own
native generation, critique, validation and search mechanisms; no shared
evolution algorithm is imposed.

## Package fan-out and receipts

A package item is expanded to deterministic execution IDs:
`<package_id>:<executor>:<twin_name>:<task_id>`. Each lane records the exact
package digest, executor, twin manifest/source commit, parent tree digest,
candidate digest, tests, independent Lab verdict and rollback receipt.
Duplicate task IDs or unknown target values fail closed. A target-specific
item may be run only against its named twin; a `both` item is run against both.

The four-lane descriptor generator is `scripts/siie/target_matrix.py`; its
policy mirror is `config/siie-four-lane-matrix.json`. This creates work
descriptors only; it does not claim that the four execution/apply pipelines are
already wired end-to-end.

## Experiment freedom and hard safety boundary

Within either pinned twin, experiments may propose broad changes, including
multi-file and architectural changes. The receiver should support full-tree
candidate snapshots, additions, modifications, deletions and renames, subject
to path containment, symlink rejection, exact parent-manifest validation,
resource ceilings, immutable snapshots, atomic apply, full rollback and
independent testing in disposable sandboxes.

No candidate may write outside its selected twin. No candidate may access
secrets, alter external infrastructure, permissions, CI authority, evaluation
holdouts, deployment controls or production state. Candidate code is not run
on the trusted runner. All execution happens in isolated disposable sandboxes.

## Promotion and eventual self-improvement

The experiment's purpose is to establish whether the agents can reliably
improve both architectures while preserving correctness and security. Live
agent source trees remain immutable to this mechanism throughout the trial.

A future transition to self-source modification is a separate governance gate.
It requires repeated independently replicated quality gains, no critical
security/privacy regressions, reliable rollback and recovery, reproducible
provenance, adversarial evaluation, sustained soak/continuity evidence, and
explicit Owner authorization. Passing a single benchmark or one successful
candidate is insufficient. Until that gate is approved, all self-evolution
flags remain unchanged and false.
