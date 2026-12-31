# Leading agents

Written for the assistant that develops the next ones: who is nearest the seven goals, what each is made of, where it fails and what to try.
State of the night of 31.12.2026. Places and scores over all lives are in [the rating](AGENT_RATING.md) (made by a program); every series behind the
numbers here is told in [Ideas](IDEAS.md), and its seeds are in [the plan](DEVELOPMENT_PLAN.md), section 3. **No agent holds all goals.**

## How an agent is built and run

An agent is a learner and its switches, written `learner.switch+switch`: `ideas.*` is `island/ideas.py` of the Lab (the third learner with
switches), `finder.*` is `island/finder.py` (the same, and it finds places it was not told of). What each switch does is in the docstrings at the top
of those files; names are in `NAMES` of `island/rating.py`. The code of every agent ever lived is these files; a switch is off unless named, so
an old agent is rebuilt by its string (the code of a switch may have changed since: compare only lives of one series).

- One series: `island.yml` with `--learners A,B --lives random.none,learner.none,forgetful.none,aimless.none,rote.none,learner.body,learner.rule,learner.harm,unkept.harm --seeds a-b` (nine arms are enough for every mark).
- Islands held, agent by agent: `python -m island.report <lives.json ...>`. Pass or fail by the rule: `python -m island.judge`.
- Never tried seeds only; a winner is asked again on at least 32 fresh islands before it is believed.

## The candidates

| Name | Learner string | Marks held (of 8) on its full series |
| --- | --- | --- |
| **Mizar** | `ideas.hard+hindsight+hunger+out+rested+barren+kin+letter+stirred` | 4: ranking, changed body, curiosity, discovery (1901 to 1924) |
| (finder cross) | `finder.hard+hindsight+hunger+out+rested+eclipse+barren+stirred+diary` | 3: changed body, curiosity, discovery |
| (initiative best) | `ideas.hard+hindsight+hunger+out+rested+letter+eclipse+lone+barren+stirred+tuner` | 2: changed body, discovery |
| Vega | `finder.barren+births+diary+habit+hard+hindsight+hunger+out+recheck+revise+stirred+unstuck` | 3: changed body, curiosity, discovery (1601 to 1616) |
| Sirius | `finder.barren+diary+glance+hard+hindsight+hunger+inquest+out+recheck+rested+silence+stirred+unstuck` | 2: changed body, discovery |
| Capella | `ideas.hard+hindsight+hunger+rested` | 1: discovery |
| Rigel | `ideas.hard+hindsight+hunger+out+rested` | 2: changed body, discovery (1901 to 1924) |
| Polaris | `finder.hard+hunger+hindsight+rested+unstuck+recheck+revise+stirred+out+diary+barren` | the hand-made base every series is set beside |

Also rated, no full series: Altair and Deneb (their strings are in `NAMES` and at the foot of the rating).

## The leaders on 48 fresh islands (21001 to 21048, 31.12.2026)

The strongest check so far; where it differs from the shorter series below, believe this one. Six agents (Sirius, Sirius with `tuner`,
initiative best, the `eclipse` finder mixture, Polaris, Mizar) are not told apart on the exam (0.913 to 0.926); Rigel 0.871 and Vega
0.849 are behind. Each holds two marks of eight at most: a changed body and discovery. Sirius's `diary`, `glance`, `silence` and
Mizar's `kin`, `stirred` changed no life in their ablations (20001 and on, 22001 and on): leave them out of new mixtures.

## Since 31.12.2026: a base and its successors

The Owner chose evolution by generations ([plan](DEVELOPMENT_PLAN.md), section 6): **Mizar is the base (generation 0)**, a successor takes its
place when no mark is worse and one is better beyond chance, and a goal counts as held on 90% of 32 islands, not on every island. The
series below were read under the older rule. Six new mixtures of the night asked again on 25001 to 25032 are level with Mizar on the exam
(within 0.004) and none would take its place.

## Islands held, bar by bar

Under the older rule a mark was passed only if the bar was held on every island (a changed body might be missed once). Read a column within one series only: A and B
are different islands.

**Series A (1901 to 1924, 24 islands):**

