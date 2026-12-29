# Development plan: the program for the seven goals

**Topic owner:** this document. **Parent:** [Goals](GOALS.md). **Use:** what is under way, what comes next, what waits and why.
What was measured is in [Results](RESULTS.md), how the agent and its world are built in [Agent architecture](AGENT_ARCHITECTURE.md),
every idea with its state in [Ideas](IDEAS.md). The state of each stage with its proof is in
[AETHER_PROGRESS.json](../AETHER_PROGRESS.json) and, as a table, in the [execution register](../AETHER_EXECUTION_REGISTER.md).

**Rewritten on 29.12.2026** after a revision of all six repositories asked for by the Owner. The plan of the number sequences
(phases 0 to 7) is closed; it is kept in private `Aether-data` under `archive/documentation-cleanup/2026-12-29/Aether/`.

## 1. The program

One stage follows from another; inside a stage several tracks run side by side (section 3).

| Stage | What | Goals it moves | Done when | State |
| --- | --- | --- | --- | --- |
| 0 | The exam is checked, the first island and its judge are built | all | Planted defects are caught; floor, ceiling and bars are fixed | Finished |
| 1 | **An agent that holds the goals on the first island** | 1, 3, 4, 5, 6, 7 | One frozen agent passes these six in one judged run on five islands it has never seen | **Under way** |
| 2 | **A second, richer island:** more laws than a day can teach, causes that act days later, laws hidden behind other laws | 2, 6 | Floor, ceiling and new bars fixed before any agent lives there; then goals 2 and 6 judged with controls that can fail | Being designed beside stage 1 |
| 3 | Laws of another **form** than those of the childhood | 5, 6 | The agent does better there than the same agent without a childhood, or it is written down that the childhood does not carry over | Next |
| 4 | Long life: thinking has a price, a week lasts seven hours in links | 2, 4, 7 | Abilities on day 7 are above day 4, no dead end, no loop, no burnt strength | Next |
| 5 | The agent changes its own ways, ten cycles in a row, beside a shadow copy | 7, 1 | After ten cycles no goal is worse, every change has a forecast that was scored, planted bad changes are refused | Next |
| 6 | **The big experiment:** a week without a single command | all | The four questions of [Goals](GOALS.md), section 5, with pass and fail written down before | After 5 |
| 7 | Language: following a project, the Owner's wishes, the history of the work | 2, 4 | Planned after stage 6; needs the Owner's word, because a language model is needed for it | Waits |

**Why goal 2 moves to stage 2.** Its bar asks for twice the share of an agent that forgets every night. An agent that learns the small
island in one day loses little by forgetting, so the faster it learns, the harder that bar becomes. The bar of the first island is
not changed; the second island asks the question properly. Until then goal 2 counts as not passed.

## 2. Under way (29.12.2026)

| Work | Track | What decides |
| --- | --- | --- |
| Ideas of [Ideas](IDEAS.md) alone and in groups on fresh development islands | A | Better than the same agent without it on fresh islands, the interval of the difference above zero |
| The fourth learner: the best group, frozen, then judged once on seeds 4001 to 4005 | A | The bars of the first island, unchanged |
| Specification of the second island | B | Told agent near 1, random agent near 0, a day teaches less than half |
| The judge judged: planted bad agents, clean copies, a harder control for goal 6 | C | Every planted defect caught, no clean copy blamed |

## 3. Tracks that do not disturb each other

| Track | Work | Touches |
| --- | --- | --- |
| A. Learner | Ideas as switches of one agent, tried alone, in pairs and in groups at once by a balanced design | `island/` learner files in Aether_Lab |
| B. World | The next island, its floor and ceiling | new world files only |
| C. Judge | Defects planted in agents, noise of identical copies, controls | judge files only |
| D. Machinery | Speed, checks, Control Center, documents | no agent, no world |
| E. Breeder | A program, not a person, proposes mixtures and settings, drops the weak early and keeps the record | reads A, writes candidates |

A result of one track enters another only through a frozen commit. About twenty machines are shared: judged runs first, then
confirmations, then screenings.

## 4. How an idea becomes part of the agent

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
| 101 to 124; 201 to 248 | Childhood; islands bred to be hard |
| 1001 to 1005, 2001 to 2005, 3001 to 3005 | Judged runs of learners one, two and three |
| 4001 to 4005 | Kept for the fourth learner |

**The lesson of the third learner:** 0.91 on the six development islands on which it was chosen, 0.71 before the judge. Since then
no choice is made on fewer than twelve fresh islands, and differences are reported with their spread.

## 5. What was taken over from the earlier program, and what was closed

| Part | Decision |
| --- | --- |
| Rules of proof: written before the run, planted cases, own control, failures recorded | Taken over |
| Tests of a self: interruption, mirror, damage, stranger ([Autonomy and self](AUTONOMY_AND_SELF.md), section 4) | Taken over as harder tests of goals 1 and 4 from stage 4 on; their scoring code exists in the Lab |
| Links that hand over the memory (`relay.yml`) | Taken over for stage 4 |
| The agent's own challengers and formulas in slots | The idea is taken over for stage 5, not the code |
| Tournament on number sequences, relays, champion and challengers | Closed. The champion stays as it is, its checks still run when its code changes |
| Own small network, outside adviser | Dropped by their stop rules |
| Second world of small programs | Put off; laws of another form (stage 3) ask the same question more cheaply |

## 6. What is needed from the Owner

| When | What |
| --- | --- |
| Now | Nothing |
| Before stage 6 | The start of the week without commands |
| Stage 7 | Whether and which language model may be connected |
| When one agent holds all goals of stages 1 to 5 | Where it lives for good; until then its home is the workshop in Aether_Lab |
