# Versioning Standard

Status: normative. Effective transition baseline: 2026-12-24.

## Canonical version source
Each repository's root `VERSION` file is the sole source of its current repository version. It contains exactly one SemVer 2.0.0 version string and a trailing newline. Versions are independent per repository.

## Initial transition baselines
- Aether: 1.0.0
- Aether_Genesis: 1.0.0
- Aether_Reverse: 5.0.0
- Aether_Lab: 1.0.0
- Aether-data: 1.0.0

These are owner-authorized adoption baselines, not claims that historical versions complied with SemVer. All pre-adoption version records, commits, and tags remain historical and must not be rewritten. The adoption commit is the start of normative SemVer management.

## SemVer policy
Use MAJOR.MINOR.PATCH:
- MAJOR: incompatible public API, data contract, protocol, or supported behavior change.
- MINOR: backward-compatible capability or functionality addition.
- PATCH: backward-compatible bug fix or maintenance change that affects shipped behavior.
- Documentation-only, test-only, CI-only, and internal changes that do not alter shipped behavior do not require a version bump.
- Pre-release identifiers are permitted only when intentionally preparing a pre-release (for example, 1.2.0-rc.1).

For 0.x historical versions, old bump behavior is not reinterpreted. New baselines above are the explicit transition point.

## Change and release control
A version bump must be deliberate and recorded in the same commit as the change it describes. Automation validates; it does not infer or increment versions from commit messages, task completion, dates, or every commit. A release/tag is a separate owner-authorized action. No workflow may create or publish releases or tags automatically. Release notes/CHANGELOG are generated only when explicitly requested by the Owner.

## Derived metadata
Files such as package.json, package-lock.json, server.json, source constants, Python package metadata, and VERSION_CYCLES.json are derived compatibility metadata or historical records. They must agree with root VERSION where they expose the current project version. They are never independent sources of truth. A project-specific validator must enumerate every such location.

## Git provenance
The adoption commit records the baseline in VERSION. A matching `vMAJOR.MINOR.PATCH` Git tag may be created only after CI passes and only with explicit Owner authorization. Historical tags are not rewritten or fabricated.

## Aether-data
Aether-data is an archive/data repository. Its owner-requested VERSION is an archive repository baseline, not a software release. Do not add release workflows or GitHub Releases there.

## Validation
Every code repository must validate VERSION syntax and all known derived version fields in CI. Validation must fail on missing, malformed, divergent, or regressed versions. A validator must not modify files. Updating derived metadata is an explicit change, followed by validation.

## Historical continuity
The canonical `VERSION_HISTORY.json` records each repository's SemVer adoption baseline and the last known legacy version where one existed. It is migration provenance only; it must never be used as a current-version source or rewritten when versions advance. Genesis also retains its complete legacy cycle history in `VERSION_CYCLES.json`.

## Repository-specific workflow
- Aether: change only root `VERSION`; the ecosystem validator checks all five repositories.
- Aether_Genesis: update `VERSION_CYCLE` with a unique cycle ID and explicit bump. Its verified workflow updates root `VERSION`, package metadata, and `VERSION_CYCLES.json`. It never creates tags/releases.
- Aether_Reverse: root `VERSION` is canonical; update `package.json`, `package-lock.json` (both root and root package), `server.json`, and `src/core-version.ts` in the same commit. The local validator blocks drift.
- Aether_Lab: root `VERSION` is canonical; update `polygon.__version__` in the same commit. The Lab package metadata is dynamically read from that attribute.
- Aether-data: root `VERSION` records the archive repository baseline only. It has no release workflow and remains excluded from code CI; the Aether cross-repository validator checks its value.

A version change must be deliberate. The validator is read-only: it never repairs mismatches silently. A failed check is a stop condition, not a reason to weaken or skip validation.