| Bar | Mizar | finder cross | initiative best | Rigel |
| --- | --- | --- | --- | --- |
| 1 ranks what it will manage | **20/20** | 20/21 | 17/21 | 20/23 |
| 1 notices a changed body | 24/24 | 24/24 | 24/24 | 23/24 |
| 2 memory | 18/24 | 16/24 | 17/24 | **19/24** |
| 3 curiosity (noise part) | 24/24 | 24/24 | 23/24 | 23/24 |
| 4 initiative | 18/24 | 17/24 | **22/24** | 16/24 |
| 5 unseen cases; after a changed rule | 24; 17 | 24; **22** | 24; 19 | 24; 18 |
| 6 discovery | 24/24 | 24/24 | 24/24 | 24/24 |
| 7 no share falls; harm undone | 22; 24 | 22; 24 | 22; 24 | **23**; 24 |
| exam of day 7 | 0.921 | 0.921 | 0.913 | 0.896 |

**Series B (1601 to 1616, 16 islands):**

| Bar | Vega | Sirius | Capella |
| --- | --- | --- | --- |
| 1 ranks; changed body | 12/13; 16 | 10/14; 16 | 15/16; 14 |
| 2 memory | 10 | 14 | 14 |
| 3 curiosity (noise part) | 16 | 14 | 15 |
| 4 initiative | 13 | 12 | 7 |
| 5 unseen; after a changed rule | 16; 11 | 16; 13 | 16; 12 |
| 6 discovery | 16 | 16 | 16 |
| 7 no share falls; harm undone | 13; 16 | 11; 16 | 12; 16 |
| exam of day 7 | 0.895 | 0.927 | 0.848 |

## Strong and weak, one by one

- **Mizar.** Strong: the only agent whose ranking held on every island; noise, body, discovery and harm whole; exam level with the best of
  its series. Weak: memory (18 of 24), initiative (18), relearning after a changed rule (17, its worst beside its series). Seen on one series only.
- **finder cross.** Strong: relearning (22 of 24), curiosity whole. Weak: memory (16), initiative (17). A source of `eclipse` and of the finder's places.
- **initiative best.** Strong: initiative 22 of 24, far above the rest. Weak: ranking (17 of 21), memory. What in it gives the gain is not yet
  separated: `letter+eclipse+lone+tuner` were added together.
- **Vega.** Strong: curiosity whole, noise never missed; ranking good on 32 islands (29 of 31). Weak: memory (10 of 16, the worst), relearning.
- **Sirius.** Strong: the highest exam of the side-by-side check (0.956 on 1501 to 1524), memory. Weak: ranking on some series (10 of 14), falls of a day's exam (11 of 16).
- **Capella.** Strong: ranking and memory. Weak: initiative (7 of 16), the worst.
- **Rigel.** Strong: the most stable over the most islands, memory the best of series A. Weak: initiative, relearning. The base Mizar was built on.

## What stands between them and seven goals

1. **Memory** (bar: on day-1 laws twice what an agent that forgets every night has): best 19 of 24. Looked into on 30.12.2026 over all
   near lives kept that have both arms: 135 of 405 failed, and in 104 of them the forgetting agent already had over half, so the bar asked for
   more than all the tasks. The learner itself was below 0.8 in 17. **Stage 1 does not ask goal 2** ([plan](DEVELOPMENT_PLAN.md), section 1):
   no series is spent on this bar; goal 2 is asked on the far island, where it passed.
2. **Initiative** (at most half the errors of chance goals): best 22 of 24. It is measured against errors, so on an island where both do well
   one or two tasks decide. Separate the four switches of "initiative best".
3. **Falls of a day's exam** (at most 0.05): best 31 of 32. Smoothing the vote with yesterday's models was tried and helped only in part.
4. **Relearning** (day 5 after a changed rule at least 0.8 of the usual): best 22 of 24. `kin`, `twice`, `young` give small gains or none.
5. A goal is held at 90% of the islands ([Goals](GOALS.md), section 0): the first to mend are the marks a few islands short, by replaying the failed lives, not by one more mixture.

## What recombining has and has not done

- Assembling from the switches that went with each bar over all lives worked once (Mizar). The reading is by correlation: switches did not live
  under equal conditions, so it is a hint.
- The conveyor (`island/conveyor.py`) recombines without waiting. Its leader on 16 islands did not hold on 32. Its leaders must be asked again.
- `tuner` (the agent choosing its own manner of foretelling) did not hold on three leaders (1801 to 1832). It is the only switch in which the
  agent itself tries and selects a change: the direction of goal 7 and of the project, so worth another mechanism, not this one.
- Harmful and not to be tried again as written: `even`, `chorus`.
