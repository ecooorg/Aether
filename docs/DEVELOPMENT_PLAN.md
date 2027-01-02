# Development plan: the program for the seven goals

**Topic owner:** this document. **Parent:** [Goals](GOALS.md). **Use:** the stages and their order, the tracks, and how an idea becomes part of the agent.
It says what and why, **never the state**: what is finished, under way, next or waiting is only in [AETHER_PROGRESS.json](../AETHER_PROGRESS.json),
shown as the [execution register](../AETHER_EXECUTION_REGISTER.md) and on the Control Center.

## 1. The stages

One stage follows from another; inside a stage several tracks run side by side (section 2).

| Stage | What | Goals it moves | Done when | Needs |
| --- | --- | --- | --- | --- |
| 0 | The exam is checked, the first island and its judge are built | all | Planted defects are caught; floor, ceiling and bars are fixed | - |
| 1 | **An agent that holds the goals on the first island** | 1, 3, 4, 5, 6, 7 | One frozen agent holds these six in one judged run on 40 islands it has never seen, counted as in [Goals](GOALS.md), section 0 | 0 |
| 2 | **A second, richer island:** more laws than a day can teach, causes that act days later, laws hidden behind other laws | 2, 6 | Floor, ceiling and new bars fixed before any agent lives there; then goals 2 and 6 judged with controls that can fail | 0 |
| 3 | Laws of another **form** than those of the childhood | 5, 6 | The agent does better there than the same agent without a childhood, or it is written down that the childhood does not carry over | 1, 2 |
| 4 | Long life: thinking has a price, a week lasts seven hours in links | 2, 4, 7 | Abilities on day 7 are above day 4, no dead end, no loop, no burnt strength | 1 |
| 5 | The agent changes its own ways, ten cycles in a row, beside a shadow copy | 7, 1 | After ten cycles no goal is worse, every change has a forecast that was scored, planted bad changes are refused | 3, 4 |
| 6 | **The big experiment:** a week without a single command | all | The four questions of [Goals](GOALS.md), section 5, with pass and fail written down before | 5, the Owner's word |
| 7 | Language: following a project, the Owner's wishes, the history of the work | 2, 4 | Planned after stage 6 | 6, the Owner's word: a language model is needed |

