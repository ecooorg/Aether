# Map: islands, agents, rules

**Topic owner:** this document: what exists, what each thing is for, and where its only description is. It restates no rule and no
result; where a number or a rule is needed, follow the link. Owner, 31.12.2026: with many agents of our own and of others, this must stay
clear. A new island, a new group of agents or a new rule gets its line here in the same change that makes it.

Lab below means [`island/` of Aether_Lab](https://github.com/ecooorg/Aether_Lab/tree/main/island).

## 1. Islands

| Name | What it is | Code and marks | Used for now |
| --- | --- | --- | --- |
| **Island 1** (`first`) | The island everything started on; learned in about a day | Lab `world.py`, `bench.py`, `judge.py`; [specification](https://github.com/ecooorg/Aether_Lab/blob/main/island/README.md) | Generations ([plan](DEVELOPMENT_PLAN.md), section 6): **rung 1** of the ladder |
| **Island 2** (`far`) | Three seasons with laws of their own, two acts that exist only at places | Lab `far_world.py`, `far_judge.py`; same specification, "The far island" | Judged once; to become **rung 2** (section 7 of the plan) |
| **Island 2b** (`late`) | Island 2 with causes that act two days later | Lab `late_world.py`, `late_judge.py` | Judged once; not in generations |
| Made-up worlds | Not islands for agents: acts and outcomes to teach the intuition network | Lab `intuition_worlds.py` | The network only |
| Rung 3 and on | Not made yet | - | [Plan](DEVELOPMENT_PLAN.md), section 7 |

## 2. Agents

Every agent belongs to **one** group. Its name in the code (the `learner` string) is its identity: `ideas.a+b` is the third learner with
parts `a` and `b`; `ruled.<round>-<n>.` before it is a set of rules of the own proposer; `+intuit` asks the network.

| Group | Who | May it take the base's place? | Where listed |
| --- | --- | --- | --- |
| **The base** (our agent) | From 2.1.2027 **Alcor**, generation 11: the theorist with the reader (before it Mizar) | It is the one to be replaced | [`agent/passport.json`](https://github.com/ecooorg/Aether_Lab/blob/main/agent/passport.json) |
| **Candidates: the program's** | The base with one part changed; rule sets of its own proposer | Yes; an accepted one counts as self-improvement | Lab `generations.json`, `rulesets/` |
| **Candidates: outside work** | What the assistant or an outside model made or changed, and whatever is learned from competitors | Yes; counted apart | Lab `generations.json`, `proposed/` |
| **Controls** (they test the judge, they are not rivals) | `random`, `told` (knows the laws), `forgetful`, `aimless`, `rote`, `unkept`, planted defects and clean copies | No | Lab `run.py`, `planted.py` |
| **Outside competitors** | Agents made by others, unchanged in what they are. **Train**, the agent of the outside audit's author, is built in `Aether_Train` on his own (read only for us, 1.1.2027); his first comparison on islands 200001 to 200032: exam 0.14, no mark held yet. Others: none yet. First: the graph explorer of ARC-AGI-3, PPO with memory | No | Here, when the first arrives: name, source, licence |
| **Earlier learners** (history) | First, second, third, Voyager, Keeper | No | Lab specification, "The learners"; [Results](RESULTS.md) |
| Rating names (Sirius, Vega, ...) | Names of mixtures of parts that did well in development | Only as a candidate | [Agent rating](AGENT_RATING.md), [Leading agents](AGENT_LEADERS.md) |

## 3. Rules, each in one place

| Question | Only source |
| --- | --- |
| What is the project after, when is a goal held | [Goals](GOALS.md), section 0 |
| When does a successor replace the base | [Plan](DEVELOPMENT_PLAN.md), section 6; code Lab `generation.py` |
| When do we go up a rung; competitors | [Plan](DEVELOPMENT_PLAN.md), section 7 |
| Marks of an island | The island's judge (table of section 1) |
| Who may change what | `AGENTS.md`; the agent never changes a judge, a bar or which islands are unused |
| Where the work stands | [AETHER_PROGRESS.json](../AETHER_PROGRESS.json) |

## 4. Island numbers already used

A judged series and a generation take numbers found in no row below and in no document. Made by `python -m island.seeds` of the Lab
from every series kept, 2.1.2027; run it again rather than trusting an old table.

| Island | Numbers lived on (every series kept) |
| --- | --- |
| first | 21-176, 301-316, 413-476, 481-496, 501-520, 541-556, 561-592, 601-604, 801-860, 1201-1248, 1301-1360, 1401-1424, 1501-1524, 1601-1616, 1701-1760, 1801-1832, 1901-1924, 2001-2060, 2101-2132, 2301-2360, 3001-3005, 4101-4132, 4201-4232, 20001-20048, 21001-21048, 22001-22032, 25001-25032, 28001-28032, 30000-30083, 33000-33083, 36000-36083, 39000-39083, 54001-54040, 55001-55040, 56001-56024, 57001-57040, 58001-58048, 60000-60032, 62001-62040, 63001-63040, 64001-64040, 65001-65040, 66001-66080, 67001-67080, 68001-68080, 70000-70011, 71001-71080, 72001-72080, 74001-74080, 80000-80011, 90000-90015, 100000-100011 |
| far | 301-460, 465-480, 5001-5016, 23001-23032, 62001-62040, 71001-71080, 72001-72080, 74001-74080 |
| late | 601-712, 6001-6016 |

Also taken, lived outside the kept series or still running: first 101-124 (childhood), 1001-1005 (first learner), 64001-64040 (generation 5);
far 61001-61008 (development); first 4301-4348 (intuition network, on Kaggle);
first and far 73001-73032, 73101-73116, 73201-73216 (the reader); first 200001-200032 (the other agent, in Aether_Train). Later series: [the plan](DEVELOPMENT_PLAN.md), section 3;
made-up worlds from 10 000 000.
