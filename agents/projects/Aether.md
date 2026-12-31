## Project rules — Aether

### Current program (Owner decisions, 2026-12-29 and 2026-12-31)

**The main work is one agent that improves itself toward the seven goals** ([Goals](https://github.com/ecooorg/Aether/blob/main/docs/GOALS.md), section 0), checked on the [islands](https://github.com/ecooorg/Aether/blob/main/docs/NEW_WORLD.md) of Aether_Lab. The stages are in the [development plan](https://github.com/ecooorg/Aether/blob/main/docs/DEVELOPMENT_PLAN.md), their state only in [`AETHER_PROGRESS.json`](https://github.com/ecooorg/Aether/blob/main/AETHER_PROGRESS.json); how the agent is built in [Agent architecture](https://github.com/ecooorg/Aether/blob/main/docs/AGENT_ARCHITECTURE.md); every idea with its number in [Ideas](https://github.com/ecooorg/Aether/blob/main/docs/IDEAS.md). Read goals and plan before planning any work.

This repository publishes the goals, the plan, the results and the rules, and holds the Control Center. The program of number sequences (champion in two halves, tournament, relays) was closed on 2026-12-29: its code is kept and checked, nothing in it is developed or restarted; its documents are in `ecooorg/Aether-data` under `archive/documentation-cleanup/2026-12-29/Aether/`. The stage with twin copies is closed and kept in `ecooorg/Aether-data` under `archive/twin-stage-2026-12-26/`. Do not restart any retired program or process.

### What a conversation works on (Owner decision, 31.12.2026)

After reading the documents, every conversation first looks at **Focus now** (the top of the Control Center; the same list opens section 2 of the handover),
tells the Owner which line it takes and why, and works on the first line. Effort is not spread evenly over the seven goals: the goal furthest from its bar
gets the new candidates and experiments, and each of them names the goal it is for. The other goals are only held; the replacement rule (plan, section 6)
already refuses a copy that is worse on one of them beyond chance. A first line that does not move after several rounds changes how it is attacked, not which
line is worked on. The list is made from measurements and never written by hand; if it is missing or older than a day, find out why before anything else.

### Handover between conversations (Owner decision, 29.12.2026)

An assistant starts with [the handover](https://github.com/ecooorg/Aether/blob/main/docs/HANDOVER.md); its section 3 says what is written where after each finished
piece of work, so that a conversation can be left at any moment. These documents are for AI assistants only.

## Repository role

`ecooorg/Aether` is the canonical publication and governance source for shared Aether ecosystem documentation. It is not a fourth research implementation, an evaluator, a runtime host or an operational data store. Lab holds the islands, their judge and the workshop of the agent; Genesis and Reverse are frozen; private Aether-data remains the operational data and archive repository.

## Canonical publication

- This repository is the sole canonical source for shared ecosystem strategy, shared governance contracts and cross-project normative documents.
- **One source for each thing.** The table in `docs/INDEX.md` names it. The state of every stage and step of all repositories is only in `AETHER_PROGRESS.json`; `AETHER_EXECUTION_REGISTER.md` and `AETHER_STATE.json` are made from it by `state.yml` and are never edited; the Control Center reads it. Do not create a second roadmap, register, task queue or status ledger, and do not write states into other documents.
- Shared normative documents published here are mirrored into the repositories that require local copies. A mirror is a distribution copy, never an independent source of authority.
- Changes to canonical shared documents originate here. A release is complete only after every required mirror is updated and verified against the canonical content.
- `agents/` is the canonical instruction source for all five repositories: `header-*.md`, the shared `core.md` and one file per repository under `agents/projects/`. Every `AGENTS.md`, this one included, is generated whole from those sources by `scripts/publish.py`; never edit a generated file. `NEXT.md` in the other repositories only points to `AETHER_PROGRESS.json`.

## Ecosystem architecture

- Lab is where the agent of the seven goals grows (`island/`) and where it is judged. World and judge are separate files from the learners; a learner is frozen in a commit before the islands of the judge are drawn, and is judged once.
- Genesis and Reverse are frozen: the originals of the earlier agents and the champion of number sequences.
- An idea becomes part of the agent only in the order of the [development plan](https://github.com/ecooorg/Aether/blob/main/docs/DEVELOPMENT_PLAN.md), section 3.

## Change and verification rules

- Read this file and inspect the current `main` state before changing canonical documents.
- `.github/workflows/publish-mirrors.yml` runs `scripts/publish.py`, the only publisher of generated `AGENTS.md` files, shared documents, the shared classifier and the mirror checker. Each mirror records them in `AETHER_SYNC_LOCK.json`. After editing `agents/`, run `python scripts/publish.py render`. The workflow requires the `AGENTS_SYNC_TOKEN` Actions secret with Contents read/write access to `Aether_Genesis`, `Aether_Reverse`, `Aether_Lab` and private `Aether-data`; without it, publication fails closed.
- `docs/SYNC_EVIDENCE.json` is written only by the `shared-docs-sync.yml` workflow. The private archive is verified separately by `data-archive-integrity.yml`.
- Keep repository-authored text and commit messages in English.
- After a change of `AETHER_PROGRESS.json` run `python scripts/render_execution_register.py`; a step is `done` or `dropped` only with a result in plain words and a link to its proof.
- `docs/INDEX.md` lists every document. A document that no longer holds is moved to private Aether-data under `archive/documentation-cleanup/<date>/<repository>/` in the change that makes it obsolete; its unique facts go into the document that stays.
- Never claim synchronization until all required mirrors have been checked byte-for-byte.
- Never copy private Aether-data contents, secrets, credentials, tokens or protected evaluation material into this public repository.
- Do not weaken or bypass security, evaluation, privacy or promotion gates.
- Keep this repository's existing GitHub Pages Control Center entry point and same-origin security boundary intact. Governance documentation must not expose diagnostics or private runtime data.
- Use one coherent commit per logical publication. Verify all repository checks that apply to the changed paths before reporting completion.

## Document boundaries

Which document answers which question, and which file is the only source of what, is told in one place: `docs/INDEX.md`. Normative rules are only in
`AGENTS.md`.

## Binding Gemini provider contract for Genesis and Reverse

- Both agents may call only `gemini-3.5-flash-lite` followed by `gemini-3.1-flash-lite`. Both normal and deep paths use this exact two-model cascade. No third model, hidden fallback, arbitrary environment override, or silent model substitution is permitted.
- Each agent must receive ten distinct Gemini API key values in the slots `GEMINI_API_KEY` and `GEMINI_API_KEY_1` through `GEMINI_API_KEY_9`. Missing or duplicate slots fail closed; never count duplicate values as separate projects.
- Rotate the key on every model attempt. Persist the next-key cursor across workflow runs with the agent's task receipt. The next attempt begins at the successor of the last used key, wrapping only after slot 10.
- Preserve sanitized Google provider status, quota metric/reason, retry delay, and input byte count. Never diagnose a bare HTTP 429 as a schema or model error when Google supplies a quota metric.
- Bound source context to 128 KiB and the complete Gemini prompt to 160 KiB. Do not raise these limits without measuring actual model token counts and validating the relevant per-model TPM ceiling.
- These provider constraints do not authorize candidate execution, mutation of live source trees, promotion, deployment, or changes to self-evolution authority.

## Goal and approach

In [Goals](https://github.com/ecooorg/Aether/blob/main/docs/GOALS.md): section 0 is the goal, sections 3 and 4 how it is checked.
