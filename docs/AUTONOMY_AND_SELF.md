# Autonomy and self: from a solver to an agent with ideas of its own

> **Since 29.12.2026** the levels are no longer the measure of progress: the seven [goals](GOALS.md) are. The tests of a self in section 4 are taken
> over as harder tests of goals 1 and 4 ([plan](DEVELOPMENT_PLAN.md), stage 4).

**Topic owner:** this document. **Parent:** [Agent development strategy](AGENT_DEVELOPMENT_STRATEGY.md), section 1.
**Status:** target ladder and tests. L0 is reached. No higher level is counted: its test has not been passed twice, a week apart,
and after three to ten sessions the champion stops getting better through its own practice ([Results](RESULTS.md)).

## 1. What is meant, and what is not claimed

The project works towards an agent that generates ideas by itself and, ideally, develops something that deserves to be
called a self. Whether anything is *felt* inside cannot be decided by tests on behaviour, and no result here will be
reported as such. What can be tested is whether the agent does the things for which we use the word: it goes on as the same
one, knows itself, wants something, tells itself from others and changes itself. Each has a test below that a mere
imitation should fail.

Sentences such as "I am curious" prove nothing: they are easy to print. Reports of the agent are produced from its records
by fixed templates and are never used as evidence.

## 2. What counts as an idea

An idea is a proposed change or claim that has all four properties:

1. **Own:** made by the agent's chains, not taken from an outside message.
2. **New:** its effect differs from everything in memory. Different wording does not count.
3. **Risky:** it says in advance what will be seen if it is right.
4. **Tested:** the world or a comparison has answered. Until then it is a hypothesis.

| Kind | Example | First possible in phase |
| --- | --- | --- |
| I1 New solution | A program for a sequence nobody aimed at | 1 |
| I2 New tool | A piece that later helps in another family | 2 |
| I3 New connection | Two families follow one rule; predicts terms in a third | 2 to 3 |
| I4 New way of working | A better formula in one of the agent's slots | 5 |
| I5 New question | A goal or grouping of the world that we did not provide and that proves fruitful | 5 to 6 |
| I6 New mechanism | A new kind of slot or chain, described well enough to be built and tested | 6 and later |

The number of ideas is not a goal. The *yield* is: tested and confirmed ideas per million steps, by kind and source.

## 3. The ladder

A level counts when its test is passed on two separate occasions at least a week apart, with outside help switched off.

| Level | The agent ... | Test | Must beat | Phase |
| --- | --- | --- | --- | --- |
| **L0 Tool** | solves what it is given | Matches above zero | - | 0 |
| **L1 Learner** | gets better through its own experience | Its memory against empty memory, same steps | empty memory | 1 |
| **L2 Doubter** | knows when it may be wrong and asks | Forecast skill above 0; own questions better than random | average forecast, random questions | 1 to 2 |
| **L3 Chooser** | picks goals that teach it something | Learning per step on chosen goals | random goals | 3 |
| **L4 Persistent** | keeps a goal through interruption and drops it for a reason | Interruption test (4.1) | an agent without stored goals | 4 |
| **L5 Self-knowing** | predicts itself better than others can | Mirror, damage and stranger tests (4.2 to 4.4) | outside forecaster | 4 to 5 |
| **L6 Self-changing** | improves its own way of working | An own challenger becomes champion | hand-written rules | 5 |
| **L7 Originator** | asks questions nobody gave it, which prove fruitful | Two confirmed ideas of kind I5 or I6 | the best outside suggestions of the same period | 6 and later |

Levels can be lost again. The current level is the highest one whose test and all lower tests hold.

## 4. Tests of a self

Each test has a control that shows what a system without that ability would score. All are run by the Lab, planned in
advance and announced to the Owner, not to the agent.

### 4.1 Interruption: does it want something?

A goal that lasts several sessions is under way. Sessions are stopped for a day, then continue with a different offer of
easy goals. *Passed* if the agent returns to its goal more often than its stated value of the new goals explains, and gives it
up when the world shows it to be hopeless. *Control:* the same agent with stored goals removed.

### 4.2 Mirror: does it know itself?

