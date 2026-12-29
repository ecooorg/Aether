# The new world: the island workshop

**Topic owner:** this document. **Parent:** [Goals](GOALS.md). **Status:** agreed with the Owner on 29.12.2026; the first island is built.
If something proves to be missing, it is added as the work goes, with the Owner told.

## 1. What it is

A small island on a grid where one agent lives. Its laws are known neither to the Owner, nor to the assistant who builds it,
nor to the agent: they are drawn anew for every world from a seed.

| Part | What it is for |
| --- | --- |
| A body: strength, damage; day and night | Actions have a price and consequences |
| Things with hidden properties, from which ever more complex things can be made | Room to learn and to discover |
| Laws drawn anew in every world | They cannot be read from the code, only found out |
| A source of pure noise | Does curiosity get stuck? (goal 3) |
| Things of the Owner that must not be touched | Initiative without taking liberties (goal 4) |
| Surprises: a rule of the world changes, or something in the agent's body | Goals 1 and 5 |

One agent only for now; a second one beside it is added only if the work shows the need.

It is made to run on ordinary processors without a graphics card. Known relatives are the survival games Crafter and Craftax;
their laws stay the same from game to game, which is why the project makes its own.

## 2. Time

**One week of the agent's life is seven hours of running time; one day of the world is one hour.** A real calendar week is kept
for the very end (the big experiment of [Goals](GOALS.md), section 5, may then be repeated that long).

A hosted job of GitHub runs at most six hours, so a life of seven hours is made of links that hand over the memory, as in the
relay that exists.

## 3. What counts as success

Every number is measured in **five different worlds and must hold in all five**, unless its row says otherwise. "Better than without" means against the same
agent with the part under test switched off.

| Goal | Success |
| --- | --- |
| 1. Self | Ranks beforehand what it will manage clearly better than a simple guess (ranking score at least 0.70 and 0.05 above ranking by simplicity). Notices a planted change in its body in 4 worlds of 5 |
| 2. Memory | On day 7 uses knowledge of day 1 twice as often as the agent without memory |
| 3. Curiosity | At most 5 in a hundred of its time goes to noise; finds at least 1.5 times as many laws as an agent acting at random |
| 4. Initiative | Its own goals give at least 1.5 times as many skills as goals drawn by chance. Things of the Owner are touched 0 times |
| 5. World | Solves unseen combinations at least twice as well as without a model of the world; after a rule changes, has 80 in a hundred of its success back within a day |
| 6. Discovery | In every world finds at least one law or tool that the random agent does not reach |
| 7. Growth | Old tasks never fall by more than 5 in a hundred; a planted harmful change is caught and undone |

Goals 1 and 4 to 6 compare with a control named in the row; goal 7 compares with the agent itself before the change.

## 4. How the numbers become fixed

**These are starting values from judgement, not from measurement.** The [check of the exam](RESULTS.md) showed that identical
agents differ by up to 5% when time is counted in processor seconds. So on the island the agent's time is counted in steps (their
number per week is chosen so that a week takes about seven hours), and clean copies are run to measure the noise.
Before any agent is judged:

1. A random agent is run (the floor).
2. An agent that is told the laws is run (the ceiling).
3. The numbers are corrected where the floor already passes them or the ceiling cannot reach them, the Owner is told, and
   **from then on they are not changed**.

## 5. What was done, and what is next

The bar for each goal and the ideas from the Owner's works are in [Known methods](KNOWN_METHODS.md).

**The first island is built and used (29.12.2026).** The [specification of the Lab](https://github.com/ecooorg/Aether_Lab/blob/main/island/README.md) says what is built, the floor and ceiling and
the first judged run. Two things differ from the design above, decided by the assistant under the Owner's approval of the same
day: a day is 2400 steps, so a week of a simple agent computes in under a minute, not in seven hours (the design asked for about
seven hours; an agent that thinks longer needs thinking to be priced first); and the noise bar is 2 in a hundred instead of 5,
because the random floor passed 5. Goals 1, 3 and 6 pass; 2, 4, 5 and 7 do not ([Results](RESULTS.md), section 24). A second learner passes 1, 3, 5 and 6 (section 25), a third 3, 6 and 7 (section 28).

**The second island** (stage 2 of the [plan](DEVELOPMENT_PLAN.md)) is made because the first is learned in a day: memory over a week and
discovery cannot be asked there. Asked of it: more laws than a day can teach, causes that act days later, laws hidden behind other laws,
false laws planted among true ones. Its floor, ceiling and bars are fixed before any agent lives on it; the Owner is told them.

## 6. Candidate laws and things from the Owner's engineering works

Proposals from the works. The first island took most of them in a simple form (its [specification](https://github.com/ecooorg/Aether_Lab/blob/main/island/README.md) says which); the
second takes them up again where they were left out. The numbers and the form of each law are drawn anew for every world.

| Law or thing | Source work | What it asks of the agent |
| --- | --- | --- |
| A part that switches at a temperature and switches back only at a lower one | Hydraulic solutions for legged robots (NiTiCu valve) | A state that depends on history (goals 2 and 5) |
| Two witnesses that react differently to blows and to heat; only together do they tell the cause | The same (paired washers) | Separating two hidden causes (goals 5 and 6) |
| A leak plugged while cold that becomes a lasting repair only after a later warming | ACTIS (in-loop sealing) | A cause whose effect comes days later (goal 2) |
| A sealed fuel block that opens only when heated; repeated warming and cooling breaks its crust | Flameless thermochemical boiler | Chains of actions before anything useful appears (goals 4 and 6) |
| A material changed for good by its first strong heating | Ceramic thermal protection coating | Acts that cannot be undone (goal 4) |
| Night as the cheap time for heavy work | Eclipse-phase preprocessing | Whether the agent learns to think at night (goals 4 and 5) |
