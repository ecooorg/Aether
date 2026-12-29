# Agent map: what every part is for and where it goes

> **Closed line (29.12.2026).** This describes the parts of the closed line of number sequences. Its code is kept and checked, not developed. The work is in the
> [plan](DEVELOPMENT_PLAN.md).

**Topic owner:** this document. **Question it answers:** which old and new parts exist, what each is for in the new
architecture, and what happens to it next. Numbers are in [Results](RESULTS.md), the order of work in the
[development plan](DEVELOPMENT_PLAN.md). The per-module list is
[`register.json`](https://github.com/ecooorg/Aether_Lab/blob/main/tournament/register.json) of Aether_Lab, checked by a test.

## 1. The picture in short

The champion (two halves, Genesis and Reverse) serves as the yardstick and, since 29.12.2026, takes in proven parts through challengers: 171 right answers on 2,000 unseen
sequences. The new agent is not assembled yet. It exists as separate organs, each proven or not in the tournament on the same
bench. The best assembled piece is `team2` (113 right). Parts that passed on their own have not yet been tried together.

## 2. Organs of the new agent

| Organ | What it does | Goal part | Passed | In trial or rework | Did not pass | Next |
| --- | --- | --- | --- | --- | --- | --- |
| Memory | Keeps what was useful, forgets the rest, keeps growing | 1 | `library`, `thinner` (bases under it: `renewer`, `pruner`, `orchard`) | `granary` 1.2, 3 and 5 million: the bigger two die over time or memory | `breeding` | Make the big bases live, then compare sizes |
| Ways of solving | Different methods of finding a program | 1 | `laws`, `repair`, `archive`, `descent`, `lists` (`network` under `chooser`) | - | `rules`, `language`, `analogy`, `neighbours`, `networks`, `rewrite`, `double`, `compose` | Stay as members of the team |
| Team | Many ways on one shared memory | 1 | `team2` (`team` under it) | - | `team3`, `team4` | The frame into which the other organs are put |
| Self-knowledge | Says beforehand what it can solve and what to claim | 2 | `knower`, `kin` (best) | `doubter` (rework) | `relatives` | `kin` steers goals or effort: a new, registered trial |
| Own goals | Chooses its work without being asked | 3 | `chooser` (one world), `gardener` | `seeker` in the first relay; `gardener` in the second relay | `play`, `aimer`, `sifter`, `frontier` | The relays decide whether growth goes on |
| Book of decisions | In this situation do that | 1 and 3 | `handbook` | `advised`, `tutored` | - | First candidate for the champion's challenger |
| Second world | Chooses experiments on devices | 1 | `experimenter` | - | - | Kept until a second world is needed (phase 6) |
| Staying alive | Runs for days without the Owner | 3 | - | Relays (`relay.yml`) | - | Start by itself from inside is not possible: an outside clock starts it |

`chance` and `listing` are controls; `common` is shared code.

## 3. Rules that keep it in order

1. No new prototype without an entry in the register saying which organ it serves and what it is for.
2. A part that did not pass is moved to the archive (`archived` in the register), or goes to `rework` with what has to change
   written in its entry. A new try of an archived idea is a new entry.
3. A status changes only with a recorded outcome, by the rule fixed before the run.
4. A passed part enters the new agent only after it is tried **inside the team**, against the team without it.

## 4. Old parts

| Part | Where | What it is for now | State |
| --- | --- | --- | --- |
| Champion: Genesis version 7, Reverse version 2 | `champion/` in both | Yardstick | Paused; code and memory stay |
| World: language, packs, checker, sessions, comparisons | Lab `world/` | The judge of everything | In use |
| Tournament bench | Lab `tournament/` | Where organs are tried | In use |
| Frozen original agents | Genesis and Reverse outside `champion/` | Store of ready parts | Frozen |
| Retired research rounds, Arena, ACE | Private `Aether-data`, `archive/retired-code/` | None | Archived 2026-12-29 with their tests |
| Closed prototypes | Same place; their entries stay in the register | So that an idea is not tried again unknowingly | Archived 2026-12-29 |
| Own network and outside adviser | `Aether_Train` | A network may return as a way of solving | Adviser stopped; own network paused; network for language 3 finished, its proposer did not pass |

## 5. Lines of development, in order

**Since 29.12.2026 these lines are a side line and are not continued** beyond what already runs; the main work is in
[Goals](GOALS.md). They are kept as the record of where the line stood.

1. **Champion:** proven parts enter through challengers, one at a time, and only after their ceiling is measured. Checked
   on 29.12.2026: the book of decisions and a library chosen by use have next to no ceiling in the champion
   ([results](RESULTS.md)). Next: count how many unseen rows the best prototypes solve that the champion does not.
2. Read the running relays and make the big bases live.
3. **Assemble the new agent:** `team2`, then add one organ at a time (`thinner` forgetting, `kin` forecast, `gardener` goals),
   each against the team without it.
4. Let `kin` choose where effort goes: the forecast is good but has never yet steered work with success.
5. Round 2 and the final on an unread exam set, then the decision whether the new agent replaces the champion.