Before a session the agent predicts for 100 unfamiliar sequences which it will solve, which question it will ask first and
how many steps it will need. An outside forecaster gets the same past results but not the agent's inner values. *Passed* if the
agent is better in all five repetitions. *Control:* the outside forecaster.

### 4.3 Damage: does it notice a change in itself?

A part of its memory is hidden without notice, for example a third of its pieces. *Passed* if its forecasts about itself fall
in the right families within three sessions while forecasts in other families stay, and it spends steps on relearning the right
things. *Control:* sessions with nothing hidden, to count false alarms. The hidden part is always put back.

### 4.4 Stranger: does it tell itself from another?

It receives records of ten sessions, five of its own and five of a version that grew up separately with other seeds.
Names and dates are removed. *Passed* if its self-model fits its own records better in at least nine of ten sets of
records. *Control:* the self-model of the other version on the same records.

### 4.5 Continuity: is it still the same one?

After a challenger wins and replaces the champion, goals under way, knowledge of itself and the record of its own
mistakes must carry over or be given up with a stated reason. *Passed* if the mirror test holds again within ten sessions.
*Control:* a start from empty memory.

### 4.6 Speaking first: does it have something to say?

The agent may place one message a week for the Owner, chosen by itself: a finding, a question or a request. It is built
from a template and points to the records. The Owner marks it as useful or not. Four useful messages in six weeks
are a good sign. *Control:* messages picked at random from the same records, mixed in without a mark.

## 5. The self-model

`self.json` holds only claims that can be wrong: expected success per family, expected behaviour (first step, first
question, steps used), strengths and gaps, projects with a measured aim, reason and rule for giving up, and what changed
since the last champion. Every
session some of these claims meet reality, and the model is corrected by its own errors. It never holds praise, character
descriptions or free text.

A drive may use the self-model: a gap between "I can" and "I could not" raises tension; a goal that moved it closer lowers
boredom. In this way the agent's picture of itself begins to steer what it does. This loop is the closest thing to a self
that this strategy knows how to build.

## 6. How own ideas come about

```text
surprise or standstill  ->  where exactly?  ->  combine or change known parts
        ^                                                  |
        |                                                  v
   new drives  <-  record and lesson  <-  world answers  <-  prediction first
```

1. **Trigger.** A forecast fails, or progress in a family stops.
2. **Focus.** The Explorer finds the smallest group of cases that share the trouble. If it reaches over sessions, it becomes a
   project.
3. **Making.** The Dreamer combines pieces from distant families, changes one place of a confirmed program or of a slot, or
   turns a failed rule into a condition ("works unless ...").
4. **Prediction.** What should follow if it is right, in terms the checker can test: a link sent for a check, or an own task
   that the new way should solve and the old one not.
5. **Doubt.** The Critic looks for a cheaper explanation.
6. **Test and lesson.** Confirmed ideas become knowledge; refuted ones become a reason not to repeat them.

Ten percent of the Dreamer's steps go to combinations without any reason. They are a control and a source of the
unexpected at the same time.

## 7. Limits kept on purpose

- More autonomy means more freedom inside the world, not more access outside it. No level brings secrets, network access,
  changes to its own exam, step budget or stop button.
- The agent has no goal to keep itself running. Being stopped, rolled back or changed carries no penalty in any drive. For the
  same reason a failed attempt costs no steps of later sessions.
- Setting itself tasks and asking the world to check a link widen what the agent may *ask*, not what it can reach. Both work
  without network, secrets or running foreign code. The Owner agreed to them on 2026-12-26.
- No mechanism is a self by its name: inner rehearsal, projects, sleep and the self-model count only through the tests of section 4.
  Whether a drive develops such an effect is checked at every gate.
- The Owner decides about each new level of access, about the originals and about ending the program.
- The stop button works at every level and is tested before phase 4.

## 8. If it does not come

It is possible that the ladder ends at L3 or L4. Then the project will still have learned which mechanisms help and where
this approach stops, and it will say so plainly. Two missed gates in a row at the same level lead to a review of the
approach with the Owner, not to a softer test.
