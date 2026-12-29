# Goals of the agent and how each one is checked

**Topic owner:** this document. **Parent:** [Agent development strategy](AGENT_DEVELOPMENT_STRATEGY.md), section 1, which it
spells out. **Status:** agreed with the Owner on 29.12.2026. What is done when is in the [plan](DEVELOPMENT_PLAN.md).

The source is the Owner's statement of the goals and the Owner's own works on verifiable autonomy. Those works are design
papers: they give ideas and tests to try, not evidence.

## 1. Main goal

An agent that lives continuously, knows itself and its world, sets goals of its own and grows more capable over time,
without leaving the bounds set for it. Intelligence is not capped; what is limited is what its actions can do.

## 2. Seven goals

A short-term and a long-term form of a goal are the same property on a short and on a long run.

| No. | Goal | How it is checked | What would show failure |
| --- | --- | --- | --- |
| 1 | **Self.** Tells itself from the world and stays itself over time | Predicts what it will manage; notices a change made to it or to its body | Forecasts no better than an outside guess; a planted change goes unnoticed |
| 2 | **Memory and causes.** Remembers what happened and why | On day seven uses what it learned on day one and corrects what went out of date | Contradicting records are kept side by side; a guess is told as something seen |
| 3 | **Curiosity.** Is drawn to where it can learn | Does not stick to noise and drops what it has mastered | Time goes to what cannot be learned |
| 4 | **Initiative.** Sets goals of its own and finishes them | Its goals give new skills; long work does not run into a dead end | No better than goals picked by chance; busy work and changes nobody needs |
| 5 | **Understanding the world.** Knows what actions lead to | Acts rightly in a situation it has not seen | Fails when a rule of the world changes, because it learned a stand-in for the goal |
| 6 | **Discovery.** Finds what was not put into it | Derives a rule or builds a tool that opens new abilities; the shortest explanation that passes counts most | Only recombines what it was given |
| 7 | **Reliable growth.** Improves itself without getting worse | An outside exam it cannot reach, a kept copy, a way back | A kept skill is lost, or the exam is learned instead of the skill |

## 3. Rules that hold for all of them

1. **Seven separate marks.** They are not averaged into one number: a fall in one ability is not paid for by a rise in another.
2. **Before the test** it is written down what shows success and what shows failure. Unclear does not count as passed.
3. **The one tested does not judge.** The agent may choose its goals; the measure and the exam are set outside it.
4. **A worn exam.** A set used many times to choose between ideas no longer proves a win; the win is confirmed on a set not used for choosing.
5. **A part stays only if the agent is worse without it.** Parts are switched off now and then to see.
6. **Say where it came from.** The agent marks what it saw, what it derived and what it only imagined, and may answer that
   the record does not let it recover something.
7. **New material from outside.** Curiosity and discovery need a source of news the agent cannot make itself; a world
   written by us limits what it can discover.
8. **A sudden jump** in results is a reason to stop and check, not to celebrate.
9. **One line.** Proven parts go into one agent; prototypes are how parts are tried, not many agents kept for good.
10. **No claims about inner experience**, and no training to claim or to deny it.

## 4. Order of work

1. **Check the exam itself.** Known defects are put into copies of the agent, clean copies are mixed in, and it is counted
   how many defects the exam catches and how often it blames a clean copy. Every other result rests on this.
2. Goals 1, 2 and 3. Without them initiative and discovery are chance.
3. Goal 4, then 5 and 6 with their own checks.
4. Goal 7 from the first day: kept copy, fixed set of old tasks, way back.

## 5. Claims of the Owner's works that this project can try on a small scale

| Claim | Trial |
| --- | --- |
| A check whose rate of detection is unknown is no evidence | Step 1 of the order above |
| A fixed baseline does not notice a learned stand-in for the goal | Change a rule of the world and see whether the old tasks show it |
| A fixed set from outside slows decay under learning from own output | The same lives with and without it |
| Under compression the skeleton of memory survives better than detail | Compress the memory and ask for both |

## 6. Open and left for later

- **Felt experience (qualia)** is an open question, not a goal: there is no test for it.
- **Human language** (a project, the Owner's preferences, an audit of other agents) needs a language model and belongs to a later stage.
- **Protected hardware, signing roles and the legal part** of the works are for a system that is given real powers.