**From 31.12.2026 the agent evolves beside the stages** (Owner decision, [section 6](#6-evolution-by-generations)): no stage has to be passed
before a better agent takes the place of the base.

**From 2.1.2027 the main line is stage 5** (Owner decision): the agent gets more of its own code to rewrite and the loop is closed without the assistant
(section 6, steps 10 and 11, and the table at its end, lines 2 and 4). New candidates of the assistant, first the pathfinder, go on beside it because they make room to grow.

**Why goal 2 moves to stage 2.** Its bar asks for twice the share of an agent that forgets every night. An agent that learns the small
island in one day loses little by forgetting, so the faster it learns, the harder that bar becomes. The bar of the first island is
not changed; the second island asks the question properly. Asked there on 30.12.2026 and passed once ([Results](RESULTS.md), section 8);
causes that act days later were added and passed the same day ([Results](RESULTS.md), section 9).

## 2. Tracks that do not disturb each other

| Track | Work | Touches |
| --- | --- | --- |
| A. Learner | Ideas as switches of one agent, tried alone, in pairs and in groups at once by a balanced design | `island/` learner files in Aether_Lab |
| B. World | The next island, its floor and ceiling | new world files only |
| C. Judge | Defects planted in agents, noise of identical copies, controls | judge files only |
| D. Machinery | Speed, checks, Control Center, documents | no agent, no world |
| E. Breeder | A program, not a person, proposes mixtures and settings, drops the weak early and keeps the record | reads A, writes candidates |

A result of one track enters another only through a frozen commit. About twenty machines are shared: judged runs first, then
confirmations, then screenings.

## 3. How an idea becomes part of the agent

1. **Written down** in [Ideas](IDEAS.md): which goal it moves and what would show that it does not.
2. **Screened** alone and in groups on development islands.
3. **Confirmed** on development islands that played no part in choosing it.
4. **Frozen** together with the rest in one commit; only then the judge's islands are drawn.
5. **Judged once.** Bars are not changed after numbers are seen; near is not passed.
6. **Kept only if the agent is worse without it.** What gives nothing is taken out again.

**Islands used so far.** An island that helped to choose is never used to prove.

| Seeds | Used for |
| --- | --- |
| 1 to 6, 11 to 16 | Building and diagnosis; worn out |
| 21 to 32 | Screening of single ideas and of the balanced design |
| 33 to 48 | Groups of ideas |
| 49 to 64 | Confirmation of the best groups, with changed bodies, changed laws and planted harm |
| 101 to 124; 201 to 248 | Childhood; islands bred to be hard |
| 301 to 316 | Far island (stage 2): first measurements of floor, ceiling and first-island learners |
| 317 to 332 | Far island: confirmation of the finder and its switches, chosen on 301 to 316 |
| 81 to 112; 333 to 364 | Two confirmations of the switch `stirred` on the first and the far island |
| 113 to 128; 129 to 144; 365 to 380 | The switch `out`: measured (113 to 128, and four weeks on 349 to 364), confirmed (129 to 144, 365 to 380) |
| 145 to 176; 381 to 396 | `out` mended (walks away from the gap): confirmed again |
| 397 to 412; far 413 to 428; first 413 to 444 | `out`, two more traps mended: found on 397 to 412, confirmed on both 413 sets; draft far bars held against the learner on far 413 to 428 |
| far 5001 to 5016 | The judged islands of the far island: bars fixed and `voyager` frozen before any life there (30.12.2026) |
| 1001 to 1005, 2001 to 2005, 3001 to 3005 | Judged runs of learners one, two and three |
| 461 to 480; 481 to 496 | The newest agent on all marks; the switch `letgo` and the choice of the fourth learner |
| 501 to 540 | The breeder, four new islands a generation |
| 541 to 556 | The breeder's leader beside the best hand-made mixture |
| 561 to 592 | Series of new switches: relearning, steadier laws, ranking |
| 601 to 800 | The conveyor's first run |
| 801 to 1200 | The conveyor's second run |
| 1201 to 1216 | The first conveyor's leaders beside the best hand-made mixture |
| 1217 to 1248 | The leader of those asked again |
| 1301 to 1400 | The conveyor's third run |
| 1401 to 1424 | The switch `tuner` beside the best hand-made mixture |
| 1501 to 1524 | The leaders of the rating asked again, side by side |
| 1601 to 1616 | Three leaders on all eleven arms |
| 1701 and up | The conveyor's fourth run |
| 1801 to 1832 | `tuner` on three leaders |
| 1901 to 1924 | Agents assembled from the switches that helped each goal |
| 2001 and up | The conveyor's fifth run |
| 2101 to 2132 | Mizar, the best assembled agent, and its crosses, on all arms |
| 2301 and up | The conveyor's sixth run, from Mizar and the assembled ones |
| 4001 to 4005 | Kept for the fourth learner |
| 4101 to 4132 | The four switches of "initiative best" asked apart (series initiative-split) |
| 4201 to 4232 | The two first leaders of the conveyor's fifth run asked again on all arms |
| 4301 to 4332 | The forecasting test of the intuition network (IDEAS.md, section 9): looked at once |
| 4333 to 4348 | Choosing between intuition networks |
| 10 000 000 and up | Made-up worlds the intuition network is trained on |
| 20001 to 20048; 21001 to 21048; 22001 to 22032 | Night of 30.12: Mizar with each switch off; eight leaders on fresh islands; Sirius with each switch off |
| far 23001 to 23032 | Night of 30.12: leaders on the far island |
| 24001 to 24006 | The doctor's first look at Mizar (IDEAS.md, section 9) |
| 30000 to 53999 | Night of 30.12: eight conveyors on GitHub (`conveyor-g` to `conveyor-n`, start 30000 and every 3000) |
| 60000, 70000, 80000, 90000, 100000 and up | Night of 30.12: five long conveyors on Kaggle processors (`aether-night-1` to `5`) |
| 25001 to 25032 | Six new mixtures of the night asked again beside Mizar and Sirius with `tuner` (31.12) |
| 26001 to 26008 | Development of the switch `intuit`: which weights (31.12) |
| 27001 to 27032 | Step 2 of the intuition network: Mizar with and without `intuit` (31.12) |
| 28001 to 28032 | The first, second and third learners beside Mizar on the same islands: were old results lost (series old-and-new, 31.12) |
| 62001 to 62040 | The same every night, for the Owner's page (day by day). Never used to choose a successor or to train (refused in code, Lab `island/control.py`) |
| 63001 to 63040 | Which of the agent's nine parts costs initiative (`probe-initiative-parts`, 31.12): each copy lives without one part |
| 60001 to 60032 | Generation 1: screen of the base and seven candidates (31.12) |
| 54001 to 54040 | Generation 2: screen of the base and five candidates (31.12) |
| 55001 to 55040 | Generation 3: screen of the base and the candidates (31.12) |
| 57001 to 57040 | Generation 4: screen of the base and the candidates (31.12) |
| 64001 to 64040 | Generation 5: cures for initiative, the first line of Focus now (31.12) |
| 65001 to 65040; 66001 to 66080; 67001 to 67080; 68001 to 68080 | Generations 6, 7, 8 and 9 (31.12 and 1.1) |
| 69001 to 69040 | Building the theorist (1.1.2027): the base's memories recorded, the prototype mended and looked at; worn out |
| 71001 to 71080, first and far | Generation 10: screen of the theorist (1.1.2027); since then quick tests (readers, pathfinder, `pairs`) and saved moments; worn out |
| 72001 to 72080; 74001 to 74080, first and far | Generation 11: screen of the theorist with the reader, and its confirmation (2.1.2027) |
| 73001 to 73032; 73101 to 73116; 73201 to 73216, first and far | The reader: judged once; choice of the first and of the second training (Ideas, section 16) |
| far 61001 to 61008 | Practice: whether the far island measures memory |
| 300001 and up | Practice of the agent's own evolution (Lab `island/evolve.py`), 24 a round, never used for anything else |
| far 400001 and up | Practice of the line that rewrites the pathfinder, 24 a round |
| 250001 and up, first and far | Candidates of that line |
| 200001 to 200032 | Mizar and Train compared by the author of Train (`Aether_Train`, 1.1.2027) |
| 210001 and up, first and far | Candidates that the agent's own evolution puts up (Lab `island/succession.py`): 80 for the screen, 80 others for the confirmation |
| 56001 to 56024 | Development: which switches help relearning a changed law (31.12) |
| 58001 and up | Practice islands of the agent's own proposer, eight a round |
| late 601 to 632 | Island of late causes: floor, ceiling, controls |
| late 633 to 648; 649 to 664 | The switch `diary` chosen; confirmed |
| late 6001 to 6016 | The judged islands of late causes: bar fixed and `keeper` frozen before any life there |

**The lesson of the third learner:** 0.91 on the six development islands on which it was chosen, 0.71 before the judge. Since then
no choice is made on fewer than twelve fresh islands, and differences are reported with their spread.

## 4. What was taken over from the earlier programs, and what was closed

| Part | Decision |
| --- | --- |
| Rules of proof: written before the run, planted cases, own control, failures recorded | Taken over |
| Tests of a self: interruption, mirror, damage, stranger ([Ideas](IDEAS.md), section 5) | Taken over as harder tests of goals 1 and 4 from stage 4 on; their scoring code exists in the Lab |
| Links that hand over the memory (`relay.yml` of the Lab) | Taken over for stage 4 |
| The agent's own challengers and formulas in slots | The idea is taken over for stage 5, not the code |
| Number sequences: champion, challengers, tournament, relays | Closed on 29.12.2026. The code stays and its checks still run when it changes |
| Own small network and outside adviser of `Aether_Train` | Dropped by their stop rules; the intuition network about laws (step 1.12) is another one |
| Second world of small programs | Put off; laws of another form (stage 3) ask the same question more cheaply |
| Live agents, research rounds, twin copies | Closed on 25 and 26.12.2026. Self-evolution of the originals and Stage B stay switched off |

The documents of the closed programs are in private `Aether-data` under `archive/`.

## 5. What is needed from the Owner

| When | What |
| --- | --- |
| Before stage 6 | The start of the week without commands |
| Given 31.12.2026 | An open language model on a free GPU may be tried as the agent's own proposer of changes to its code (section 6) |
| Given 31.12.2026 | Build the agent's own narrow proposer (a language of its behaviour and a small network), on free resources (section 6, step 10) |
| Stage 7 | Whether and which language model may be connected for following a project and the Owner's wishes |
| When one agent holds all goals of stages 1 to 5 | Where it lives for good; until then its home is [`agent/` of Aether_Lab](https://github.com/ecooorg/Aether_Lab/tree/main/agent) |

## 6. Evolution by generations

**Owner decision, 31.12.2026.** Waiting for one agent that holds every goal put self-improvement behind all the other stages. Now the best
agent is the **base** (at first generation 0), and it is replaced whenever a successor is better, goal by goal. Written before the first generation lived;
the code is `island/generation.py` of the Lab, the screens are in `island/generations.json` there, and the base has a home of its own,
[`agent/`](https://github.com/ecooorg/Aether_Lab/tree/main/agent): its generation, core, settings and history (Owner, 31.12). The judge and
the worlds stay outside it. The Owner also holds that this is open research: weights learned on generated worlds may be published; dialogues
and `Aether-data` stay private.

1. **Generation 0** was Mizar; **since 2.1.2027 the base is Alcor** (generation 11, the first successor; [Ideas](IDEAS.md), section 16). Parts that other agents are better with join by the rule below, not by being mixed in on trust.
2. **Candidates** of a generation: proposals of the program (the base with one part more or less, drawn by chance) and of the assistant (marked as
   outside work: other parts together, a new mechanism, the intuition network, the network taught again on what the base has lived).
3. **Screen:** base and candidates live the nine lives, and two on the far island for memory, on 80 islands never used (Owner, 31.12.2026, from generation 7; 40 before:
   on 40 a real but moderate gain could not be told from chance).
4. **Confirm:** the candidate that passes the rule of step 5 (the most marks and shares better) lives again beside the base on 80 other unused islands.
5. **The rule:** the candidate takes the base's place if, on the same islands, **nothing is worse beyond chance** (below 0.05) **and at least one
   mark or share is better beyond chance** (below 0.01). A mark is compared by a one-sided sign test on the islands that differ. Since
   1.1.2027 (Owner, before any life of generation 10) the **shares of solved tasks** are compared too, by a sign-flip test on the differences:
   the exam of day 7, the exam of the day after a changed law, and the three seasons of the far island. Pass or fail throws most of a life
   away: with the usual coming and going of islands, a true rise of initiative from 78 to 88 of 100 islands was noticed by the marks in about one
   case of twenty, a rise of 0.03 in the share on 80 islands is noticed in about half (computed, not lived). **Memory is read from the far island
   alone** (`2 memory`), and from generation 11 on **initiative too** (Owner, 1.1.2027, before any of its lives; the bar, half the errors of the copy
   with chance goals, stays): a strong agent leaves that copy no errors on the first island, and there the mark cannot be met. Checked on 80 used far
   islands first: the copy solves 0.61 (base) and 0.74 (theorist) of the three seasons against 0.90 and 0.95, the mark is held on 68 and 70 of 80, and
   never the other way round. What the base has and the candidate has not measured forbids it; memory unmeasured always does. **From generation 12 on the bog and the kiln of the
   far island count too** (Owner, 2.1.2027, before any of its lives): two marks with the bars of the judge of 30.12 read island by island (half of the tasks that need the bog; the kiln lit, the bog learned from and
   half of the kiln's tasks) and the share of both. Checked on kept lives first: a random agent passes neither on 32 islands, one told the laws both on 32, Alcor neither on 320, the pathfinder both
   on 40. They count for the replacement; how many goals are held is told as before. The bars of the
   goals are not moved by any of this. It must hold in the screen and again in the confirmation.
   An accepted successor is written into `agent/passport.json` and `agent/history.json` of the Lab; `python -m island.days refresh` in the same commit puts it on the
   Owner's page (a test refuses the commit without it), with the numbers of both series beside those of the base.
   **The forecast of itself** is read from the last exam of the week in which something failed (Owner, 2.1.2027, before generation 11 was opened; bars
   unchanged): a strong agent solves all on day 7, and then there is no order to foretell.
   **Quick tests first** (Owner, 1.1.2027). A screen is started only when quick tests on used islands no longer show what would forbid the
   candidate: (a) seconds to minutes: lives of one day recorded once, each idea tried on the records; (b) about 10 minutes: 80 used islands, one
   kind of life, 3 days; (c) about 15 minutes: the same for a week. Read with `python -m island.quick` of the Lab. They find faults and never choose
   a successor: that takes new islands and the rule above.
6. **A goal is held** as [Goals](GOALS.md), section 0, says (90% of the islands measuring it, out of 40). It replaces "on every island" for checks made from
   now on; verdicts already given stay.
7. **Counted apart:** how many accepted successors the program proposed, and how many the assistant. The first number is the measure of
   self-improvement; a successor the assistant wrote is not it.
8. **Stop rule:** ten generations without one accepted proposal of the program mean that it has nothing to change itself with. The work then
   goes into that (what the agent can vary), not into more generations. In nine generations about fifty copies were lived and none of the program's
   own was better, by the marks or by the shares (1.1.2027): generation 10 has no proposal of the program, and what it can vary next is the form of its
   theories ([Ideas](IDEAS.md), section 15).
9. **A language model as the program's proposer** (Owner, 31.12.2026; a trial: built in Lab `island/proposer.py`, first run started 31.12). An open model on a free GPU reads the agent's code
   and its failures on practice islands and writes a change. Its text is untrusted: only files of the agent may change, it runs in the Lab's
   jobs without secrets, and it never sees dialogues or `Aether-data`. The same judge decides. An accepted change counts as **outside work**,
   not the program's (Owner, 31.12: what an outside model writes is not autonomous development). It serves as a comparison for step 10.
10. **The agent's own narrow proposer** (Owner, 31.12.2026): a language of its own behaviour (Lab `island/rules.py`) and a proposer that
    draws new sets of rules and learns from what they did in the agent's own lives (`island/rulesmith.py`). No outside model takes part, so
    what it proposes counts as the program's. The language is to be made as rich as it can be searched: more places of behaviour, what the
    rules can see, memory of their own, and words the proposer builds from its own good pieces. Today its rounds are started and read
    by the assistant; before step 11 the whole loop (propose, try, judge's verdict, keep or drop) has to run without it.
11. **The cut-off** (Owner, 31.12.2026: the agent must go on developing with nothing from outside). Proposed test, which the Owner may change:
    after the own proposer has had one successor accepted, the agent is frozen and lives ten generations with no change from outside; it
    passes if at least one successor of its own is accepted in them. Judge, worlds and computers stay: they are its world, not a teacher.


### What was taken from the outside audit (Owner, 1.1.2027)

An outside audit of the project was read against the code and discussed with the Owner; what he agreed to goes in here **beside what runs, not in its place**.
The one task now is that Aether improves its own code ([Goals](GOALS.md), section 0). In this order:

| | What | How, without breaking what runs | It is refuted if |
| --- | --- | --- | --- |
| 1 | **It knows where it errs.** A mark of its own, not a side effect | Already under way: the reader as a third opinion ([Ideas](IDEAS.md), sections 15 and 16) | The gates there |
| 2 | **It rewrites its own code.** Find what limits it, write another mechanism, try it, compare, keep | The workshop (Lab `island/workshop.py`): one piece of the agent at a time as a formula, thousands tried on recorded lives in a minute, no outside model. First place: how far to believe a step. Since 2.1.2027 five places, three that change what it answers and two that change what it does (Lab `island/pieces.py`), tried in lives taken up again from a saved moment; rounds start each other (`island/evolve.py`). Later: how theories are changed, the errands of the pathfinder, pieces made of several formulas with memory of their own | What it keeps is not better on islands it did not grow on, or three places in a row give nothing |
| 3 | **Experience passes from life to life** | Not the laws of an island, they are new each time, but how to learn: which experiments paid, where it erred. First form: the reader taught further on the agent's own lives; kept in `agent/memory/` with where each record comes from and how sure it is, and lost by the copy that forgets | The heir is not better in its first days than the same agent without the inheritance, on 40 unused islands |
| 4 | **The loop runs by itself** | Steps 10 and 11 of section 6; the first successor of its own is the proof. Built on 2.1.2027: rounds start each other (`island/evolve.py`), and a rewriting that holds its gain is put up, judged by the rule and accepted or refused with nobody asked (`island/succession.py`) | No rewriting is ready after 20 rounds |

An error must never be inherited as knowledge: a record enters only with its evidence, and the heir is judged like any candidate. The judge, the worlds, the bars and
the unseen islands stay out of its reach. **Not taken now:** a core of twelve subsystems at once (nobody could tell which of them helped), a team of seven agents, all
eight levels of worlds; each may come singly when a cause asks for it. **Another agent, Train,** is built by the author of the audit in `ecooorg/Aether_Train`, on his
own. We read it, do not touch it, and compare later on the same unseen islands and by the same judge; what proves better there may be taken over as a candidate.

## 7. The ladder: development must not stop

**Owner decision, 31.12.2026.** Everything the successors need in order to go on developing (harder islands, new exams, new comparisons) is
planned ahead and made automatically; reaching a point and then standing still is the worst failure of this project. The numbers below are the
assistant's choice under that decision. Built so far: the second island, and memory and initiative read from it (end of this section).

**Why it stood.** To be better beyond chance (section 6, step 5) a candidate has to gain at least 7 islands on a mark without losing one
(0.5 to the power 7 is 0.008; six islands give 0.016). On the screen of generation 2 the base missed, of 40: understanding 8, initiative 6,
memory 3 (of 28 measuring), growth 3, ranking 2 (of 36), curiosity 2, changed body 0, discovery 0. Only one mark of eight left a successor
room to prove itself.

1. **A rung** is a kind of island with its exam and marks. Rung 1 is the first island; rung 2 is the far island (its laws of a season cannot be
   learned from another season, so one day does not teach them). On 8 development islands of the far island (61001 to 61008) the base solved
   0.86 to 0.95 of the three seasons' tasks and its forgetful copy 0.14 to 0.33, so memory is measured there. With the intuition network only
   one forgetful life was finished (0.17, as without it): that good generalising does not measure memory away there is expected, not yet shown.
2. **Up a rung** when fewer than two marks of the top rung have room for a candidate (the base misses 7 islands or more), or three
   generations in a row pass without a successor. A program decides this from `island/generations.json`, not the assistant.
3. **One rung is always ready ahead.** The next one is made and checked while the current one is in use.
4. **What a rung is made of:** one thing raised at a time (seasons, laws in a season, length of chains, delay between cause and effect, false
   and stale laws, sources of noise, changes of the body, places with acts of their own). Exams come from the rung's laws with unused seeds.
5. **Checked before any agent lives there:** acting at random passes no mark, the agent told the laws passes all, and the base misses 7
   islands or more on at least two marks. A rung that fails is not used.
6. **Old rungs stay.** A successor must not be worse beyond chance on any mark of an older rung; marks and their numbers are not loosened.
7. **New kinds of tasks,** which raising numbers cannot make, are designed ahead by the assistant (or an outside model, as outside work) and
   enter by the same checks of step 5. The Owner is told of every new rung.
8. **Program worlds** (Owner, 31.12): a rung of a new kind. An island is a small program with hidden rules; the agent tries inputs, learns the
   rules and is examined on inputs it has not seen. A generator makes the programs, so they do not run out, and answers are checked exactly.
   Today's agent reads no code, so the first form is the closed box only. A later rung: make a program faster with the same outputs, judged for
   speed and sameness by Reverse (`ecooorg/Aether_Reverse`, used as a tool and not changed). The checks of step 5 apply.
9. **Outside competitors** (Owner, 31.12): agents made by others, unchanged in what they are, live the same islands as a standing comparison.
   First candidates: the training-free graph explorer of ARC-AGI-3 and PPO with memory. Their code runs without secrets; licences are checked
   before anything is copied. Only marks that do not need our exam's interface compare them. They never move a bar.
10. **Learning from competitors** (Owner, 31.12), also where their build is too different to compete directly. Two ways: a strong
   mechanism of theirs (how it explores, remembers, plans) is made into a part of our agent; or a competitor lives the same islands, its acts
   are recorded and our agent learns from the records where it did better. Either way the result is a candidate under section 6 and counts as
   outside work, not the program's.
11. **The agent changes none of this:** the ladder, the generator of rungs and the judge stay outside it.

Built on 1.1.2027: memory and initiative counted far island by far island, and the replacement rule reading both rungs (`island/generation.py`). To build, in
order: the other marks of rung 2; the program that decides step 2;
the generator of rung 3; the adapter for outside competitors; the generator of program worlds.
