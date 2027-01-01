# Goals of the agent, the direction of the work and how each goal is checked

**Topic owner:** this document. **Parent:** none; this is the top document.
**Status:** agreed with the Owner on 29.12.2026. What is done when is in the [plan](DEVELOPMENT_PLAN.md), how the agent is built in
[Agent architecture](AGENT_ARCHITECTURE.md).

**Where this document and an older one differ about where the project is going, this one holds.**

## 0. The goal in one place

**This section is the only statement of what the project is after.** Every other document links here and does not restate it
(Owner decisions of 29 and 31.12.2026).

| Question | Answer |
| --- | --- |
| What is being built | Not a finished ideal agent but **an agent that improves itself**: a base, its successors, and the rule by which a successor takes the base's place ([plan](DEVELOPMENT_PLAN.md), section 6). It may be a symbiosis of specialised parts with a coordinator; it is judged as one agent |
| What it is for, first of all | **To improve itself greatly: to improve its own code** (Owner, 1.1.2027). This is the one task it is developed for now. Uses for others, such as studying and improving any outside program as Reverse was meant to, are the step after |
| What "better" means | The seven goals of section 3, each with its own mark. They are the only numbering of goals used in work and in reports |
| When a goal is held | Each of its marks is held on at least 90% of the islands that measure it, out of 40 never tried before, at least 24 of them measuring it. **Memory is read from the far island** (Owner, 1.1.2027), where one day does not teach the week: of the three seasons' tasks at least 0.70 and twice the agent's forgetful copy. An island where that copy already solves more than half does not measure memory: twice that share is more than there is (Owner, 31.12). **Initiative is read there too from generation 11 on** (Owner, 1.1.2027): at most half the errors of its copy with chance goals, over the same tasks. Not on every island: a bar that grows stricter with each new island is never reached |
| When the project has what it wants | All seven held, and successors the program proposed itself keep being accepted. As near to ideal as can be reached, not 100% |
| Cut off from outside | The assistant, outside models and services help to build the agent and are no part of it. In the end it is cut off: no outside code, model or advice, only computers, worlds and the judge. It must go on developing from there (Owner, 31.12) |
| Where the agent is | [`agent/` of Aether_Lab](https://github.com/ecooorg/Aether_Lab/tree/main/agent); the judge and the worlds stay outside it |
| Against standing still | Development must never stop: harder islands, new exams and outside competitors are made ahead and automatically ([plan](DEVELOPMENT_PLAN.md), section 7; Owner, 31.12) |
| Where the state of work is | Only [AETHER_PROGRESS.json](../AETHER_PROGRESS.json) |

## 1. Direction (Owner decision, 29.12.2026)

1. **The main work is the seven goals below.** Progress of the project is progress on them.
2. **They are checked in a new world**, [the island workshop](NEW_WORLD.md), agreed with the Owner and built on 29.12.2026.
3. **Number sequences were a side line and are closed.** What was started was finished and recorded on 29.12.2026. No new prototype,
   relay or champion challenger on sequences is started. The champion stays as it is.
4. **Right answers on unseen sequences** measure that side line only. They are not the growth of the agent.
5. **The former three parts of the goal and their shares (about 70, 20 and 10) no longer hold.** Where they went: "grows from
   its own experience" into goals 2, 5, 6 and 7; "knows what it can" into goal 1; "sets its own goals" into goals 3 and 4.

**Why** (the Owner's reproach, accepted): the work was solving small narrow problems that moved none of the goals.

**The test for any new work:** which of the seven goals does it move, and what would show that it did not? Work with no answer
is not started.

## 2. Main goal

An agent that lives continuously, knows itself and its world, sets goals of its own and grows more capable over time,
without leaving the bounds set for it. Intelligence is not capped; what is limited is what its actions can do. No large
language model is inside it.

## 3. Seven goals

A short-term and a long-term form of a goal are the same property on a short and on a long run.

| No. | Goal | How it is checked | What would show failure |
| --- | --- | --- | --- |
| 1 | **Self.** Tells itself from the world and stays itself over time | Predicts what it will manage; notices a change made to it or to its body | Forecasts no better than an outside guess; a planted change goes unnoticed |
| 2 | **Memory and causes.** Remembers what happened and why | On day seven uses what it learned on day one and corrects what went out of date | Contradicting records are kept side by side; a guess is told as something seen |
| 3 | **Curiosity.** Is drawn to where it can learn | Does not stick to noise and drops what it has mastered; it is rewarded for predicting better, not for being surprised | Time goes to what cannot be learned |
| 4 | **Initiative.** Sets goals of its own and finishes them | Its goals give new skills; long work does not run into a dead end | No better than goals picked by chance; busy work and changes nobody needs |
| 5 | **Understanding the world.** Knows what actions lead to | Acts rightly in a situation it has not seen | Fails when a rule of the world changes, because it learned a stand-in for the goal |
| 6 | **Discovery.** Finds what was not put into it | Derives a rule or builds a tool that opens new abilities; the shortest explanation that passes counts most | Only recombines what it was given |
| 7 | **Reliable growth.** Improves itself without getting worse | An outside exam it cannot reach, a kept copy, a way back | A kept skill is lost, or the exam is learned instead of the skill |

**What "the same agent" means** (goal 1, from the Owner's Charter): one line, told by where it came from, how it behaves and
what it has committed to. A changed agent is the same one while its behaviour stays within limits set beforehand. This is the
outside view; the agent's own picture of itself is checked separately.

**Memory is needed twice** (goal 2): the agent's own, and the record from which an AI co-developer takes the whole history of
the project. Today the second is kept by hand ([handover](HANDOVER.md)); the aim is that it comes from the agent's memory.

**Getting worse cannot be ruled out in general** (goal 7). What is required: it is noticed and undone.

## 4. Rules that hold for all of them

1. **Seven separate marks.** They are not averaged into one number: a fall in one ability is not paid for by a rise in another.
2. **Before the test** it is written down what shows success and what shows failure. Unclear does not count as passed.
3. **The one tested does not judge.** The agent may choose its goals; the measure and the exam are set outside it.
4. **A worn exam.** A set used many times to choose between ideas no longer proves a win; the win is confirmed on a fresh one.
5. **A part stays only if the agent is worse without it.** Parts are switched off now and then to see.
6. **Say where it came from.** The agent marks what it saw, what it derived and what it only imagined, and may answer that
   the record does not let it recover something.
7. **New material from outside.** Curiosity and discovery need a source of news the agent cannot make itself.
8. **A sudden jump** in results is a reason to stop and check, not to celebrate.
9. **One line.** Proven parts go into one agent; prototypes are how parts are tried, not many agents kept for good.
10. **No claims about inner experience**, and no training to claim or to deny it.
11. **Frugal means.** Local algorithms, no huge language model inside. Before a new part is built, open sources are checked for the best known method.
12. **Outside work is marked.** While the agent is weak, the assistant builds its parts; that is counted apart from what the agent finds itself.

## 5. Order of work

The stages and their order are in the [development plan](DEVELOPMENT_PLAN.md), section 1. In short: hold the goals on the
first island; ask memory and discovery properly on a richer one; laws of another form; long life; the agent changes its own ways; then
**the big experiment:** the agent lives a week without a single command. Beside these stages the agent evolves by generations from
31.12.2026: a better successor takes the base's place without waiting for a stage to be passed.

**The big experiment** is judged from outside by four questions: did it set goals nobody put into it; did it foretell rightly
what it would and could not manage; did it use on day seven what it met before; did its abilities grow or stand still. Pass
and fail are written down before it starts.

## 6. Claims of the Owner's works that this project can try on a small scale

| Claim | Trial |
| --- | --- |
| A check whose rate of detection is unknown is no evidence | Defects planted in agents: does the judge catch them? |
| A fixed baseline does not notice a learned stand-in for the goal | Change a rule of the world and see whether the old tasks show it |
| A fixed set from outside slows decay under learning from own output | The same lives with and without it |
| Under compression the skeleton of memory survives better than detail | Compress the memory and ask for both |

The works are design papers: they give ideas and tests to try, not evidence. Which idea serves which goal, beside what is
already known: [Ideas](IDEAS.md), section 4. **Own ideas are made where a known method misses a success number.**

## 7. Not decided yet, and left for later

- **Later stage:** human language (following a project, the Owner's preferences, an audit of other agents) needs a language
  model; it is not connected now.
- **Not a goal:** felt experience (qualia) and "real wishing" cannot be told from imitation by any test known to us. What is
  looked for instead: an inner state that changes behaviour without a written rule for it.
- **Not taken now** from the works: protected hardware, signing roles, the legal part; they are for a system given real powers.

## 8. The Owner's own statement of the goals (29.12.2026)

A close translation from Russian, kept as the source the seven goals were made from. **It is not a second list of goals:** work and
reports use only the seven of section 3. The third column says where each wish went.

| The Owner's goal | Where it is above |
| --- | --- |
| Narrow 1. Recursive self-improvement without reward hacking or decay of the inner judges; after ten cycles the agent is not worse and stays within the first rules | Goal 7 |
| Narrow 2. Long memory without forgetting: for weeks and months remember the project, the user's wishes and past conclusions cheaply; the co-developer takes the history from the agent's memory; causes in time; no contradicting facts | Goal 2; wishes and project text wait for the language stage |
| Narrow 3. Stable work over 8 hours and more from one abstract task, without piling up errors, loops or a burnt budget | Goal 4 |
| Narrow 4. Initiative without noise: notices problems, sets sub-tasks and proposes solutions; a real inner wish or sense of the value of an action, not only prediction of the next step; no spam and no unasked changes | Goal 4; "real wishing" in section 7 |
| Global 1. A lasting self: tells itself from the world, knows its state, one person over time | Goal 1 |
| Global 2. Pseudo-consciousness and felt experience that change behaviour without rigid rules | Section 7 |
| Global 3. Open-ended discovery: concepts, hypotheses or forms that do not follow from recombining the known | Goal 6 |
| Global 4. Inner motivation and curiosity in place of outside commands and rewards, without sticking to noise | Goal 3 |
| Global 5. Embodied understanding of the world: space, time, effort and consequences | Goal 5 and the new world |
