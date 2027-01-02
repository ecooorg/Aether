# Versioning Standard

Status: normative. Effective transition baseline: 2026-12-24.

## Single source of truth

Each of the five repositories has exactly one current product-version source: the root `VERSION` file. It contains one SemVer 2.0.0 value and a trailing newline. Versions are independent per repository.

No other active file may store, declare, generate, or cache a duplicate current product version. If code, a package, a service, a report, or a workflow needs the current version, it must read the corresponding repository-root `VERSION` at runtime or build time. It must not read package manifests, lockfiles, source constants, Python module constants, release ledgers, tags, or documentation for the current version.

Package manifests and lockfiles remain only where required by their package manager. They must not define the product version. Historical version material is retained only in the private archive and must never be consulted by active code or automation.

## Adoption baselines

- Aether: 1.0.0
- Aether_Genesis: 1.0.0
- Aether_Reverse: 5.0.0
- Aether_Lab: 1.0.0
- Aether-data: 1.0.0

`Aether_Train` is built by another author (Owner, 1.1.2027) and is outside this standard; nothing is written there from here.

These owner-authorized baselines preserve continuity without rewriting historical commits or tags. Previous version records have been transferred to `ecooorg/Aether-data/archive/versioning-legacy/`.

## SemVer policy

Use `MAJOR.MINOR.PATCH`:
- MAJOR: incompatible public API, data contract, protocol, or supported behavior change.
- MINOR: backward-compatible capability or functionality addition.
- PATCH: backward-compatible bug fix or maintenance change that affects shipped behavior.
- Documentation-only, test-only, CI-only, and internal changes that do not alter shipped behavior do not require a version bump.
- The active repository standard accepts stable `MAJOR.MINOR.PATCH` values only. Pre-release identifiers and build metadata are not used in the current workflow.

## Change and release control

A version bump is a deliberate edit to the root `VERSION` file in the same commit as the change it describes. Automation validates; it never increments versions, infers bumps from commit messages or task completion, or rewrites secondary version carriers. A failed validation is a stop condition.

A matching `vMAJOR.MINOR.PATCH` Git tag or GitHub Release may be created only after CI passes and with explicit Owner authorization. No workflow creates tags/releases automatically. Release notes and CHANGELOG are generated only when explicitly requested by the Owner.

## Repository-specific packaging

- Aether: its ecosystem validator reads only the five root `VERSION` files.
- Aether_Genesis: Hatchling reads package build metadata directly from root `VERSION`; Python source contains no product-version constant.
- Aether_Reverse: `package.json` and `package-lock.json` remain npm manifests/lockfiles but omit the root product version. Runtime CLI/MCP code reads root `VERSION`. `npm run pack` creates a temporary staging manifest and lockfile with the value read from `VERSION`, then removes the staging directory; committed manifests remain version-free. The retired `src/core-version.ts` is archived.
- Aether_Lab: the root Python package metadata reads root `VERSION` directly. The ACE subpackage resolves its runtime/build version from the same root file. No source or README version carrier is maintained.
- Aether-data: root `VERSION` identifies the archive repository baseline, not a software release. It has no release workflow.

## Historical provenance

All superseded version records, release-cycle files, static package/source version carriers, and their provenance are retained under `ecooorg/Aether-data/archive/versioning-legacy/`. The archive is historical evidence only; active code, CI, package builds, and documentation must never consult it for the current version.

## Validation

Every code repository validates root `VERSION` syntax in CI. Validators also reject reintroduction of known duplicate current-version fields and retired version mechanisms. They are read-only. The Aether ecosystem validator checks the five root `VERSION` files and the repository-specific single-source contracts. It does not synchronize or repair version values.
