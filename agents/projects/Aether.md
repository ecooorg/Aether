## Project rules — Aether

### Current program (Owner decisions, 2026-12-29)

**The main work is the seven goals** in [Goals](https://github.com/ecooorg/Aether/blob/main/docs/GOALS.md), checked on the [islands](https://github.com/ecooorg/Aether/blob/main/docs/NEW_WORLD.md) of Aether_Lab. What is under way, next and waiting is in the [development plan](https://github.com/ecooorg/Aether/blob/main/docs/DEVELOPMENT_PLAN.md); how the agent is built in [Agent architecture](https://github.com/ecooorg/Aether/blob/main/docs/AGENT_ARCHITECTURE.md); every idea with its number in [Ideas](https://github.com/ecooorg/Aether/blob/main/docs/IDEAS.md). Read goals and plan before planning any work.

This repository publishes the goals, the plan, the results and the rules, and holds the Control Center. The program of number sequences (its [strategy](https://github.com/ecooorg/Aether/blob/main/docs/AGENT_DEVELOPMENT_STRATEGY.md), the champion in two halves, the tournament and the relays) was closed on 2026-12-29: its code is kept and checked, nothing in it is developed or restarted. The stage with twin copies is closed and kept in `ecooorg/Aether-data` under `archive/twin-stage-2026-12-26/`. Do not restart any retired program or process.

### Handover between conversations (Owner decision, 29.12.2026)

An assistant starts with [the handover](https://github.com/ecooorg/Aether/blob/main/docs/HANDOVER.md). After each significant step,
and always before ending its work, it adds an entry to `handover/LOG.md` in private `Aether-data` and rewrites what is no longer
true in `handover/NOTE.md`, in the same turn.

## Repository role

`ecooorg/Aether` is the canonical publication and governance source for shared Aether ecosystem documentation. It is not a fourth research implementation, an evaluator, a runtime host or an operational data store. Lab holds the islands, their judge and the workshop of the agent; Genesis and Reverse are frozen; private Aether-data remains the operational data and archive repository.

## Canonical publication

- This repository is the sole canonical source for shared ecosystem strategy, shared governance contracts and cross-project normative documents.
- `AETHER_DEVELOPMENT_ROADMAP.md` is maintained here as the canonical cross-project development sequence. It MUST NOT duplicate the missions, goals, architectural invariants or authority rules defined by the projects' `AGENTS.md` files.
- Shared normative documents published here are mirrored into the repositories that require local copies. A mirror is a distribution copy, never an independent source of authority.
- Changes to canonical shared documents originate here. A release is complete only after every required mirror is updated and verified against the canonical content.
- `agents/` is the canonical instruction source for all five repositories: `header-*.md`, the shared `core.md` and one file per repository under `agents/projects/`. Every `AGENTS.md`, this one included, is generated whole from those sources by `scripts/publish.py`; never edit a generated file. `NEXT.md` files remain project-specific, and this repository does not own the local execution queues of Genesis, Reverse or Lab.
- Do not create parallel roadmaps, alternate task queues, capability/status ledgers or competing canonical copies. The only strategic roadmap is `ecooorg/Aether/AETHER_DEVELOPMENT_ROADMAP.md`. The only canonical cross-project task/status register is `ecooorg/Aether/AETHER_EXECUTION_REGISTER.json`, maintained here. `AETHER_EXECUTION_REGISTER.md` is the generated, current owner-facing Markdown projection of the canonical JSON register. It is read-only and MUST NOT be edited independently. Project-root `NEXT.md` files remain the detailed local execution queues and source records for task decomposition and evidence; generated `execution-register.json` files are read-only project-scoped projections, never independent sources of truth. Project status proposals are submitted as JSON files under `.execution-register/updates/` and reconciled centrally.

## Ecosystem architecture

- Lab is where the agent of the seven goals grows (`island/`) and where it is judged. World and judge are separate files from the learners; a learner is frozen in a commit before the islands of the judge are drawn, and is judged once.
- Genesis and Reverse are frozen: the originals of the earlier agents and the champion of number sequences.
- An idea becomes part of the agent only in the order of the [development plan](https://github.com/ecooorg/Aether/blob/main/docs/DEVELOPMENT_PLAN.md), section 4.

## Change and verification rules

- Read this file and inspect the current `main` state before changing canonical documents.
- `.github/workflows/publish-mirrors.yml` runs `scripts/publish.py`, the only publisher of generated `AGENTS.md` files, shared documents, the shared classifier and the mirror checker. Each mirror records them in `AETHER_SYNC_LOCK.json`. After editing `agents/`, run `python scripts/publish.py render`. The workflow requires the `AGENTS_SYNC_TOKEN` Actions secret with Contents read/write access to `Aether_Genesis`, `Aether_Reverse`, `Aether_Lab` and private `Aether-data`; without it, publication fails closed.
- `docs/SYNC_EVIDENCE.json` is written only by the `shared-docs-sync.yml` workflow. The private archive is verified separately by `data-archive-integrity.yml`.
- Keep repository-authored text and commit messages in English.
- Preserve provenance: every generated register projection records the exact canonical commit SHA; every accepted status update records source repository, source SHA, proposal digest, successful exact-SHA workflow run and independent validation report where completion is requested.
- `.github/workflows/sync-execution-register.yml` runs `scripts/sync_execution_register.py` hourly and after canonical register changes. It reads project proposals from `.execution-register/updates/*.json`, validates source ownership and evidence, updates the canonical JSON only when checks pass, and publishes read-only local projections to Genesis, Reverse, Lab and private Aether-data. Aether-data receives only its infrastructure summary and never gains an execution queue.
- `completed` proposals require a successful GitHub Actions run on the exact source SHA on `main`, plus a digest-verified `accepted` independent validation report from a different repository. Invalid proposals fail closed and are retained as rejected intake receipts; they never change task status.
- `docs/INDEX.md` lists every document. A document that no longer holds is moved to private Aether-data under `archive/documentation-cleanup/<date>/<repository>/` in the change that makes it obsolete; its unique facts go into the document that stays.
- Never claim synchronization until all required mirrors have been checked byte-for-byte.
- Never copy private Aether-data contents, secrets, credentials, tokens or protected evaluation material into this public repository.
- Do not weaken or bypass security, evaluation, privacy or promotion gates.
- Keep this repository's existing GitHub Pages Control Center entry point and same-origin security boundary intact. Governance documentation must not expose diagnostics or private runtime data.
- Use one coherent commit per logical publication. Verify all repository checks that apply to the changed paths before reporting completion.

## Document boundaries

| Document | Authority |
|---|---|
| `AGENTS.md` | Generated canonical-publication repository rules and ecosystem-level document boundaries |
| `AETHER_DEVELOPMENT_ROADMAP.md` | Cross-project development sequence, milestones and dependencies |
| `docs/GOALS.md` | The seven goals and how each is checked; the top document |
| `docs/DEVELOPMENT_PLAN.md` | What is under way, next and waiting |
| `docs/AGENT_ARCHITECTURE.md`, `docs/IDEAS.md` | How the agent is built; every idea with its number |
| `docs/RESULTS.md` | What was built, measured and decided |
| `AETHER_PROGRESS.json` | State of every step with its proof; shown by the register and the Control Center |
| `control-center/goals.json` | Marks of the judged agents, copied from the judge of the island |
| `AETHER_SCOREBOARD.json` | Exams and rounds of number sequences, written only by `scoreboard.yml` |
| `docs/` shared normative documents | Canonical shared contracts and requirements |
| Project `AGENTS.md` | Project mission, architecture, authority, safety and local development rules |
| Project `NEXT.md` | Project-local execution queue and evidence-backed task status |
| `AETHER_EXECUTION_REGISTER.json` | Sole canonical cross-project task/status data source |
| Generated `execution-register.json` projections | Read-only project-scoped views with canonical revision provenance |
| `AETHER_EXECUTION_REGISTER.md` | Generated read-only owner-facing projection of the JSON register |

## Binding Gemini provider contract for Genesis and Reverse

- Both agents may call only `gemini-3.5-flash-lite` followed by `gemini-3.1-flash-lite`. Both normal and deep paths use this exact two-model cascade. No third model, hidden fallback, arbitrary environment override, or silent model substitution is permitted.
- Each agent must receive ten distinct Gemini API key values in the slots `GEMINI_API_KEY` and `GEMINI_API_KEY_1` through `GEMINI_API_KEY_9`. Missing or duplicate slots fail closed; never count duplicate values as separate projects.
- Rotate the key on every model attempt. Persist the next-key cursor across workflow runs with the agent's task receipt. The next attempt begins at the successor of the last used key, wrapping only after slot 10.
- Preserve sanitized Google provider status, quota metric/reason, retry delay, and input byte count. Never diagnose a bare HTTP 429 as a schema or model error when Google supplies a quota metric.
- Bound source context to 128 KiB and the complete Gemini prompt to 160 KiB. Do not raise these limits without measuring actual model token counts and validating the relevant per-model TPM ceiling.
- These provider constraints do not authorize candidate execution, mutation of live source trees, promotion, deployment, or changes to self-evolution authority.

## Goal and approach (Owner, 2026-12-25, updated 2026-12-26)

Aether is to develop initiative and motivation and through them ideas of its own, up to meaningful autonomy under the
Owner's control. While it is weak, outside models build mechanisms; such help is marked as
outside work, counted apart and shrinks as the agent's own results grow. The goal is to be reached frugally, by local
algorithms without huge language models inside. Before a new mechanism is built, open sources are checked for the best current
methods. The world, not a model, tells a right solution from a lucky one. Every mechanism stays only if it wins its own
comparison ([development plan](https://github.com/ecooorg/Aether/blob/main/docs/DEVELOPMENT_PLAN.md), section 4). When and how an outside model may be
asked is in [Operations](https://github.com/ecooorg/Aether/blob/main/docs/OPERATIONS.md), section 6.
