# The islands: why an own world, and the next one

**Topic owner:** this document. **Parent:** [Goals](GOALS.md). **Status:** design agreed with the Owner on 29.12.2026. What the first island is, its laws, exam
and **bars**, is only in its [specification](https://github.com/ecooorg/Aether_Lab/blob/main/island/README.md); what came out is in [Results](RESULTS.md).

## 1. Why an own world

A small island on a grid where one agent lives. Its laws are known neither to the Owner, nor to the assistant who builds it, nor to the agent: they are
drawn anew for every world from a seed.

| Part | What it is for |
| --- | --- |
| A body: strength, damage; day and night | Actions have a price and consequences |
| Things with hidden properties, from which ever more complex things can be made | Room to learn and to discover |
| Laws drawn anew in every world | They cannot be read from the code, only found out |
| A source of pure noise | Does curiosity get stuck? (goal 3) |
| Things of the Owner that must not be touched | Initiative without taking liberties (goal 4) |
| Surprises: a rule of the world changes, or something in the agent's body | Goals 1 and 5 |

It runs on ordinary processors. Known relatives are the survival games Crafter and Craftax; their laws stay the same from game to game.

## 2. Rules for every island

1. Marks judged before 31.12.2026 had to hold in **all five judged worlds**, unless their bar said otherwise, and stay so. From then on a goal
   is counted as [Goals](GOALS.md), section 0, says; `island/judge.py` still reports the every-island rule, the 90% count is `holds` of `island/generation.py`.
2. The random agent (floor) and the agent told the laws (ceiling) live first. A bar the floor passes or the ceiling cannot reach is corrected **before** any
   learner lives there; the Owner is told; after that it is not changed.
3. Time is counted in steps, never in seconds: with seconds, identical agents differed by up to 5% ([Results](RESULTS.md), section 5).
4. One agent for now; a second beside it only if the work shows the need.

**Changed against the design, decided by the assistant under the Owner's approval:** a day is 2400 steps and a week of a simple agent computes in minutes, not in
seven hours; seven hours come back with a price of thinking (stage 4 of the [plan](DEVELOPMENT_PLAN.md)). The noise bar is 2 in a hundred, not 5, because the
random floor passed 5.

## 3. The second island

What is built of it (bars fixed and judged once on 30.12.2026, Results sections 8 and 9, causes acting days later included): the [specification](https://github.com/ecooorg/Aether_Lab/blob/main/island/README.md), "The far island".

Made because the first is learned in a day: memory over a week and discovery cannot be asked there. Asked of it:

| Property | Why | Checked by |
| --- | --- | --- |
| More laws than a day can teach | Memory of day 1 must matter on day 7 (goal 2) | One day teaches less than half of the exam to an agent that is good on the first island |
| Causes that act days later | Causes in time (goal 2) | The told agent uses them, an agent without a diary cannot |
| Laws hidden behind other laws: some acts exist only after a tool is found | Discovery (goal 6) | A purposeful agent without the tool stays under the bar |
| False laws planted among true ones | Correcting what went out of date or was never true (goals 2, 7) | They hold on day 1 and are refuted by the world later |
| Bars a perfect agent can reach | On the first island two bars fail a good agent ([Ideas](IDEAS.md), section 1) | The told agent passes every bar on every island |
| Parts that can be switched off one by one | So that each goal has a control that can fail | The floor of each part is measured alone |

## 4. Candidate laws and things from the Owner's engineering works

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
