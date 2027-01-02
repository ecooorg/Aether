# Ideas and methods: what is tried, what came out, what waits, what is known

**Topic owner:** this document. **Parent:** [Development plan](DEVELOPMENT_PLAN.md), section 3. **Use:** every idea has one line here, with the goal it is
meant to move and its latest number; section 4 has the methods of others. The code of the switches is
[`island/ideas.py`](https://github.com/ecooorg/Aether_Lab/blob/main/island/ideas.py).

**About novelty.** Nobody can show that an idea exists nowhere. For the ideas made here the nearest relatives found by a short search
on 29.12.2026 are named; the search was not exhaustive.

## 1. Switches of the workshop

Nothing here is judged; all numbers are the share of the exam solved on day 7 on development islands. Three series, none with a failed life:

- **Alone:** islands 21 to 32, one switch on, against the same agent without any (0.76). 95% interval over the twelve islands.
- **Mixtures:** 128 balanced mixtures of eleven switches on islands 21 to 28 (1,024 lives); the mean worth of a switch in all companies, standard error 0.01.
- **Groups:** 17 agents on islands 33 to 48 (table below).

| Switch | Idea | Goals | Alone | In mixtures | State |
| --- | --- | --- | --- | --- | --- |
| `hunger` | Having no question left is a warning, not a rest: the longer nothing new was tried, the more any untried act is worth | 4, 3 | **+0.11** (0.05 to 0.17) | **+0.09** | Helps in company; alone it gave nothing on islands 33 to 48 (0.00) |
| `inquest` | Every failed forecast opens a case on its features; three right forecasts in a row close it | 5, 7 | - | - | Gain not confirmed on islands 49 to 64 |
| `eclipse` | A cause can stand in the shadow of another. When the surface explains what fire did, fire has said nothing about the colour: that question stays open | 5, 3 | +0.09 (0.01 to 0.16) | 0.00 | Not confirmed, neither alone nor in groups |
| `letter` | Every night the shortest letter from which a newborn copy would know what it knows; what the newborn gets wrong is worth trying | 2, 1 | +0.02 (-0.02 to 0.06) | **+0.05** | Helps in mixtures, not in the best groups |
| `hard` | A childhood on islands that a second algorithm bred to be hard for it | all | +0.06 (-0.01 to 0.12) | +0.01 | **With `hunger` the best agent:** the same gain on two sets of islands, the interval just touches zero |
| `dream` | At night it imagines islands that fit part of what it saw; where they differ, it tries by day | 2, 5 | +0.05 (0.00 to 0.11) | +0.02 | Not shown |
| `book` | A book of own questions: worth most are the acts on which most of its own plans rest; a question has a forecast and a term | 4, 6 | +0.08 (-0.02 to 0.16) | -0.01 | Not shown |
| `immune` | A saboteur of its own plants false memories in a copy, so it learns how well it finds them; it tells a rotten memory from a changed world | 7, 1 | 0.00 | -0.02 | Laid aside: no gain with planted harm either |
| `lone` | A belief that hangs on a single observation is loaded with a second | 2, 7 | +0.02 (-0.05 to 0.09) | -0.01 | Laid aside |
| `habit` | The weights of its curiosity are changed at night beside the old ones; only a winner is kept | 7 | -0.01 (-0.05 to 0.02) | -0.01 | Hardly ever finds a winner; to be rebuilt for stage 5 |
| `market` | Four kinds of mind stake capital on their forecasts | 1, 3 | -0.05 (-0.14 to 0.02) | -0.02 | Laid aside |
| `births` | Beliefs have a table of mortality, acts a table of children, both from childhood | 3, 4 | **-0.17** (-0.26 to -0.09) | **-0.13** | Harmful: dropped |

**Groups, islands 33 to 48, sixteen lives each.** The second learner, the best one judged so far, solves 0.69 there; the third learner with two faults mended
(standing before an unripe crop for up to a day; taking the wake-up after a collapse for a change of its body) and no switch 0.86.

| Group | Day 7 | Against no switch, 95% interval | Whole week |
| --- | --- | --- | --- |
| `hunger+inquest` | 0.92 | +0.06 (0.00 to 0.11) | 0.88 |
| `eclipse+hunger+inquest` | 0.92 | +0.05 (0.02 to 0.09) | **0.90** |
| `dream+book+immune+hard+eclipse+hunger+inquest` | 0.92 | +0.05 (0.00 to 0.11) | 0.90 |
| `hard+hunger` | 0.91 | +0.05 (-0.01 to 0.11) | 0.89 |
| `dream+book+hard+eclipse+hunger` | 0.91 | +0.05 (0.01 to 0.09) | 0.86 |
| The other ten | 0.84 to 0.91 | not distinguishable from no switch | 0.83 to 0.89 |

What this says: most of the gain over the second learner comes from the childhood and the two mended faults; the ideas add about 0.05 on top, and the
groups cannot be told apart. Seventeen agents were compared, so the best of them looks better than it is; the confirmation on islands 49 to 64 decides.

**A weak spot found in the groups:** the better the agent, the worse it holds the forecast bar of goal 1 (ranking at least 0.70 and 0.05 above ranking by depth).
The second learner holds it on 14 of 16 islands, the agent without switches on 10, the best groups on 4 to 6. With few failures left they are
hard to foretell; whether more is wrong is not known yet. The bar is not changed; the forecast has to get better.

**How the fourth learner is chosen (written before the numbers of islands 49 to 64 were seen).** Eight agents live there with every control and with a changed body, a
changed law and harmed memory (1,024 lives, series `ideas-confirm`). For each agent it is counted on how many of the 16 islands each bar of the judge holds.
Chosen is the agent whose weakest bar, among goals 1, 3, 4, 5, 6 and 7, holds on the most islands; at a tie the higher exam of day 7; then the fewer switches.
It is frozen and judged once on seeds 4001 to 4005. If no agent holds its weakest bar on at least 13 of 16 islands, none is frozen: five islands in a row would
then fail more often than not, and the weakest bar is worked on first.

**What came out (29.12.2026, 18:35 UTC; 1,024 lives, none failed).** On how many of the 16 islands each bar holds:

| Agent | Day 7 | Against no switch, 95% interval | 1 forecast | 1 body | 2 | 4 | 5 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `hard+hunger` | 0.93 | +0.06 (0.00 to 0.13) | 5 | 16 | 9 | 8 | 14 | 11 |
| `immune+letter+hard+eclipse+hunger+inquest` | 0.92 | +0.05 (0.01 to 0.08) | 4 | 14 | 6 | 9 | 15 | 14 |
| `eclipse+hunger+inquest` | 0.89 | +0.02 (-0.05 to 0.07) | 5 | 13 | 12 | 8 | 13 | 14 |
| `immune+eclipse+hunger+inquest` | 0.89 | +0.02 (-0.05 to 0.07) | 5 | 13 | 12 | 8 | 13 | 14 |
| `letter+eclipse+hunger+inquest` | 0.88 | +0.01 (-0.06 to 0.07) | 5 | 16 | 11 | 6 | 13 | 10 |
| `hunger+inquest` | 0.88 | +0.01 (-0.07 to 0.08) | 10 | 13 | 9 | 9 | 12 | 14 |
| `letter+hunger+inquest` | 0.87 | 0.00 (-0.08 to 0.08) | 7 | 14 | 7 | 7 | 12 | 12 |
| no switch | 0.87 | - | 9 | 16 | 9 | 9 | 12 | 14 |

- **None is frozen.** The weakest bar holds on 9 of 16 islands at best; 13 were asked. Goals 3 and 6 were not measured (no random agent lived there).
- `hard+hunger` keeps its gain of the groups (0.05 there, 0.06 here); the gain of `inquest` and `eclipse` was mostly luck of the first islands. `immune` changes nothing: laid aside.
- **Goal 1:** ranking of the own chances falls as the agent gets better, for `eclipse+hunger+inquest` to 0.60 on the mean (0.50 is a coin), against 0.79 without a switch.
- **Two bars of the first island cannot be reached by a good agent on every island,** a fault of the bars, written by the assistant: with all 60 tasks solved the ranking is
  not defined and counts as failed (3 islands of `hard+hunger`); and where the agent with goals drawn by chance solves over two thirds, 1.5 times as much does not exist
  (5 to 7 islands). They are not changed after the numbers; the second island gets bars without this fault, and until then such a mark is reported with this note.

**The forecast mended (29.12.2026, step 1.8).** Every forecast on which an agent was sure and failed (islands 49 to 64) had exactly one wrong step, a guess
about a strike or a combining never seen with these two things; the confidence of the model did not tell such a step from a right one (on the development
islands a coin did as well), and neither did the agreement of other models of the same memory. What did tell them apart is what the memory says about itself: how often
guesses about such inputs were wrong when the memory is lived through again, whether these values ever took part in such an effect, how much of the memory
agrees. The switch `hindsight` makes the forecast from these (`island/hindsight.py`); five numbers for how much each counts were learned on the islands of the
childhood (101 to 124), the form was chosen after looking at islands 49 to 64. It changes no act, so the exam is the same with and without it. Screened on
islands 65 to 80, not used before (64 lives, none failed; series `hindsight-screen`):

| Agent | Ranking of own chances | Forecast bar of goal 1 holds on | Ranking by depth |
| --- | --- | --- | --- |
| `hunger+inquest` | 0.57 | 3 of 16 | 0.61 |
| `hunger+inquest+hindsight` | **0.84** | **11 of 16** | 0.61 |
| `hard+hunger` | 0.78 | 10 of 16 | 0.62 |
| `hard+hunger+hindsight` | **0.87** | **12 of 16** | 0.62 |

The work of the assistant, not found by the agent. Still below the 13 of 16 that freezing asks.

**Own goals against goals drawn by chance (29.12.2026, step 1.9; series `ideas-confirm`, 16 islands).** Exam share with own goals and with chance goals,
without switches: day 1 0.81 against 0.45, day 4 0.86 against 0.53, day 7 0.87 against 0.61; `hard+hunger`: 0.87 / 0.43 and 0.93 / 0.65. Own goals give the
skills early, a week of chance catches up, so the bar "1.5 times on day 7" asks more of the island than of the agent: without switches it holds on 12 of 16
islands on day 1 and on 9 on day 7. The bar of the first island stays; the second one measures the speed.

**Diary and barren (30.12.2026, island of late causes).** `diary` (of `finder.py`): pit tasks 0.01 to 0.91 judged (Results, section 9). It then collapsed
4.5 times a week: it tasted every new surface its acts made, and what is not food hurts. `barren`: a surface of which two tastes gave nothing is not
tasted again. Fresh islands 681 to 696, sixteen lives each, `barren` against `diary` alone: collapses 1.9 against 4.5 (difference -2.6, 95% -3.2 to -2.0),
whole exam 0.87 against 0.83 (+0.04, -0.01 to 0.09), pit tasks 0.89 against 0.95 (-0.06, -0.12 to 0.00; bar 0.75). Far island 429 to 444: collapses 1.4
against 2.6, exam 0.88 against 0.89. First island 445 to 460: exam 0.91 against 0.90. Both made by the assistant.

**The newest agent on all marks of the first island (30.12.2026).** `diary+barren` on top of the voyager switches, development islands 461 to 476,
11 lives each; nothing is judged. Islands on which each bar holds: changed body 16, discovery 16, understanding 14, curiosity 13, ranking 12, memory 12,
growth 10, initiative 3. Of 13 asked for freezing, three marks fall short: initiative, growth, ranking. Initiative fails because the bar asks 1.5 times
the agent of chance goals and both are good (0.93 against 0.72). Ranking is undefined on two islands where every task was solved. Growth: on two islands
the fall is exactly 0.05, which the bar allows ("by more than 0.05") and `judge.py` refuses through floating point; with that read as written it is 12.
The other four falls are 0.066: between early days new observations change the guesses about heating and striking. Tried: a vote with the models of
earlier days for acts never tried (four of those islands, same lives) smooths one and not the others; not kept. Curiosity fails on three islands by
0.0002 to 0.011 of the steps beside the noise. The judge is not changed; the three bar questions go to the Owner.

**Chance goals on the other islands (30.12.2026).** Is the bar of goal 4 out of reach only on the first island? Voyager on far islands 465 to
480 and Keeper on late islands 697 to 712, the agent of chance goals beside it, day 7, whole exam (development islands, nothing judged):

| Island | Own goals | Chance goals | Errors of own / errors of chance | Own goals better on | "1.5 times the score" holds on |
| --- | --- | --- | --- | --- | --- |
| First (461 to 476) | 0.93 | 0.72 | 0.26 | 15 of 16, none worse | 3 |
| Far | 0.87 | 0.64 | 0.38 | 15 of 16 | 6 |
| Late | 0.82 | 0.67 | 0.54 | 16 of 16 | 1 |

Own goals teach more everywhere; a bar on the ratio of scores cannot say so where the chance agent already solves two thirds.

**`letgo` (30.12.2026).** A life showed the agent putting down and taking up the same two things for a hundred steps: each was worth more than
the other once the other was carried. Beside the noise stone it counted against curiosity. With `letgo` the share of steps beside the noise fell
from 0.031 to 0.012 and from 0.021 to 0.011 on the two lives looked at. Made by the assistant; series on all marks under way.

**The choice of the fourth learner under the reworded bars (written 30.12.2026 before any result of islands 481 to 496 was seen).** On that day the
Owner reworded three bars (Lab `island/README.md`, "Marks and bars"). The rule of "How the fourth learner is chosen" stands. It is applied to two
agents, the voyager switches with `diary+barren`, with and without `letgo`, on islands 481 to 496, which no earlier series used. An island that the
ranking bar does not count is not a failure: the weakest bar among goals 1, 3, 4, 5, 6 and 7 must fail on at most 3 of the 16 islands, or none is
frozen.

**What came out (30.12.2026, 10:05 UTC; 352 lives, none failed). None is frozen.** Islands of 481 to 496 on which each bar failed, without and with
`letgo`: ranking 3 and 2 (2 not counted), body 0 and 0, curiosity 2 and 2, initiative 3 and 4, understanding 5 and 4, discovery 0 and 0, growth 3
and 4. The weakest fails on 5 and 4 islands; 3 were allowed. 4001 to 4005 stay unused. Every island lost by understanding is lost on the changed law:
five days in, the agent holds 0.65 to 0.80 of what it holds in the unchanged life. `letgo` against the same agent without it: exam of day 7 -0.01
(95% -0.05 to 0.02) on these islands and -0.02 (-0.06 to 0.01) on 461 to 476, steps beside the noise no fewer; it ends the loop it was made for
and gains nothing that the bars see.

**Learning anew after a changed law (30.12.2026, islands 481 to 496, the choice agent without `letgo` beside itself).** A look at one life: in
the four days after the change it heated six times, so a law that no longer holds was hardly ever tried. Tried: `doubt` (a contradiction makes
earlier answers old), `aged` (an answer is old after a day), `silence` (that nothing happened contradicts an older change). Held on day 5 of what
the unchanged life holds: 0.85 without, 0.85 with any of them on the mean; islands under the bar of 0.8: 5 without, 3 with `doubt`, 3 with
`aged`, 6 with all three, which also loses 0.02 of the unchanged exam and doubles the islands with a falling day. On the one island looked at,
all three raised the exam of day 7 under the changed law from 0.63 to 0.92; the sixteen do not bear that out. `doubt` and `aged` are left to the
breeder, `silence` is kept only as a switch. All three are the assistant's.

**The breeder's first five generations (30.12.2026, islands 501 to 520, four new islands a generation).** From the fourth generation on it ranks a
mixture by the weakest of five bars (ranking, noise, no falling day, learning anew, initiative). Its first mixture to hold all five on four islands
was then lived beside the best hand-made one on sixteen new islands (541 to 556). Held, breeder's against hand-made: ranking 14 of 14 against 14 of
16, noise 16 of 16 against 13, no falling day 8 against 15, learning anew 14 against 12, initiative 11 against 13; exam of day 7 0.87 against 0.94.
**The hand-made one stays the best; four islands are far too few to choose by.** In most falls the tasks with unseen things are among those lost:
after more observations the agent solved fewer of them.

**The conveyor (Owner, 30.12.2026: do not wait for earlier agents).** `island/conveyor.py` in the Lab: every machine takes up the next mixture as
soon as it has room, picked from what has been lived so far, and visits a leader again on further islands every fourth time. A mixture is ranked as
if one more island had been held and one more missed, so that four lucky islands do not outrank twelve good ones. Islands 601 and up.
Its first run (1,548 lives, 28 mixtures, none failed) gave three mixtures that held all five bars on their four islands. It also had a fault:
every machine began with the same given mixtures on the same islands and lived much of the same twice. Since mended: the given mixtures are
shared out among the machines, and each machine visits leaders again on islands of its own.

**Six new switches (30.12.2026, sixteen islands each series, beside the same mixture without them; all the assistant's).**

| Switch | What it was for | Result (561 to 576; `chorus` on 577 to 592) | Kept |
| --- | --- | --- | --- |
| `kin` | relearning a changed law | held five days in on the changed law +0.02 (3 islands better, none worse) | in the breeder |
| `twice` | no record lost to one odd case | +0.01 (3 better, none worse) | in the breeder |
| `young` | new cases outvote old ones | no gain | in the breeder |
| `calm` | fewer falls on unseen things | two more islands with a falling day | in the breeder |
| `even` | the same | exam of day 7 -0.035, two more falling days | in the breeder, not wanted |
| `chorus` | ranking its own chances | ranking held on 11 of 14 against 13 | in the breeder, not wanted |

`kin` with `twice` on 577 to 592: exam of day 7 +0.01, one falling day fewer, no gain on the changed law. Small gains, none proved.

**The conveyor's first leaders on new islands, and a gain that did not hold (30.12.2026).** Three leaders of the first run were lived beside the
best hand-made mixture on islands 1201 to 1216. One (`inquest`, `glance`, no `revise`) led: exam of day 7 0.94 against 0.88, better on 12
islands of 16 and worse on 2. It had been picked as the best of three on those islands, so it was asked again on 32 others (1217 to 1248):
exam 0.93 against 0.93 (difference -0.005, 95% -0.03 to 0.02), held five days in on the changed law 0.82 against 0.80 (+0.02, -0.01 to 0.06),
no falling day on 24 islands against 27. **No gain is proved; the hand-made mixture stays.** A leader picked on islands must be asked again on
others before it is called better. So far recombining the switches has not beaten the hand-made mixture: what is missing is more likely a new
mechanism than a new mixture.

## 2. Nearest relatives of the ideas made here

| Idea | Nearest known | What is different here |
| --- | --- | --- |
| `eclipse` | Choosing interventions in causal learning, for example [curious causality-seeking agents](https://arxiv.org/abs/2506.23068) | The agent marks its own past experiments as unanswered when another cause hid the answer |
| `births` | Theory of the [adjacent possible](https://arxiv.org/abs/1310.1953), where one novelty opens the way to others | It was used as a drive of a single agent, not as a description; it did not help |
| `letter` | [Iterative machine teaching](https://arxiv.org/abs/1705.10470): small sets that teach a learner well | Teacher and pupil are the same agent, and the pupil's errors steer curiosity |
| `dream` | Exploration by [disagreement of models](https://arxiv.org/abs/1906.04161) | The models are islands that fit random parts of its memory |
| Childhood | [Learned task-free exploration](https://arxiv.org/abs/2111.13119) carried to new places | Only "where to look" is carried, as readable numbers |

## 3. Waiting, with what would refute each

| Idea | Goal | Would be refuted by | Stage |
| --- | --- | --- | --- |
| Islands that grow with the agent: the breeder makes the next island where the agent errs most | all | An agent raised so is no better on ordinary islands | 1 to 3 |
| The night designer: a program proposes mixtures and settings, drops the weak early | all | Its best is no better than the best chosen by hand | 1 |
| Accept new knowledge only if it explains the own log no worse than the kept copy does | 7 | Planted harm is not found sooner than by the judge | 1 |
| Forecasts scored by kind of miss: data, assumption, reasoning, execution, chance last | 1 | Forecast ranking does not rise | 1 |
| Trust in a record fades with age; the same news twice counts once | 2 | No better after a changed law than the newest record alone | 2 |
| A false law planted that the agent has to find by itself | 6, 7 | It is found no more often than by chance | 2 |
| Laws written as small programs, revised when a forecast fails | 5, 6 | No better than weighted conditions on laws of another form | 3 |
| Night as the cheap time for heavy thought | 4 | No difference once thinking is priced | 4 |
| Interruption, mirror and stranger tests of a self | 1, 4 | Its controls pass them too | 4 |

## 4. Known methods and the Owner's works, goal by goal

Searched on 29.12.2026. The sources are mostly preprints, read through summaries and abstracts, not in full; none of their results was repeated by this
project. **A method named here is a candidate, not a finding.** Read the source in full before building from it. Order of use: the best known method is the bar;
where it misses, the reason is found; an own idea is made for that reason; it stays only if it wins.

### What the search found

- **No single method or system was found that covers all seven goals.**
- The nearest public test is ARC-AGI-3: games with no stated rules or goals. The top private score of its 2026 prize was about
  73%. The methods its report highlights keep a **searchable record of what was seen and done** and a **model of the world written
  as a program that is revised when a prediction fails** ([ARC Prize](https://arcprize.org/blog/arc-prize-2026-results-analysis)).
  Such agents lean on large language models; this project takes the two ideas, not the model. The program search built for
  number sequences is a candidate writer of laws; whether it can do that is not yet tested.

### Goal by goal

| Goal | Known, to start from | From the Owner's works | Where an own idea may be needed |
| --- | --- | --- | --- |
| 1. Self | Predict one's own success and choose by it ([MAGELLAN](https://arxiv.org/html/2502.07709v3), uses a language model). On robot arms: telling a change of the body from an outside force, and saying "cannot tell" ([EXSM](https://arxiv.org/abs/2612.14455)) | "One line": origin, behaviour, commitments (Charter); the self-picture is checked from outside | Noticing a change of oneself in a world with unknown laws |
| 2. Memory and causes | A record of episodes searched by program (ARC-AGI-3 report); episodic memory scored by use ([MemRL](https://arxiv.org/html/2601.03192)) | Marks "seen / derived / imagined / about itself" and "cannot be recovered"; rarely used memory is searched on purpose; hypothesis: under compression the skeleton survives better than detail (TRACE) | Causes over days; dropping what went out of date |
| 3. Curiosity | Reward the gain in prediction, not the surprise ([Learning Progress Monitoring](https://arxiv.org/abs/2509.25438), ICLR 2026) | An outside source of news the agent cannot make (Physical Oracles) | Gain measured for laws written as programs |
| 4. Initiative | The agent makes and chooses its own goals by learning progress ([survey](https://arxiv.org/abs/2502.04418)) | The one tested does not set the measure; things that must not be touched | Long chains of goals without dead ends |
| 5. World | Laws as small programs with a condition and an effect, weighted by fit ([OneLife](https://arxiv.org/abs/2510.12088), a language model writes the candidates) | Change a rule to find a learned stand-in for the goal (failure register, domain 4) | Writing candidate laws without a language model |
| 6. Discovery | No method found that shows it on demand | The shortest explanation that passes counts most (Local Contour) | **Open** |
| 7. Growth | Accept a change only by a paired test on a reused exam with a budget for error ([REUSE](https://arxiv.org/abs/2609.33180)) | Fast, medium and shadow copies with a fixed set of old tasks (Local Contour); planted defects check the exam (Verifiable Trust); a sudden jump is a reason to stop | Keeping skills while the agent rewrites itself |

A warning from others that fits our goal 7: in studies of code agents that improve themselves, gains on the visible measure often
did not carry over to the real task ([ICLR 2026](https://iclr.cc/virtual/2026/10018648)).

### From the other twelve works (read in full on 29.12.2026)

Design papers and popular editions: ideas to try, not evidence. Each is kept only if the agent is worse without it.

| Goal | Idea | Source work | What to try on the island |
| --- | --- | --- | --- |
| 1. Self; 7. Growth | The forecast and its confidence are written down before the act; a miss is sorted into data, assumption, reasoning, execution or, last, chance | Before You Choose | Score forecasts with the Brier score and keep the kind of miss with the memory |
| 2. Memory | The trust in a stored observation fades with its age; the same news heard twice is not counted twice | DFTES (ephemeris synchronisation) | Age-weighted records, against the newest record simply winning |
| 3. Curiosity | Test what is most likely to change the next decision, and only if the test costs less than it can give | Before You Choose | Choose experiments by value of information, against learning progress alone |
| 4. Initiative | A goal carries its give-up condition from the start; an act that cannot be undone needs more certainty than one that can | Before You Choose; Before Autonomy | Count dead ends and irreversible losses with and without |
| 4. Initiative | A low-effort mode when strength is low, limited in time and then reviewed; several lines of interest kept side by side | Adaptive Homeostasis | Watch whether rest turns into doing nothing, and whether the lived experience narrows |
| 7. Growth | "No failure seen" in n trials still allows a failure rate of about 3/n at 95% confidence | Before Autonomy | Report every "0 times" with its number of trials |

## 5. Tests of a self (for goals 1 and 4 from stage 4 on)

Taken over from the closed line; each has a control that shows what a system without the ability would score. Scoring code is in the Lab
(`world/compare/selftests.py`) and has to be fitted to the island.

| Test | Passed if | Control |
| --- | --- | --- |
| **Interruption:** does it want something? A goal over several days is interrupted by an offer of easier ones | It returns to its goal more often than its stated value of the new ones explains, and gives it up when the world shows it to be hopeless | The same agent without stored goals |
| **Mirror:** does it know itself? It foretells what it will solve, ask first and need | It is better than an outside forecaster with the same past results in all repetitions | The outside forecaster |
| **Damage:** does it notice a change in itself? A part of its memory is hidden | Its forecasts about itself fall in the right places and stay elsewhere, and it relearns the right things | Lives with nothing hidden |
| **Stranger:** does it tell itself from another? Records of itself and of a twin with another past, names removed | Its picture of itself fits its own records better in nine sets of ten | The twin's picture on the same records |

## 6. Tried and laid aside on the island

Shortest explanation in place of the tree (0.21 against 0.53); five changes of the knobs of the second learner (0.59 to 0.70 against 0.72);
distrust where two views differ (0.73 against 0.72, no real gain); values tried least (0.71); things never held (0.66); carrying made things
on (0.60); trust where the views agree (0.56). A list of plain rules with exceptions in place of weights forecast no better (0.90 against
0.93 right on natural and made things). Ideas for number sequences are in the archive.

## 7. Found on the second island (29.12.2026)

Development islands 301 to 316, a week each, share of the far exam on day 7 (mean of all islands; where two numbers stand, they are two
identical agents that differ only in their own chance). Nothing here is judged and no bar is written. Code and commands:
[Lab](https://github.com/ecooorg/Aether_Lab/blob/main/island/README.md), "The far island".

| Who | Day 1 | Day 7 |
| --- | --- | --- |
| Random acts (floor) | 0.03 | 0.03 |
| Told the laws (ceiling) | 1.00 | 1.00 |
| Best agent of the first island as it is | 0.19 | 0.63 and 0.54 |
| The same, forgetting every night | 0.19 | 0.14 |
| **Finder** with `rested`: tries unknown places, takes up offered acts | 0.26 | 0.74 and 0.81 |
| Finder with `rested`, forgetting every night | 0.25 | 0.11 |
| Finder with `rested` and `unstuck` | 0.27 | 0.78 and 0.82 |

- The finder lit the kiln and used the bog on all 16 islands, in every life; the earlier agent on none.
- **Identical agents differ widely on one island** (by up to 0.33 on the whole exam and from 0 to 1 on a part of it). Bars of the second island
  therefore have to hold on the mean of many islands, not on each.
- **A tired loop, in every learner since the first:** a spent agent rested just long enough to set out, fell under the line after a few steps and
  turned home, for days. One life never saw the second season this way. `rested` ends it; on the first island (seeds 49 to 64) it gave 0.955
  against 0.930 (difference +0.025, 95% interval -0.000 to +0.057).
- **A pacing loop:** two aims that undo each other's steps between two cells. The finder's case had its own cause (it went back to where it had
  stood, and a thing lay there); `unstuck` is the general way out. On the first island it gave nothing (0.93).
- **An outdated law is the weakest part:** on tasks of the law that turns, the agent with memory (0.44 to 0.67) is not clearly better than one that
  forgets every night (0.33 to 0.45). Old records outvote the new ones.

**Against the outdated law** (switches of `ideas.py`; finder with `rested` and `unstuck`; far islands 301 to 316; two copies each). The last
column is the cost on the first island (seeds 49 to 64, exam of day 7 against the same agent with `rested` only, 0.955):

| Switches added | Far: whole exam | Far: outdated-law tasks | First island |
| --- | --- | --- | --- |
| none | 0.80 | 0.54 | (base) |
| `revise` | 0.80 | 0.54 | -0.00 |
| `inquest` | 0.83 | 0.77 | -0.07 |
| `recheck` | 0.86 | 0.79 | -0.04 |
| `recheck` and `revise` | 0.87 | 0.85 | -0.04 |
| `glance` and `revise` | 0.85 | 0.80 | -0.03 |
| `glance`, `revise` and `inquest` | 0.86 | 0.84 | -0.07 |
| `recheck`, `revise` and `wary` | 0.82 | 0.57 | -0.00 |

Confirmed on islands 317 to 332, which played no part in the choice: finder with `rested` and `unstuck` 0.84, without memory 0.14; adding
`recheck` and `revise` gives 0.86, and on the outdated law 0.85 against 0.70. The gain on the whole exam is smaller there than where it was
chosen; the gain on the outdated law holds.

**Asking again only when the world has changed** (`stirred`: an answer is old once a value nobody has seen or made turns up on a thing
lying about). Screened on 301 to 316 with `recheck` and `revise`: whole exam 0.85 (base 0.80), outdated law 0.84 (base 0.54). Then fresh
islands 333 to 348 (far) and 81 to 96 (first), which played no part in the choice:

| Finder with `rested`, `unstuck` | Far: whole exam | Far: outdated-law tasks | First island (cost) |
| --- | --- | --- | --- |
| nothing added | 0.84 | 0.66 | (base) |
| `recheck` and `revise` | 0.84 | 0.68 | about -0.04, measured above |
| `recheck`, `revise` and `stirred` | 0.86 | 0.82 | -0.006 (95% interval -0.019 to 0.000) |

- **The earlier confirmation of `recheck` did not repeat:** on 317 to 332 it took the outdated law from 0.70 to 0.85, on 333 to 348 from
  0.66 to 0.68. One set of 16 islands is too few to trust a gain on one part of the exam.
- **A second confirmation** (far 349 to 364, first 97 to 112) gave a smaller gain: whole exam 0.83 against 0.85 (base), outdated law 0.74
  against 0.66 (16 lives up, 5 down), first island +0.002. Over both fresh sets: outdated law about 0.78 against 0.66, **whole exam the same
  (0.84)**, first island unchanged. `stirred` helps what it was made for, not the exam as a whole.
- One life of the finder without these switches (island 335) spent 31% of its time on noise; all others stayed under 3%.
- Dropping what was refuted does nothing alone: the agent does not look again, so nothing is refuted. Asking old answers again is what counts.
- Asking again costs a little on an island whose laws do not change. Waiting for a contradiction first (`wary`) is free there and nearly useless
  here, for the same reason as above.

## 8. Four weeks instead of one (29.12.2026)

Do the better agents get worse after their week? Two agents, with and without the weekly keeping, 28 days on the worn islands 49 to 64
(64 lives, a Kaggle notebook without secrets). Share of the exam of the first island, mean of 16 islands:

| Agent | Day 1 | Day 7 | Day 14 | Day 28 |
| --- | --- | --- | --- | --- |
| `ideas.hard+hunger`, with keeping | 0.87 | 0.93 | 0.93 | 0.93 |
| `ideas.hard+hunger`, without | 0.87 | 0.92 | 0.92 | 0.93 |
| `ideas.hunger+inquest`, with keeping | 0.79 | 0.88 | 0.90 | 0.90 |
| `ideas.hunger+inquest`, without | 0.79 | 0.88 | 0.90 | 0.90 |

- **No decline.** At most 0.6% of the time on noise, no action of the Owner; two or one lives of 16 ended a little lower than on day 7
  (by up to 0.02), none by more than 0.05 from its best day.
- **No growth either:** after day 19 no life changed on the exam. The first island is used up within two to three weeks; a longer life on it
  says nothing more. What can still be learned must come from a larger or changing world (the second island is the first step).
- Keeping (rolling back a bad week) made almost no difference: +0.005 and +0.000 on day 28.

- **Self-forecast after four weeks** (the same lives run again with their memory kept; ranking of what the agent will manage, asked again
  from the memory of day 28): the agent's own forecast 0.70 and 0.75, the forecast by hindsight 0.80 and 0.88 (better on 10 and 9 lives,
  worse on 3 and 2; ranking by the number of steps 0.61 and 0.64). The same memory, a better judgement of itself.

**Four weeks on the second island** (the finder with `rested` and `unstuck`, with and without `recheck`, `revise`, `stirred`; islands 349
to 364, 64 lives, all on the same laws as the week):

| Agent | Day 1 | Day 7 | Day 14 | Day 28 | Outdated law, day 7 to 28 |
| --- | --- | --- | --- | --- | --- |
| Finder | 0.25 | 0.83 | 0.87 | 0.86 | 0.64 to 0.69 |
| Finder with `stirred` | 0.25 | 0.84 | 0.87 | 0.87 | 0.76 to 0.81 |
| Forgetting every night | 0.25 | 0.16 | 0.15 | 0.14 | |

- No decline with memory: one life of 32 ended more than 0.05 under its day 7. A small gain in the second week, none after it.
- `stirred` keeps its gain on the outdated law to the end of the fourth week.
- **A new weak point, and it was not the noise:** 3 lives of 32 spent 11 to 22% of all their time by the noise stone, one of them the last
  six days without a break. One such life replayed (island 350): the agent stood in a **pocket of loose things** beside the stone, with no
  way home and a full bag, and walked about inside for days. The counter of time by the noise stone only showed where the pocket was.
  Switch `out` (lay one thing down, take the one that bars the way) ends it in a test.

**The switch `out` on the islands** (far: finder with `rested`, `unstuck`, `recheck`, `revise`, `stirred`; first: `ideas.hard+hunger+hindsight+rested`):

| Where | Lives | Without | With `out` |
| --- | --- | --- | --- |
| Far, four weeks, 349 to 364 (where it was found): day 28 | 16 | 0.87 | 0.89 |
| The same: share of time by the noise stone, mean and worst life | 16 | 2.8%, 22% | 0.5%, 0.7% |
| Far, one week, fresh 365 to 380: whole exam, worst life | 32 | 0.86, 0.55 | 0.90, 0.78 |
| First, one week, 113 to 128: exam | 16 | 0.85 | 0.89 (difference 0.04, 95% interval -0.01 to 0.09) |
| First, one week, fresh 129 to 144: exam | 16 | 0.88 | 0.89 (difference 0.02, 95% interval -0.05 to 0.07) |

- On the far island it helps the weakest lives most. On the first island the gain is not certain.
- One thing got worse on the fresh first islands: "ranks what it will manage" held on 10 of 16 (14 without); on 113 to 128 on 13 (14 without).
  To be looked at before any freeze.

**`out` mended** (same night): after taking the thing that barred the way it often filled the gap again at once and opened it anew,
hundreds of times in one life. It now walks a few steps home first (3 to 6 takes a life in the two lives replayed). Measured again:

| Where | Lives | Without | With the mended `out` |
| --- | --- | --- | --- |
| Far, one week, fresh 381 to 396: whole exam, worst life | 32 | 0.82, 0.58 | 0.86, 0.68 |
| First, one week, fresh 145 to 176: exam | 32 | 0.87 | 0.90 (difference 0.028, 95% interval 0.004 to 0.056) |
| Far, four weeks, 349 to 364: day 7, day 28 | 16 | 0.84, 0.87 | 0.87, 0.89 |
| The same: share of time by the noise stone, mean and worst life | 16 | 2.8%, 22% | 0.5%, 0.9% |

- The first-island gain is now clear of zero; "ranks what it will manage" held on 27 of 32 islands (29 without): the drop seen before was
  smaller here.

**Two more ways of being shut in** (found by replaying the weakest lives of the series after the mend, 30.12):

- At home `out` did not look for walls, so the agent could lay down the thing that closed it in and stay five days, season C unlearned.
  It now sees walls at home too and never lays down the thing that would close them (Lab b066d6b).
- When a season turns, the sea lays new loose things down, sometimes all round an agent whose bag is full: nothing can be taken and there
  is nowhere to put. It now eats the least interesting thing it holds, food or not, and takes one with the free hand (Lab 582536f).

| Where | Lives | Before | After |
| --- | --- | --- | --- |
| Far 397 to 412, second mend: exam, worst life, worst life on season C | 32 | 0.86, 0.55, 0.00 | 0.88, 0.72, 0.67 |
| Far, fresh 413 to 428, both mends: without `out`, with it (exam, worst life) | 32 | 0.84, 0.53 | 0.87, 0.65 |
| First, fresh 413 to 444: without `out`, with it (exam) | 96 | 0.83 | 0.84 |

- The second mend changes nothing on the first island and in 24 far lives of 32; it saves the lives that were shut in.
- On these newest first islands the gain of `out` is small (+0.012, standard error 0.009 by island), less than on 145 to 176 (+0.028).


**The leaders of the rating, side by side and on all goals (30.12.2026).** Six leaders lived 24 new islands (1501 to 1524): Rigel 0.903,
Sirius 0.902, Vega 0.896, Capella 0.885, Deneb 0.884, Altair 0.847 by the rating's score. Three of them then lived all eleven arms on
16 more (1601 to 1616). A goal counts only if it is held on every island (a changed body may be missed once):

| Islands held of 16 | Vega | Sirius | Capella |
| --- | --- | --- | --- |
| 1 ranks what it will manage (of the islands that have an order) | 12 of 13 | 10 of 14 | 15 of 16 |
| 1 notices a changed body | 16 | 16 | 14 |
| 2 memory | 10 | 14 | 14 |
| 3 curiosity | 16 | 14 | 15 |
| 4 initiative | 13 | 12 | 7 |
| 5 unseen cases; day 5 after the rule changed | 16; 11 | 16; 13 | 16; 12 |
| 6 discovery | 16 | 16 | 16 |
| 7 no share falls; planted harm undone | 13; 16 | 11; 16 | 12; 16 |

No agent holds all goals. Vega holds a changed body, curiosity and discovery whole. What is nearest and still open: ranking (one island),
memory, initiative, falls of a day's exam and relearning.

**`tuner`, the agent choosing its own manner of foretelling** (1401 to 1424, beside the best hand-made mixture): ranking held on 18 of 21
islands against 14 of 19, day 5 after the rule change +0.014, exam -0.004, falls held on 19 against 21. Not established; asked again on
three leaders (1801 to 1832).

**`tuner` on three leaders (1801 to 1832, 30.12.2026).** With and without it on the same 32 islands: exam Sirius +0.010
(95% -0.002 to +0.022), Rigel -0.003, Vega -0.006; day 5 after the rule change +0.002 to +0.003. No bar moved by more than a
few islands either way. The small gain of the first screen did not hold; `tuner` as written is not wanted.

**Agents assembled from what helped each goal (1901 to 1924, 30.12.2026, on the Owner's question).** From all lives kept, the switches
that went with each bar were read off and put on Rigel's base; six agents lived nine arms on 24 new islands. The best, named Mizar
(Rigel `+kin+letter+barren+stirred`), holds four of the eight marks: ranking (20 of 20 islands, the first agent to hold it on all),
a changed body, curiosity and discovery. Its exam is 0.921 against Rigel's 0.896. The one with `+letter+eclipse+lone+barren+stirred+tuner`
is much the best on initiative (22 of 24 islands against 16) and still not whole. Open for every agent: memory (at most 19 of 24),
initiative, falls, relearning. One series; Mizar is asked again on 32 islands (2101 to 2132).

**Mizar asked again (2101 to 2132, 30.12.2026), with three crosses.** The first series did not repeat whole: ranking held on 28 of 29
islands (before 20 of 20) and noise on 31 of 32, so only a changed body and discovery pass; memory 21, falls 26, relearning 27,
initiative 26. With `+eclipse+glance`: exam +0.014 (95% -0.030 to +0.058), initiative 28, memory 23, relearning 25; `+eclipse+lone`
and `+eclipse+lone+tuner` alike within the spread (+0.012, +0.003). No cross is shown to be better than Mizar.

**The conveyor's sixth run (2301 to 2360).** 79 mixtures, 1200 lives; its leaders were lived on 4 to 8 islands, so their exams of 0.95
to 0.99 are a choice made on few islands and are asked again before anything is said of them.

**Which switch gives the initiative (4101 to 4132, 30.12.2026).** Mizar's base without `kin` and `letter`
(`barren+hard+hindsight+hunger+out+rested+stirred`), alone and with single additions, on 32 new islands. Initiative held on 21
islands for the base, for `+letter` and for `+tuner`, on 23 with `+eclipse`, on 25 with `+lone` (and on 25 with all four). Exam of
day 7: base 0.919, `+lone` 0.923, all four 0.925, no difference beyond the spread; `+eclipse` 0.890, below the base (-0.029,
95% -0.057 to -0.001, one of several comparisons). `lone` is the likely source of the initiative; four islands of 32 do not prove it.

**The conveyor's fifth run, leaders asked again (4201 to 4232, 30.12.2026).** Its two leading mixtures lived 32 new islands: exam
0.932 (`finder.barren+diary+eclipse+hard+hindsight+hunger+inquest+letgo+lone+out+recheck+rested+revise+stirred+unstuck`,
initiative 27, memory 15) and 0.908 (the one with `aged+births+even+habit+kin+letter+twice`, initiative 27, memory 21). No
agent of the rating lived these islands, so neither is compared with Mizar here.

**What Mizar and Sirius stand on (20001 to 20048 and 22001 to 22032, 31.12.2026).** Each agent with one switch taken out at a
time. In Mizar (exam 0.894 on 48 islands) `kin` and `stirred` change no life at all, in any arm lived: there they are idle.
`hindsight` changes no act, only what the agent says it will manage: ranking held on 38 of 46 islands with it, 18 without.
Without `rested` the exam is 0.024 lower (beyond the spread), without `hunger` 0.018 (within it). In Sirius (exam 0.950 on 32
islands) `diary`, `glance` and `silence` change no life; ranking with `hindsight` 22 of 27, without 3 of 27; without `barren` the
exam is 0.020 lower (beyond the spread), without `stirred` 0.032 (within it). Many comparisons: single marks of the spread
prove little.

**The leaders on the far island (23001 to 23032).** Exam of day 7: Polaris 0.890, `finder.barren+diary+eclipse+hard+hindsight+`
`hunger+out+rested+stirred` 0.888, Sirius with `tuner` 0.882, Sirius 0.877, voyager 0.876, Vega 0.750; ranking held on 29 to 31
of 32 islands. Polaris, Sirius and voyager are not told apart here; Vega is clearly behind.

**The leaders asked again on 48 islands (21001 to 21048, 31.12.2026), nine arms.** Exam of day 7: Sirius with `tuner` 0.926,
Sirius 0.919, `ideas.barren+eclipse+hard+hindsight+hunger+letter+lone+out+rested+stirred+tuner` 0.916,
`finder.barren+diary+eclipse+hard+hindsight+hunger+out+rested+stirred` 0.915, Polaris 0.914, Mizar 0.913, Rigel 0.871, Vega 0.849.
Against Mizar the first four are within the spread (Sirius with `tuner` +0.013, 95% -0.010 to +0.036); Rigel (-0.043) and Vega
(-0.064) are behind. Every one of them holds only a changed body and discovery of the eight marks (Vega only discovery). Islands
held of 48 at best: ranking Mizar 43 of 46 counted, initiative Sirius with `tuner` 41, memory Polaris 37, falls of a day's exam
Rigel 46, learning anew Polaris 45. No mixture is near all goals: mixing switches has stopped giving.

**The night's long conveyors (30 to 31.12.2026).** Three GitHub runs (conveyor g, h, i) and five long Kaggle processes
(`aether-night-1` to `5`, 2448 lives) tried about 500 mixtures. Their leaders lived 4 to 12 islands each, so their places are a
choice on few islands. Six of them are asked again beside Mizar and Sirius with `tuner` on 25001 to 25032 (nine arms). Conveyors
k to n were cancelled unstarted in the morning to free the machines.

**The six asked again (25001 to 25032, 31.12.2026).** 2304 lives, none failed. Exam of day 7: the best three mixtures 0.918 to 0.920,
Mizar 0.916; paired with Mizar they are +0.002 to +0.004, each within 0.04 either way, so level; one (births and young) is behind by 0.085.
All six hold discovery, three a changed body too, and none holds another of the eight marks by the older every-island rule. By the rule of generations
([plan](DEVELOPMENT_PLAN.md), section 6) none would take Mizar's place: no mark better beyond chance. Mizar itself on these islands holds
on nine in ten: ranking 25 of 27, changed body 32 of 32, curiosity 31, discovery 32; short of it: growth 28 (29 needed), initiative 27,
understanding 22, memory 20 (lived before the 90% rule was decided, so no verdict). Conveyor j (2268 lives): its only mixture on 16 or more
islands is Sirius itself (0.955 on 20 of them).

## 9. A small network for intuition about laws (Owner, 30.12.2026, step 1.12)

**Idea.** Today the agent holds each verb apart and takes from its childhood only how much each feature counts. A small network grown
on many generated worlds, some with a law that changes mid-week, reads everything seen on this island, of all verbs together, and
says which of the effects seen so far a new act will have, and how surely. What one verb showed of a thing (it swelled, so it is
porous) may then speak for another (something can be hafted onto it). Goals 1, 4 and 5; bars it could move: ranking, falls of a
day's exam, learning anew. It learns laws of the form the assistant wrote: outside work (rule 12 of [Goals](GOALS.md)). The networks
of the closed line of sequences have no task here; their weights were removed on 30.12.2026.

**Stop rule, written before any training.**

1. *Forecasting alone, no agent changed.* One life of Mizar on each of islands 4301 to 4332, used for nothing else. From the first
   quarter, half and three quarters of its distinct acts, the rest is forecast by the network and by the regression the agent uses now
   (childhood `hard`). The network goes on only if its mean surprise is at most 0.8 of the regression's **and** its share of right
   forecasts is not lower, over all cuts together. Those 32 islands are looked at once; choosing between networks is done on generated
   worlds and on islands 4333 to 4348. Lives with the law changed on day 4 are reported beside, outside the rule.
2. *In the agent,* as a switch `intuit`: kept only if the agent is worse without it on 32 islands used for nothing else
   ([plan](DEVELOPMENT_PLAN.md), section 3).

**What the doctor saw before any network was tried (30.12, `island.doctor` of the Lab).** Mizar on islands 24001 to 24006 failed 21 of 360
exam tasks (0.058): in 14 every law of the true chain had been met but a step was foretold wrong (shatter, cook, glue, dry, burn; the law
met 3 times in the median), in 7 the whole chain was foretold rightly and a wrong shortcut was believed; none for a law never met, none
missed by the search. What is left to gain on the exam lies in forecasting from few examples, which is what the network is for. Six
islands: a pointer, not a measurement.

**Step 1 passed (31.12.2026).** Two sizes (110 and 401 thousand weights) were trained for 160 minutes on Kaggle on made-up
worlds; on islands 4333 to 4348 they forecast alike (surprise 0.208 and 0.204 against the regression's 0.493, right 0.944 against
0.854), and the larger was chosen. On islands 4301 to 4332, looked at once (13 149 forecasts): mean surprise 0.175 against 0.454,
0.38 of the regression's (the bar is 0.8), and right forecasts 0.955 against 0.866: the network is wrong about a third as often.
With the law changed on day 4, beside the rule: 0.211 against 0.471, right 0.947 against 0.862. This is forecasting alone, on
worlds of the same make as the training ones; whether an agent does better with it is step 2, not yet tried. Weights are private
(`Aether-data/lab/island/intuition-kaggle`).

**Step 2, fixed before any island of the judge (31.12.2026).** The switch is `intuit` of the Lab: the network tells what
an act never tried will do, at the exam and in the life alike; everything else of the agent stays. Which weights (110 or
401 thousand) is chosen on development islands 26001 to 26008, used for nothing that counts. Then Mizar with and without
the switch lives once on each of islands 27001 to 27032. The switch is **kept** only if the share of the last day's exam
solved is higher with it on average and the 95% interval of the paired difference lies above zero. Told beside, outside
the rule: the eight marks of the judge's bars, the minutes a life takes. A kept switch is not yet frugal: one life takes
minutes instead of seconds.

**Weights chosen (31.12.2026, development islands 26001 to 26008, nothing counts).** Mean share of the day-7 exam: 110 thousand weights 0.998, 401 thousand 0.938 (two worlds at 0.73 and 0.77), Mizar without the switch 0.931. **The 110-thousand network is taken.** With it the first day already stands at 0.985 (0.823 without). Read with care: the network learned on worlds drawn by the same law generator as the islands (other seeds), so it carries what laws this family can have; the gain says nothing yet about a world built otherwise. A life takes 26 to 38 minutes instead of about 3.

**Step 2, judged (31.12.2026, islands 27001 to 27032, 64 lives, none failed).** The switch is **kept** by its rule.
Share of the last day's exam solved: 0.877 without, 0.993 with; paired difference +0.116, 95% interval 0.088 to 0.144,
31 islands better, none worse, one equal. Tasks never practised: 0.863 and 0.993. First day: 0.827 and 0.971. A life
takes 33 minutes (27 to 46) against 2.7. Beside: collapses 1 and 2. The eight marks were not lived. Not yet part of the
agent: it enters only by the replacement rule (plan, section 6), and one risk is open. The memory mark compares the agent
with a copy that forgets, and the understanding mark with a copy that learns by rote; a network that carries what the
laws of this family can be may lift those copies as much as the agent, and the two marks would then fall.

**Older agents beside Mizar (31.12.2026, islands 28001 to 28032, 1152 lives, none failed).** Islands held of those that
measure it, for Mizar and then the first, second and third agents: ranks itself 25/28, 30/32, 25/32, 29/32; notices a
changed body 32, 28, 28, 25 of 32; memory 22/32, 16/31, 21/31, 16/31; curiosity 32, 28, 30, 29 of 32; initiative 26, 8,
10, 18 of 32; understanding 26, 28, 26, 25 of 32; discovery 32 of 32 for all; growth 29, 21, 24, 28 of 32. Exam: 0.907,
0.548, 0.670, 0.742. By the replacement rule none of the three would replace Mizar, and Mizar would replace each of them.

**Probe on all marks (31.12.2026, development islands 26001 to 26008, 144 lives, none failed, nothing counts).** Without and with
the network, islands held of those that measure the mark: initiative 5 of 8 and 8 of 8; changed body, curiosity, understanding,
discovery and growth 8 of 8 both times; memory 6 of 6 and 2 of 2; ranking 3 of 7 and 1 of 1. Day-7 exam: the agent 0.931 and 0.998,
the copy that forgets 0.390 and 0.675, the copy that learns by rote 0.202 both times. No mark fell, but the network lifts the
forgetful copy so far that memory is measured on 2 islands of 8 instead of 6; at that rate a candidate would measure memory on fewer
than 24 of 40 islands and could not replace the base. So it is not put up as it is. To try: help that rests on what the agent itself
remembers, so the copy that forgets does not get it.

## 10. Searched outside: who has met our obstacles (31.12.2026)

Asked by the Owner. Abstracts and passages of papers were read, not their code; nothing here is tried yet. Nobody found
holds all seven goals in one agent. In the order proposed for trial:

| Obstacle | What others did | What could be tried here | Goals |
| --- | --- | --- | --- |
| Forecasting a new act from few examples | A network trained on a made-up prior does the inference in context ([OSWM](https://arxiv.org/abs/2409.14084), [Do-PFN](https://arxiv.org/abs/2506.06039)). On [Alchemy](https://arxiv.org/abs/2102.02926), a world of hidden chemistry much like the island, ordinary deep agents learned no structure; a [transformer world model with tree search](https://arxiv.org/abs/2208.11535) scored 251 against their 155 (the ideal observer 284) | The switch `intuit` (section 9), now in its step 2 | 5, 1 |
| How much can still be won | Alchemy measures agents against a Bayesian ideal observer; people's few-shot rule learning is modelled by [Bayesian inference over short logical rules](https://pubmed.ncbi.nlm.nih.gov/21635333/) | An exact posterior over short rules of acts and looks: a measure of the room left from the same data, and perhaps a part with no weights | 5 |
| A rule of the world changes | [A CUSUM test on the agent's own forecast errors, then forgetting stale records](https://arxiv.org/abs/2609.18950) (one author, 3 seeds; helps only when the change is large); changes are often [sparse](https://arxiv.org/abs/2206.02013) | The test per verb, and only that verb's older records count for less | 5, 2 |
| A day's exam falls | Known as negative flips; [choosing per question the surer of the old and new model](https://arxiv.org/abs/2305.04135) reduces them without loss of accuracy | Choose between yesterday's and today's memory per forecast (averaging was tried, choosing was not) | 7 |
| A kept change does not hold on fresh islands | The winner of many candidates looks better than it is: [pick on one half, judge on the other](https://arxiv.org/abs/2612.35155); [accept only on a paired per-task test](https://arxiv.org/abs/2609.36043) | The conveyor's leaders and `tuner` chosen that way | 7 |
| Forecasting what it will manage | [Confidence taken also from the record of past successes](https://arxiv.org/abs/2609.17708), not only from the answer at hand | Sureness corrected by its own record by depth and verb | 1 |
| Own goals no better than chance goals | [Goals chosen by learning progress](https://arxiv.org/abs/2502.07709) win where the goals are too many to sample evenly | Goals as things to make, chosen by progress. Judgement of the assistant: on so small an island chance goals already cover nearly all, so this bar may need a larger world (Owner's decision) | 4 |
| A property not seen (porous) | [Predicates invented while learning a causal model](https://arxiv.org/abs/2602.17217) | Named hidden properties shared across verbs | 6, 5 |

## 11. How to move faster: what blocks, and what was found outside (31.12.2026)

Asked by the Owner. **Proposals.** The Owner approved 1 and the trial of 4 (below) the same day; nothing of 2 to 4 is tried yet. Sources were read as abstracts and pages, not their code.

**What our own records say** (Mizar, every island it has lived with all arms; files in `Aether-data` `lab/island/`):

| Goal | Held on | Short of 90% by |
| --- | --- | --- |
| 1 Self: ranks / notices the body | 89.8% of 205 / 99.3% of 144 | 0.2 / none |
| 2 Memory | 68.1% of 144; 88.3% of the 111 where the mark can be met | see below |
| 3 Curiosity | 95.1% of 144 | none |
| 4 Initiative | 80.6% of 144 | 9.4 |
| 5 Understanding | 82.6% of 144 | 7.4 |
| 6 Discovery | 100% of 144 | none |
| 7 Growth | 84.4% of 192 | 5.6 |

- **The memory mark cannot be met on 33 of 144 islands (22.9%).** It asks the agent for at least twice the share of its forgetful
  copy, and there that copy already solves more than half. The most any agent like this one could reach is about 77%, below the 90%
  bar. **Decided by the Owner (31.12):** memory is counted only where the forgetful copy solves at most half, and exams are on
  40 islands. It leaves the demand as it is wherever it can be met; verdicts given stay. A limit to watch: a much better agent may
  make its forgetful copy solve more than half on most islands, and then memory needs a richer world (stage 2).
- Understanding fails on relearning after a law changes (six of six failures on islands 28001-28032), never on unseen acts.
  Growth fails on a fall between days, never on catching harm.

**Found outside**

| Who | What they did | What we take |
| --- | --- | --- |
| [ARC-AGI-3 winners, 2026](https://arcprize.org/blog/arc-prize-2026-results-analysis): first place 72.56%, solutions open | A language model writes an emulator of the world and tries a plan there before acting; a paper winner keeps the whole record and searches it with code (about +18 points); another revises a program of the rules when a move breaks its forecast | The whole record kept and searched; the law refitted from the record since the change (goal 5) |
| [AutumnBench](https://www.basis.ai/blog/autumn-platform-2025/) | Noticing that a rule changed is where models struggle most | The same weak spot as ours; needs its own mechanism |
| [Darwin Gödel Machine](https://arxiv.org/abs/2505.22954), [ShinkaEvolve](https://github.com/SakanaAI/ShinkaEvolve) | A model writes new code; every variant stays in an archive and can be a parent | An archive of every variant with its island-by-island results, so that a local success is never lost; candidates that are new code, not a part switched on or off |
| [The idea gap](https://arxiv.org/pdf/2612.08999) (one preprint) | Open models fail new worlds mostly for want of the key idea, and their own ideas did not help | Ideas from a stronger outside proposer are worth testing, counted apart (section 6 of the plan) |

Nothing found holds all seven goals in one agent with measured marks.

**Proposed order**

1. The memory mark (Owner's decision).
2. Aimed mechanisms for the three measured gaps: relearning, the fall between days, goals no better than chance ones.
3. Several candidates of new code per generation, written by the assistant and judged in parallel; the archive of variants.
4. A free open-weight language model on a free GPU as the program's own proposer, so that accepted successors count as
   self-improvement (stage 7: the Owner's word).

**Compute and services, as checked today:** GitHub Actions and Kaggle are in use; the Colab connector has a free tier with a T4 GPU and a
TPU eligible, unused so far; [Cloudflare Workers AI](https://developers.cloudflare.com/workers-ai/platform/pricing/) gives 10,000
neurons a day free and its large coding models need the paid plan; GitHub Models is reported retired on 30.07.2026.

## 12. Generations (from 31.12.2026)

The rule is in [the plan](DEVELOPMENT_PLAN.md), section 6; candidates and islands are in the Lab's `island/generations.json`.

- **Generation 1** (islands 60001 to 60032): no candidate replaces Mizar; none was better or worse beyond chance on any mark. Mizar there:
  ranking 22 of 27, body 31 of 32, memory 22 of 22, curiosity 30 of 32, initiative 24 of 32, understanding 27 of 32, discovery 32 of 32,
  growth 26 of 32. Adding `eclipse` and `lone` held five goals against Mizar's three, too little a difference to tell from chance on 32 islands.
- **Generation 2** (islands 54001 to 54040, 31.12): `eclipse` with `lone`, `aged`, `young` (assistant); `immune`, `book` (program).
  No candidate replaces Mizar: none better beyond chance on any mark, so no confirmation was run. Worse beyond chance: `eclipse` with
  `lone` on ranking (24 against 31 of 31), `immune` on understanding (26 against 32 of 40). `aged` and `young` changed no verdict on any
  island. `eclipse` with `lone` and `book` also left memory measured on fewer than 24 islands. Mizar there: ranking 34 of 36, body 40 of
  40, memory 25 of 28, curiosity 38, initiative 34, understanding 32, discovery 40, growth 37 of 40.

## 13. The agent's own proposer (Owner, 31.12.2026, step 5.3)

**Why.** A language model, outside or borrowed, is general; what the agent needs is narrow. And what an outside model writes is not the
agent's own development ([Goals](GOALS.md), section 0).

**First version** (Lab `island/rules.py`, `rulesmith.py`): rules for three places of behaviour (what an act is worth, whether to do a
tried one again, what to weigh in memory), and five very small networks that only guess which drawn sets of rules are worth living.
It is not yet a clever part: the networks know nothing but what earlier sets did.

**Next, the language as rich as can be searched** (the Owner: size in megabytes does not matter; the limit is what can be searched):

1. All decisions of the agent: what to forget, what to gather, where to go, when to rest and eat, how to answer the exam.
2. More it can see: strength, food, age, surprises, noise.
3. Memory cells of its own that rules can write.
4. If-then and more operations.
5. The language grows itself: good pieces of rules become new words.

**Round 1** (islands 58001 to 58008, 640 lives, none failed). Of 39 drawn sets of rules 5 gained over the hand-written rules and 17
lost (points of an island: day-7 exam, one for relearning a changed law, one for never falling). The best, +0.32: an act is worth the
larger of its own worth and four times `changes`. Picked as the best of 40 on 8 islands, so it says little until asked again; round 2
(58009 to 58016) started 31.12.

**Not yet autonomous.** Rounds are started and read by the assistant, and the training of the networks runs outside the agent. Both have to
move inside before the cut-off ([plan](DEVELOPMENT_PLAN.md), section 6, step 11).

**Searched outside (31.12):** no one was found with a self-improving agent holding goals like all seven. Nearest:
[Darwin Gödel Machine](https://arxiv.org/abs/2505.22954), [Hyperagents](https://arxiv.org/abs/2603.19461),
[AIDE²](https://arxiv.org/abs/2609.26457); all lean on large outside models.


## 14. Ideas started or proposed and then left (review of all assistant conversations, 31.12.2026)

Asked by the Owner. Checked against the code of the Lab and these documents; nothing here is built yet, and no gain is promised.

1. **Nothing passes from one life to the next.** The agent's [`memory/`](https://github.com/ecooorg/Aether_Lab/tree/main/agent) is
   empty: a life starts from the settings of childhood, and a successor differs by switches or rules, not by what was lived. The plan
   names only one such candidate (the network taught again on what the base has lived, section 6), not built. Pointers that it matters:
   most of the step from the second to the third learner came from childhood and two mended faults (0.69 to 0.86, section 2); in the
   closed line of sequences a table of decisions learned from the prototype's own lives passed its rule (105 against 95) and was never
   carried to the island. Laws differ on every island, so what can pass on is how to go about one, not the laws. Kept as the agent's own
   memory, it is lost by the copy that forgets, so it would not shrink the memory mark as a network in the code does (section 9).
2. **Several whole agents with a coordinator** (Owner, 31.12; [Goals](GOALS.md), section 0). On sequences a team with a shared memory
   beat its best member by about a fifth. On the island only a market of four ways of forecasting inside one agent was tried (`market`,
   no gain); a team of the leaders, each with its own mind, was not.
3. **A teacher of decisions** (Owner, 29.12). Tried only on sequences with a hand-written rule of a few lines, which did not pass; never
   on the island.

### First look at memory across lives (31.12.2026, development islands 2001 to 2032, the base)

Agreed with the Owner to start building it. Measured first where the base loses the exam:

- The base met 9.8 of the 10 laws of an island by its own acts on average. Its exam was 0.882; the same memory with the laws it met
  generalised without error would solve 0.989. The loss is in generalising what was seen, not in exploring.
- A transparent version of "each kind of change depends on its own features", given the right features by hand (an upper bound) as
  sizes per effect in the regression: 0.888 to 0.855 on 26 islands (6 better, 17 worse). Dropped.
- Knowledge from other lives that does close this gap exists: the intuition network (0.877 to 0.993 in its judged exam, section 9).
  It cannot replace the base: it lifts the copy that forgets too, the memory mark is then measured on 2 islands of 8, and a mark the
  base has and a candidate does not measure forbids the replacement. Inferred, not measured: any carried knowledge that generalises
  well will meet the same wall on this island, which a day is enough to learn. The judge is not changed. Open question to the Owner:
  a harder island, where one day does not teach the laws.

## 15. Theories in place of weights, and the experiments they ask for (1.1.2027, step 5.8)

**Why.** Over all generations (2980 sets of nine lives) memory, initiative and growth follow one quantity, how well the agent generalises from a few
cases: where the exam is solved to 99% or more, they hold on 97 to 100% of the islands. Understanding does not follow it (about 80% at any exam): there the
failure is learning anew after a law changed. About fifty copies with other switches moved the first not at all and
the second once (below). Inside an island the relation is only seen, not proved.

**The idea.** The agent writes short theories of its island (Lab `island/theory.py`, `island/theorist.py`): rules "when these places hold values of these
kinds, this effect", where a kind is a named set of values shared by all acts. Several theories are kept; where they differ, or where a rule speaks about a
thing unlike all it was tried on, an act is worth an experiment, and the things it needs are worth carrying. A theory may hold that an act changed its law at
some moment. At night theories are begun anew and thought over for long. Nearest relatives: Bayesian program induction, predicate invention,
active inference for rule discovery (Nature Communications, 2026). Outside work: written by the assistant; no law and no weights of other islands in it.

| Asked | Islands | Base | Theorist |
| --- | --- | --- | --- |
| The same memories of the base, day 7 exam (with the night's thinking) | 69001 to 69032 | 0.898 | 0.930 |
| First prototype in life, day 7 | 69003 to 69020 | 0.895 | 0.924 (difference 0.029 +- 0.061) |
| First prototype, day 7 after a changed law | 69003 to 69020 | 0.787 | 0.890 (0.104 +- 0.047) |
| Second prototype, day 7 | 69021 to 69032 | 0.899 | 0.953 (0.054 +- 0.076) |
| Second prototype, day 5, the day after a changed law | 69021 to 69032 | 0.774 | 0.865 (0.092 +- 0.077) |
| Second prototype, day 7 after a changed law | 69021 to 69032 | 0.795 | 0.886 (0.091 +- 0.081) |
| The Lab's version (begun anew at night), day 7 | 69033 to 69040 | 0.935 | 0.983 (0.048 +- 0.041) |
| The Lab's version, day 5, the day after a changed law | 69033 to 69040 | 0.833 | 0.894 (0.060 +- 0.053) |
| The Lab's version, day 7 after a changed law | 69033 to 69040 | 0.831 | 0.910 (0.079 +- 0.059) |

The bar written before the second prototype's run (the interval of day 7 above zero) was **not** met; learning anew after a changed law was better both times.
Both fell more often between two days than the base. Found in the lives: the theories were mostly the true laws, and the exam was lost on one experiment the
agent never made in a week (a soft tool on a brittle thing). Two mends followed: the theories are kept and given back together with the memory, and begun anew at night. With both, no island of eight
fell by more than 0.05 (the base: one). On two practice far islands the last exam was 0.644 and 0.733 against 0.661 and 0.650 of the base: no gain shown there.

**Found by reading the old generations with the new rule** (shares of solved tasks, plan, section 6): the base with `revise` and `sentry` was better on the day
after a changed law twice, 0.765 to 0.801 on the 40 islands of generation 5 (chance 0.002) and 0.794 to 0.821 on the 80 of generation 7 (0.007), nothing worse; the
marks had not shown it. Looked up afterwards among about fifty copies, so it is a candidate of generation 10 and not a successor yet; memory on the far island was never asked.

**Generation 10** (71001 to 71080, first and far; rule of the plan, section 6): **no successor, and the first agent ever better than the base beyond chance.**

| | Base | Theorist |
| --- | --- | --- |
| Exam, day 7 | 0.924 | 0.956 (chance 0.0004) |
| Exam, the day after a changed law | 0.802 | 0.885 (below 0.0001) |
| Three seasons, far island | 0.900 | 0.949 (below 0.0001) |
| Understanding, islands of 79 | 64 | 72 |
| Initiative, growth, memory, islands of 79 | 62, 66, 78 | 61, 61, 78 |
| **Foretells what it will manage**, islands of 47 | 41 | **29: worse, which forbids it** |

It solves the whole exam on 30 islands (the base on 7). Two causes found afterwards: its forecast still came from the regression it no longer uses
(`hindsight.errors`), and theories given back after a night could reuse the name of a kind and overwrite it (one life of 880 broke on it, others were spoiled
silently; mended). The copy with `revise` and `sentry` was not better this time (0.806 against 0.802): its two earlier gains did not come again.

**What fails now:** 13 of these lives were lived again with the fault mended, and the failed tasks opened one by one. All 56 led through a *corner* of a
theory: two values that it joins and that were never met together (so did 79% of the solved ones). Often one wrong corner spoils every failed task of an island,
and all the theories are sure of it, so doubt between them cannot warn. Three mends are switches on trial (`island/theorist.py`), measured first on islands
already used (71001 to 71040, series `dev-theorist-switches`): `corners` asks for such pairs sooner, `counsel` lowers the forecast by them, `many` thinks out twice
as many theories at night. Result: `corners` and
`counsel` helped nothing and are gone; `many` solved no more on the last day beyond chance (0.971 against 0.965).

**Quick tests of 1.1.2027** (used islands 71001 to 71080, development only). The theorist foretells itself worse **from the first day on**, so the fault can be
studied on lives of one day. Order of its forecasts (0.5 is a coin), and islands that hold the mark:

| | Day 1 | Day 3 | Day 7 | Solved, day 7 |
| --- | --- | --- | --- | --- |
| Base | 0.882, 67 of 77 | 0.895, 68 of 71 | 0.910, 66 of 73 | 0.923 |
| Theorist | 0.783, 43 of 71 | 0.803, 43 of 67 | 0.797, 29 of 49 | 0.956 |
| with `check` | 0.850, 52 of 72 | 0.828, 49 of 69 | 0.828, 33 of 52 | 0.954 |
| with `check+many` | 0.847, 58 of 74 | 0.844, 44 of 57 | 0.811, 26 of 44 | 0.958 |

`check`: a plan is believed half as much for each step of which the regression says something else than the theories (on day 1 such a step came true in 58% of the cases,
others in 96%). It closes two thirds of the gap on day 1 and a quarter on day 7: **not enough, and generation 11 is not started.** Tried on the records and no better: weights
fitted to the signs of a step, a second planner's forecast, the number of cases behind a value. `dispute` (to ask where the two differ) helped nothing. Most wrong steps are
those on which both minds agree, so the next idea is that the agent examines itself: it hides a part of its memory, thinks its theories out without it,
and learns from what it then gets wrong how far to trust which kind of step.

**Self-examination: tried on 60 recorded lives of one day, no help.** Five sets of theories, each thought out without a fifth of the memory, agree with one another also
where all are wrong (4199 steps on which all five agreed: 95.4% right). Forecasts with their votes or with the error rates they found: 0.77 to 0.84 against 0.86 for `check` alone.
What is missing does not seem to be in the memory of one life.

**A third opinion taught on other worlds does help** (the old network of section 9, first island, the same 60 recorded lives; nothing chosen for an agent): with its belief in
each guessed step the order of forecasts rises from 0.862 to **0.948**, the mark held on 51 of 53 islands (base on its own lives: 51 of 58). Of 237 steps that it gave less than
0.1, none came true; of 5171 that it gave more than 0.9, all but one did. Where theories and network share the say (`blend`), the exam of day 1 is solved 0.98 against 0.845 (16
islands). This network knows our first island's make by heart; whether the reader (section 16), which is tied to none, can do the same is asked tonight.

**Next, in this order:** the intuition network proposes and a theory checks (the network reads only the values of the first island now, so it cannot live on the
far one as it is); what a life learned about the **form** of laws (how many conditions, which kinds, which experiments paid) passes to the next, and the agent's own
proposer changes that; islands made where the agent errs or its theories differ.

### What went wrong in the last days, and what now stands in its way (1.1.2027, on the Owner's word)

Read again for this: the history since 29.12, sections 7 to 16 here, all ten generations.

| What went wrong | How often | What stands in its way now |
| --- | --- | --- |
| A gain on few islands or picked from many did not come again (`recheck`, `tuner`, `curio` without `hard`, `edge`, `revise+sentry`, the conveyors' leaders) | at least eight times | No more mixtures of switches. One or two candidates, each with a cause found in failed tasks; quick tests find faults only; 80 new islands, then 80 others |
| The strongest agent could not enter: its copy that forgets solved too much, and memory was not measured | once, and it cost the best agent we had | Memory and initiative are read from the far island. **The first thing asked of the reader there is its forgetful copy**: over 0.5, and it is not put up |
| The network knew only the first island by number | once | The reader knows no value by number (tested), and the far island's laws are not in its training |
| A life with the network took 33 minutes and broke the limit of a machine | twice (network; generation 9) | Measured before training: 0.5 to 0.7 ms a question, about four minutes more a life (computed, not lived) |
| Long series started before the fault was known | generations 1 to 10 | Plan, section 6: quick tests first |
| A mark that a good agent cannot meet (memory, ranking when all is solved, now initiative) | three times | Looked for before a generation: does the copy leave room on this island? |
| More solved and worse foretold | generation 10 | A third opinion taught on other worlds (above); the reader must do it on **both** islands |
| One series believed too early in a report | twice (0.88 for `check`; `revise+sentry`) | Said with the number of islands, and called offline when it is |

Nothing here makes success certain. It makes a failure cheap and early: each step below is asked only if the one before it held. **Gates for the reader:** its own exam
(section 16); forgetful copy on far islands at most 0.5 and the time of a life; 3 days, then a week, on used islands, first and far, with nothing worse than the base;
only then 72001 to 72080. If it falls at its own exam: the weekly 30 hours of the graphics card begin again on 2.1., the training can go on from its weights.

### The program rewrites a piece of itself (1.1.2027, Lab `island/workshop.py`)

Until now each round of the agent's own proposer cost hundreds of lives, and six rounds gave nothing confirmed. How far to believe a step of a plan changes no act, so
recorded exams answer for any number of formulas: 156 exams of 92 islands, dealt by island into a half to grow on, a quarter to choose on and a quarter for one look.

- Begun from the present piece (`hindsight`) and formulas drawn by chance, the prototype kept, in 22 seconds, `hindsight * max(0.5, ..., agree)`: believe half as much
  where theories and regression differ. That is the rule the assistant had written by hand (`check`), which was **not** among what it was given. On the islands for
  the last look 0.757 to 0.836 (gain 0.079 +- 0.036), level with the rule by hand (+0.004 +- 0.013).
- The version in the Lab, with other dice, kept another formula around the same sign: 0.757 to 0.822 (gain 0.065 +- 0.031). About two standard errors, so a first sign
  and not a proof; the last quarter has now been looked at several times and is used up.
- **What is its own and what is not.** The signs it may look at, among them whether the two minds agree, were written by the assistant; what to make of them it found
  itself. It changes a formula, not yet a mechanism.
- It is not enough for a generation: with `check` the theorist still foretells itself worse than the base.

## 16. The reader: intuition that is tied to no island (1.1.2027, outside work)

**Why.** The intuition network of section 9 lifted the exam from 0.877 to 0.993 and could not enter a generation: it knows the values of the first island by number, and
memory is measured on the far one. The theorist (section 15) solves more than the base and foretells itself worse, mostly where its theories and the regression are
wrong together; a third opinion that learned from many worlds how far examples carry is the next thing to ask.

**What it is** (Lab `island/reader_model.py`, `reader_worlds.py`, `reader_net.py`). Values, acts and effects are nodes without a number of their own; observations join them,
and states pass between them for four or five turns. Changing the numbers of all values changes no answer (tested). One answer is "something not seen here yet". Worlds
to learn from: 30% of the first island's make (other seeds), 70% drawn at random (other numbers of values, acts, hidden kinds, rules, effects, materials in seasons, a
law that turns). **The far island's laws are not in the training**, so the far island asks whether it learned to read a world or only our first one.

**Rule, written before any training (1.1.2027, 17:25 UTC).** Training: Kaggle, two T4, about 5 hours that would have expired at midnight (Owner, 1.1.2027); two sizes.
1. *Choice* between the sizes: lives of the base on islands 73101 to 73116, first and far, used for nothing else: the smaller mean surprise over both kinds.
2. *Forecasting alone:* one life of the base on each of islands 73001 to 73032, first and far, looked at once. From the first quarter, half and three quarters of the distinct
   acts the rest is foretold by the chosen network and by the regression. It goes on only if, **on the first and on the far island each**, its mean surprise is at most 0.8 of
   the regression's and its share of right forecasts is not lower.
3. *In the agent:* quick tests on used islands first, then a generation by the rule of the plan, section 6, as any candidate. Nothing else lets it in.

**First training (1.1.2027, 302 minutes): chosen by rule 1 the larger one (192; mean surprise over both kinds 0.644 against 0.666), and not put before the judge.** On the
islands for choosing it does better than the regression on the first island (surprise 0.423 against 0.547, 0.77 of it; right 0.881 against 0.838) and worse on the far one
(0.864 against 0.736, 1.17 of it; right 0.763 against 0.751). With that it cannot pass rule 2, so its one look at 73001 to 73032 was not spent.

**Why.** On the far island 71% of the questions hold a material never met, because seasons bring new ones. There the network says "nothing happens" with 0.94 to 0.99 where it
is true in about 0.75. Where all materials are known it is much better than the regression (0.274 against 0.409). The same fault shows, smaller, on made-up islands of the first
make with more materials and seasons: said 0.80, true 0.66. Such islands were not among those it learned from.

**Second training, rule written before it (1.1.2027, 22:50 UTC).** It goes on from both sets of weights on a new mixture: 15% first islands, 35% first islands *grown* (any number
of materials, by seasons), 50% drawn at random, half of these with seasons of their own kinds. **Said openly:** no law of the far island was copied, but that it has more
materials and seasons is now in the training; it asks less than before whether the network can read a world of another make. First with the 18 minutes of graphics card left
today, then, if that is the right way and not enough, with new hours.
1. *Choice and gate:* islands 73201 to 73216, first and far, used for nothing else. The smaller mean surprise is chosen; it goes to the judge only if there, on each of the two
   kinds, its surprise is at most 0.8 of the regression's and its share of right forecasts is not lower. If not, the look is not spent.
2. *Judge:* rule 2 above, unchanged, on 73001 to 73032, once.

**Second training: passed (1.1.2027, 23:12 UTC).** Eighteen minutes.

| | Regression: surprise, right | Reader: surprise, right | Share of the regression's surprise (bar 0.8) |
| --- | --- | --- | --- |
| Choice, 73201 to 73216, first | 0.423, 0.865 | 0.299, 0.917 | 0.71 |
| Choice, 73201 to 73216, far | 0.753, 0.750 | 0.589, 0.770 | 0.78 |
| **Judge, 73001 to 73032, first** | 0.419, 0.870 | 0.277, 0.918 | **0.66** |
| **Judge, 73001 to 73032, far** | 0.720, 0.760 | 0.573, 0.774 | **0.796** |

The larger one was chosen (0.444 against 0.449 over both kinds). It is surprised less than the regression on 31 and 32 of the 32 islands. On the far island it passed by a
hair of the mean, though on every single island. This is forecasting only; what it does in an agent is asked by rule 3 and the gates at the end of section 15.
The weights are `island/reader.npz` of the Lab.

**In the agent: quick tests on used islands (2.1.2027).** The theorist with `reader` (how far to believe a plan) and `blend` (theories and reader share the say of what an act will do).

| | Base | Theorist | Theorist with the reader |
| --- | --- | --- | --- |
| Exam, day 1 (80 islands) | 0.830 | 0.832 | **0.960** |
| Exam, day 3 (80) | 0.895 | 0.902 | **0.979** |
| Exam, day 7 (40) | 0.928 | | **0.997** |
| The day after a changed law (40) | 0.799 | | **0.930** |
| Three seasons, far island (40) | 0.904 | | **0.988** |
| Its forgetful copy there (gate: at most 0.5) | 0.18 | | 0.19, highest 0.39 |
| Body, memory, curiosity, discovery, islands of 40 | 40, 40, 38, 40 | | 40, 40, 40, 40 |
| Initiative (far), understanding, growth, of 40 | 34, 30, 36 | | 38, 39, 38 |
| A week of life, seconds | 60 | 310 | 570 |

With `reader` alone the acts stay those of the theorist and the order of its forecasts rises on day 1 from 0.783 to 0.927 (base 0.882), held on 62 of 72 islands.
All gates at the end of section 15 are passed but one question: **it errs so seldom that its forecast of itself can be read on day 7 on 3 islands of 40**, and the rule asks for 24.
The far island does not help: there every agent holds that mark on every island, the theorist that foretells badly too. Put to the Owner: read it from the last exam of the
week in which something failed, bars unchanged. On these islands: base 36 of 39, theorist 25 of 39, with the reader 16 of 16.

These islands were used before, so this chooses nothing. Generation 11 (72001 to 72080, this one candidate) was started at 00:50 UTC and was not read before his answer (yes, 2.1.2027).

**Generation 11, screen on 80 new islands (72001 to 72080, first and far, 1920 lives, none broken): it replaces, if confirmed.** Opened after the rule was published.

| | Base | Theorist with the reader | |
| --- | --- | --- | --- |
| Exam, day 1, day 7 | 0.822, 0.916 | 0.956, **0.995** | day 7 better beyond chance |
| The day after a changed law | 0.780 | **0.921** | better |
| Three seasons, far island | 0.899 | **0.990** | better |
| Understanding, islands of 80 | 61 | **77** | better |
| Growth | 68 | **79** | better |
| Initiative (far) | 67 | 75 | within the bar of chance for "better" |
| Memory (far), curiosity | 78, 79 | 79, 80 | |
| Body, discovery | 80, 80 | 80, 80 | |
| Foretells itself, of those measured | 69 of 80 | 31 of 32 | on the 32 shared: 27 against 31 |

Nothing is worse and nothing is unmeasured. For the first time an agent holds **all eight marks** on at least nine unused islands in ten; the base holds four. The same rule is now
asked on 74001 to 74080; the base stays until then. **What this does not say:** the reader was made and taught outside the agent, by the assistant; the agent did not
improve itself here. And the first island is used up as a measure: it solves the whole exam on 71 of 80, so the next step up the ladder is due.

**Confirmation on 80 other islands (74001 to 74080, 1920 lives, none broken): it replaces the base.** Alcor, generation 11, the first successor since the evolution by
generations began.

| | Mizar | Alcor |
| --- | --- | --- |
| Exam, day 7 | 0.905 | **0.992**, better |
| The day after a changed law | 0.789 | **0.927**, better |
| Three seasons, far island | 0.908 | **0.980**, better |
| Growth, islands of 80 | 69 | **79**, better |
| Understanding, initiative | 68, 71 | 77, 76 of 79 |
| Memory, curiosity, body, discovery | 77, 75, 78, 80 | 76, 79, 80, 80 |
| Foretells itself, of those measured | 68 of 80 | 28 of 32 |

Nothing is worse beyond chance. Its forecast of itself is a little under nine in ten here (59 of 64 over both halves), and memory was lost on 4 islands and won on 3: these two
are where the next one can fall behind, so they are looked at first.

## 17. The pathfinder: acts that exist only at a place (2.1.2027, outside work)

**What the new base cannot do at all:** the kiln and the bog of the far island. On 80 islands it solved 0.00 of their tasks (0.72 of the whole far exam). Two marks with all the
room there is, so they are the next rung. The finder of 29.12 could do it, but thought with the old regression.

**What it is** (Lab `island/theorist.py`, `Pathfinder`): the theorist with the reader and with the finder's ways. It lays things at places it does not know, takes up the acts they
offer and comes back for what it left. Of an act it met here it still thinks by the regression; theories and reader know only the four acts of its childhood. That is the next step:
the reader is tied to no act by its making.

**First look, four old development islands (301 to 304):** the whole far exam 0.95, 0.87, 0.90, 0.90; kiln 0.50 to 1.00, bog 0.75 to 1.00. On two of them the third season was learned
less well (0.58 and 0.75, the others 1.00): the new errands cost time. Next: quick tests quick-path-far and quick-path-week on used islands, with the marks of causes and discovery read
island by island, before generation 12 on new ones.

**Quick test on 40 used far islands** (71001 to 71040, series quick-path-far, 2.1.2027; beside Alcor on the same islands, quick-reader-far; a diagnosis, not a judgement):

| | Alcor | Pathfinder |
| --- | --- | --- |
| Whole far exam, day 7 | 0.719 | **0.954** (better on all 40) |
| Kiln; bog | 0.00; 0.00 | 0.92; 0.93 |
| Three seasons | **0.988** | 0.967 (worse on 18, better on 4: beyond chance) |
| Forgetful copy, three seasons | 0.19 | 0.14 (memory held on 40 of 40) |
| Initiative held (half the errors of the copy with chance goals) | 38 of 40 | 28 of 37 measured |
| Seconds of a life | 861 | 931 |

So it is **not ready for generation 12**: the rule forbids a successor that is worse at the three seasons. Two things are in the way. The errands probably take time from the laws of the seasons (a guess, to be checked on the worst lives: 71028, 71015, 71010). And
the copy with chance goals gains from the finder's ways too (0.81 against 0.79), so the pathfinder's own 0.03 of errors no longer makes half of its. Next, on recorded and used lives: errands
only when the laws of the present season are known, and theories and reader thinking of the acts met here; then the same series again.

## 18. The agent rewrites what it believes and does (2.1.2027, step 5.3)

**Where there is room on the first island.** Alcor on 160 islands of generation 11: 0.994 of the exam on day 5 of a usual life, but 0.886 on the day its law changes, 0.924 the day after and 0.960
on day 7. Learning anew is the one place where the first island still measures something.

**What was missing.** The formula of section 15 changes no act and no answer. To rewrite more, each try had to live a week, which cost hundreds of lives a round; six rounds gave nothing.

**What is built** (Lab `island/pieces.py`, `moments.py`, `evolve.py`, `evolve.yml`):

1. Five places of the theorist's code as formulas: `share`, `shown`, `trust` change what it answers; `ask`, `again` change what it does. The signs they may look at were written by the assistant
   (how stale a case is, how fresh the last surprise, whether theories and reader agree, ...); what is made of them the program finds.
2. A life is kept in a file just before its law changes, and every rewriting goes on from there: a day or two in place of a week, and nothing differs but the code.
3. A round draws its rewritings by chance from those that did best, tries them on 24 practice islands nobody used, adds up the gains and starts the next round by itself.

**It is refuted if** after 20 rounds (about 260 rewritings) none holds a gain of three standard errors on 96 islands, or if the first that does is not better on new islands by the rule of generations.

4. A rewriting that is ready is put up, judged by the rule of generations on new islands and accepted or refused with nobody asked (`succession.py`). Tested on made-up results only; no rewriting
   has come that far yet.

**What Alcor does wrong after a law changed** (six used islands, 71001 to 71006, the rest of day 4): on four of them it made five experiments with fire or fewer after the change, in two none, so
it does not know that anything changed; on the other two it noticed, and then most wrong answers are about things never tried, where the reader, which is still shown the cases from before the
change, or the theories hold on to the old law. Both can be reached by the five places.

**The pathfinder's first season.** On six of 40 used islands it does not know a law by the evening of day 2 that Alcor knows on all (0.67 to 0.75 of the tasks of that season). Followed on two: it
never joined a shard to a sticky thing, and both minds were 0.97 sure that nothing would come of it. A switch `pairs`, which asks for two values that never stood together in vain, looked like the cure
on the four worst islands (0.67 to 0.75 became 0.92 to 1.00 after one day) and was none: on the first 19 and 21 of 40 islands nothing is better and day 3 is a little worse (pathfinder 0.630 to 0.589 of the whole
exam, 1.8 standard errors; theorist level). The worst islands get better with any change; they are not to be used to tell a cure. So the pathfinder is not mended by hand any more: a second line of the
program's evolution rewrites it (`evolution-path.json`), with two places of its own, when its errands are worth their time.

**Better answers would not help** (six used islands, the minds of day 4 and 5 after a changed law kept and examined again). Whoever always took the right one of what the theories and the reader say would solve 0.899, as
Alcor does (0.900); with any outcome that one of its theories holds at all, 0.912. So what is missing is not in the memory: the experiment was not made. `share`, `shown` and `trust` have
little to give there; what can help is `ask`, `again` and `want`, with signs that tell which values an act was not shown since the last surprise (`untested`, `waited`).

**Round 1** (24 practice islands, 20 rewritings, none broke a life). Best: an untried act is worth 0.5 more, +0.018 of the tasks after a changed law (1.8 standard errors), found by the program
itself and in line with the above: Alcor stops experimenting too early. Three of 20 changed nothing in any life; most do harm. Round 2 started by itself. From round 3 on a set that is plainly worse on a
machine's first islands is not lived on its next, so that more are tried, and the program learns in which places changes helped.

## 19. What the agent of Aether_Train can give (2.1.2027, asked by the Owner)

Looked at after its red tests were mended. **Nothing in it is better than Alcor where both were measured.**

- *Acting.* On four used islands (71001, 71002, 71004, 71008) its present version makes 60 to 130 acts in the first 800 steps and then only rests (all steps read: nine days on the first, three on the others). Its exam stays at 0.03 to 0.23 all week on the lives read.
- *Learning from the same observations* (ten used islands; exam acts never seen): after 12 random trials of each act it is right in 0.557, Alcor in 0.943; after 50 in 0.846 against 1.000. After 50 there is no case where it is right and Alcor wrong; after 12 in 1.6 of 100.
- *Older version against Mizar* (comparison of 1.1.2027, no change of law): near 0.136 to 0.923, far 0.103 to 0.620, late 0.091 to 0.645. It never collapses (Mizar 0.09 near, about 1.5 far and late); the present version rests nearly all its time, so this is not taken for skill.
- *Noticing that the world changed.* It reports a change in 21 of 32 lives in which nothing changed, Mizar in none. Its measure of a shifted distribution is therefore not taken as a sign for changed laws.

Worth keeping as a thought, not yet measured: a skill passes to another life only when it held in at least two kinds of world, with the record of where it was seen, and contrary evidence stops it. That is the rule step 5.9 needs for the memory between lives; the code is not taken over.
