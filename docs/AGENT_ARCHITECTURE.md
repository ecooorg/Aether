# Architecture: one agent, its world and its judge

**Topic owner:** this document. **Parent:** [Goals](GOALS.md). **Question it answers:** what the agent of the seven goals is made of,
which part serves which goal, who may see what, and what each repository is for. The code is the authority:
[`island/`](https://github.com/ecooorg/Aether_Lab/tree/main/island) in Aether_Lab.

## 1. The whole in one picture

```text
        world (laws, body, time)  <---- acts ----  AGENT  ----> forecasts, own word "my body changed"
              |      ^                               ^
              |      '------ what it senses ---------'
              v
        judge (exam, controls, bars) ----> marks of the seven goals ----> Control Center
```

One agent, not two halves and not many agents; its parts may be specialised, with a coordinator. Prototypes and switches are only the way
parts are tried. The agent that evolution replaces has its home in [`agent/`](https://github.com/ecooorg/Aether_Lab/tree/main/agent): its passport names the generation, the core, the switches
and the files of the code.

## 2. Organs of the agent

| Organ | What it does | Goals | Now |
| --- | --- | --- | --- |
| Childhood | On other islands it learns where to look, never what the laws are | 5, 3 | Built (third learner) |
| Memory of what was seen | Every act with its outcome; the newest record of the same act holds | 2 | Built |
| Model | Laws as effects with weighted conditions; says how sure it is; plans up to three acts | 5, 1 | Built |
| Second view | Another kind of model; where the two differ there is something to learn | 3, 1 | Built |
| Curiosity | Values an act by what it can teach, only for features that count; leaves noise alone | 3 | Built |
| Questions | A book of own questions with forecast and term; a cause in the shadow of another stays open; hunger when no question is left | 4, 3 | On trial |
| Night | Imagined islands that fit part of what was seen; rehearsal; the letter to a newborn copy | 2, 5 | On trial |
| Guard | Finds planted false memories, tells a rotten memory from a changed world; the kept copy | 7, 1 | Kept copy built, the rest on trial |
| Own ways | Changes its habits beside the old ones and keeps only a winner | 7 | On trial |
| Body sense | Notices that a direction tires or a place in the bag no longer holds | 1 | Built, knows only these two kinds of change |
| Theories | Short rules over kinds of values that all acts share; several are held side by side, thought out anew each night; where they differ there is something to ask | 5, 2, 3 | Built, in the base since 2.1.2027 |
| The reader | A small network, taught outside on made-up worlds, says what an act never tried will do and how sure that is; it knows no value by number. Half the say beside the theories, and how far to believe a plan | 5, 1, 2 | Built, in the base since 2.1.2027 |
| Pathfinding | Lays things at unknown places, takes up the acts they offer, comes back for what it left | 6, 2 | On trial (`Pathfinder`) |
| Workshop of its own code | Rewrites one formula of the agent and tries thousands on recorded lives | 7 | First piece; not yet a part of a life |
| Intuition network | The reader's forerunner: knew the first island's values by number | 5 | Superseded by the reader, kept for comparison |
| Own proposer | Writes new rules of the agent's behaviour in its own small language; a small network picks which to try | 7, 6 | First version; the assistant still starts its rounds |

An organ is a switch until it is shown that the agent is worse without it. State and numbers of each: [Ideas](IDEAS.md).

## 3. What each side may see

| Side | May | Never |
| --- | --- | --- |
| Agent | See what lies around it, its bag, strength and damage; know the acts and the form in which outcomes are described | Read the laws, the exam, the marks or the seed's meaning; change its judge, bars, budget or kept copy |
| Judge | Read laws, lives and forecasts; take and give back the kept copy | Learn from the agent's forecasts or change bars after a run |
| Assistant | Write worlds, judges and learners, marked as outside work | Open judged islands before the learner is frozen |

World and judge are `physics.py`, `world.py`, `bench.py`, `judge.py`; the agent is `agents.py`, `model.py`, `second.py`, `third.py`, `ideas.py`, `hindsight.py`,
`theory.py`, `theorist.py`, `reader.py` with `reader.npz`, and `finder.py` of the pathfinder; what the base is made of exactly is in `agent/passport.json`.
`run.py` and `trial.py` let them meet. A test keeps the learners from importing the laws, the judge and the exam.

**A known weakness:** world, judge and learner are written by the same assistant. What stands against it: laws drawn from a seed,
islands of the judge drawn after freezing, planted defects, and controls that can win.

## 4. What the six repositories are for

| Repository | Now | Not any more |
| --- | --- | --- |
| `Aether` | Goals, plan, results, rules, Control Center | A strategy of its own beside the goals |
| `Aether_Lab` | The home of the agent (`agent/`), the islands, the judge and the workshop in which it grows; private stores through `ops/store.py` | World and tournament of number sequences (code kept, checked when it changes) |
| `Aether_Genesis`, `Aether_Reverse` | Frozen: the originals of the earlier agents and the champion of number sequences | Two halves that are developed further |
| `Aether-data` (private) | Outcomes of all lives, boards, archive, handover between conversations | - |
| `Aether_Train` | From 1.1.2027 the place of an independent experiment: another agent, Train, built by the author of an outside audit by his own plan (Owner). We read it and change nothing there. It also holds the records of three closed trials of networks | Training runs of ours |
