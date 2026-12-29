# Evaluation protocol: how a result is told from chance

> **Closed line (29.12.2026).** This describes comparisons of the champion. Its code is kept and checked, not developed. The work is in the
> [plan](DEVELOPMENT_PLAN.md).

**Topic owner:** this document. **Parent:** [Agent development strategy](AGENT_DEVELOPMENT_STRATEGY.md), sections 5 and 11.
**Applies to:** versions of the champion. The [tournament](https://github.com/ecooorg/Aether_Lab/blob/main/tournament/README.md) has its
own exam and rules, fixed there before each round; sections 1 and 8 hold for both.
**Status:** in force since 2026-12-26. Owner decision of 28.12.2026: growth means right answers on unseen sequences with false answers
counted; solved practice sequences alone are no proof. All settings were fixed in step 00.7, after the baselines were measured and before any
mechanism was tried.

## 1. Rules that always hold

1. The question, measure, threshold and number of runs are written into the journal and committed **before** the run.
2. Both sides get the same sequences, seeds, step budget and pack version. All steps count, including the Dreamer's.
3. Five pairs of runs with five different seeds. Every pair is reported, not only the mean.
4. A result that was not asked for beforehand is called an observation and needs a new run before it counts.
5. Failed and inconclusive runs are published like good ones.
6. A broken run is repeated once with the same seed. If it breaks again, the result is `inconclusive`.
7. Nobody changes a threshold after seeing the numbers.

## 2. Measures

| Measure | Definition |
| --- | --- |
| **Matches** | Number of sequences whose program fits all terms, on a fixed set and budget |
| **False share** | Refuted answers divided by all answers given |
| **Forecast skill** | `1 - error / reference`. Error is the mean of `(p - y)^2`; the reference always names the average success of the 200 attempts before. Above 0 is better than the average |
| **Learning per step** | Matches on a fixed probe set after a session minus before, divided by steps used |
| **Value of a question** | Matches with own questions minus matches with as many questions at random positions |
| **Reuse** | Share of new matches whose program uses a piece learned at least 5 sessions earlier |
| **Success on own tasks** | Own tasks solved, always reported apart. It is no measure of progress |
| **Own share** | Share of learning per step reached with `source: own` only |
| **Random-goal success** | Matches among the 10% random goals; the fair curve of growth |

A single mixed score is not used. It would hide which part changed.

## 3. Sets

| Set | Use | Opened |
| --- | --- | --- |
| Practice | Learning, daily numbers | always |
| Probe | 2,000 practice sequences set aside for learning per step; the agent never gets them as goals | automatically |
| Tuning A, B, C | Three parts of the tuning set with 2,969, 2,834 and 2,931 sequences (pack 2: 3,480, 3,510 and 3,383 new ones). A decides, B confirms, C is a reserve | one comparison at a time |
| Final test | State of the agent when a phase closes | at gates only, with a log entry; totals only |

After 20 comparisons on the same tuning part it is worn out by repeated choice, and the reserve takes its place. When all
are used, a new pack version is made.

### Fixed settings

| Setting | Value | Reason |
| --- | --- | --- |
| Steps of a session and of an exam | 1,000,000,000 | About 10 seconds of calculation. Four times as many steps give the plain search only 4 more matches of 105 |
| Goals of a session | 1,000 | About 30 attempts per family |
| Questions of a session and of an exam | 1,000 | The plain search with questions uses about 130 in an exam |

**The bar, measured on tuning A (2,969 sequences).** B0 matches 105 with 62.5% of its answers false. B1 matches the same 105 with
all five seeds and 59 to 60% false. The number of matches would vary by about 10 if other sequences had been drawn. Different
versions are therefore compared on the same sequences, and the error of the difference is counted from the sequences that only
one of them matched. All values are in the Lab, `world/baseline/results-1.json`.

B0 shows that random questions add no matches: the cheapest fitting program was already the right one whenever a right one was
found. Questions can lower the false share, and add matches only once the search itself finds more. They are judged accordingly.

**The bar of pack 2** (used from phase 3 on). On tuning A (3,480 sequences) B0 matches 116 with 50.9% of its answers false; B1
matches the same 116 with all five seeds and 46 to 47% false. On tuning B (3,510) B0 matches 103 with 53.4% false, B1 the same
103 with 49 to 51%. Numbers of the two packs are never compared. All values are in the Lab, `world/baseline/results-2.json`.

## 4. Champion against challenger

| Item | Rule |
| --- | --- |
| Change | Exactly one, described in one sentence |
| Runs | Five pairs from a copy of the champion's memory and five from empty memory |
| Length | Ten sessions each, then the tuning part is solved with learning switched off |
| Win | Better in all five pairs of one kind, at least 1% more matches there, a mean gain of at least its paired error, not worse on average in the other kind, false share not higher by more than 2 points, or bought with two new right answers for every new wrong one |
| Paired error | Square root of the number of sequences matched by only one of the two versions, averaged over the pairs |
| Confirmation | The same on tuning part B |
| Small and useful | A challenger that keeps the matches and saves at least 20% of the steps also wins |
| Loss | Anything else, including "nearly" |

Five of five by pure chance happens in about 3% of cases for one kind, and there are two kinds; the confirmation on part B
is what makes an accidental win unlikely. The bar was 5% and twice the paired error until the evening of 2026-12-26; the
Owner then decided that real steps of 1 to 2% count, so that the work moves instead of waiting. Comparisons judged before keep
their verdicts. Both parts of a confirmation are needed, as the smaller bar makes a single lucky win more likely. The same change is not sent again hoping for luck. It may return only with a
new reason.

**False answers (Owner's decision of 27.12.2026).** A limit exists to stop the agent from getting worse, not to lose gains:
two steps forward and one back is good for the project, the reverse is bad. A rise of the false share by up to 2 points passes
as before. A larger rise passes when the version matches more and its new right answers, over both kinds of memory, are at
least twice its new wrong ones. The rule was chosen after the numbers of cmp-0036 were seen, so that record stays `lost`; the
version is judged again on tuning parts it has not met (B, confirmed on C). Replayed over all earlier comparisons the new rule
changes no verdict but that one. A limit that blocks something that helps the project is put before the Owner.

**Small gains are kept (Owner's decision of 27.12.2026).** A version that does not reach the win rule only because its gain is
below 1% or below the paired error, with nothing else worse beyond the rules above, is not thrown away. Its record says `lost`
and its lesson says `kept for study`: the version stays in history, the tasks it won are examined, it is developed further,
alone or together with other small gains. It may be measured again with ten paired runs on a fresh tuning part and is then
accepted if the mean gain is more than twice its paired error and no kind of memory or false-answer rule speaks against it.
This rule was fixed before any version it applies to was measured.

## 5. With and without a mechanism

For chains, drives, pieces and single mechanisms. The agent runs once complete and once with the stand-in, by the rules of
section 4. The promise then names the same commit on both sides and lists in `without` what is switched off on the champion's
side. A mechanism that does not help is taken out or changed. A mechanism needed only for safety or understanding, such as the
journal, is exempt and named as such.

| Switch | Half | Instead |
| --- | --- | --- |
| `solver`, `dreamer`, `explorer`, `critic`, `homeostat` | the chain's own | the plain stand-in |
| `habits` | Genesis | the starting belief in moves, short ones first; nothing is learned |
| `questions` | Genesis | questions about any goals that have an answer, at random |
| `picture` | Reverse | the rehearsal does not learn how the Solver works |
| planned: `resting`, `links`, `tasks` | Genesis | resting pieces are deleted; no link checks; no own tasks |
| planned: `effort`, `projects`, `sleep`, one switch per drive | Reverse | equal steps for every goal; no projects; no sleep; the drive stays at its middle value |

When another measure than matches is compared, better in all five pairs of one kind is enough, provided that on average no
matches are lost. Better forecasts cost steps that the search then lacks; for them the loss must stay below the paired error,
because a smaller one cannot be told from chance (rule added on 2026-12-26, before the first comparison of forecasts).

A version that withholds doubtful answers loses some right ones with the false ones. Its promise names in `may_lose` how many; 5% of
the champion's matches is the most (the limit of step 02.3, put into the rules on 2026-12-26 before the first comparison of the
Critic). A withheld answer is a *guess*: the agent learns from its verdict in practice, but it is no claim and counts neither as a
match nor as false. This holds in sessions and exams alike.

A change that only prepares a mechanism and alters no result may enter `champion/` without a comparison, if several
sessions and one exam give identical answers, steps and memory. The commit says so.

While the champion's memory is still empty, both kinds of pairs are the same runs; then five pairs from empty memory are enough.

## 6. Gates of the phases

| Phase | Passed when |
| --- | --- |
| 0 | Two runs with the same seed give identical files; all 400 planted cases judged correctly; B0 and B1 measured with their spread |
| 1 | On tuning A and B at least 10% more matches than B0 in all five pairs; forecast skill above 0 in all five; own questions give a lower false share than as many random ones, without fewer matches |
| 2 | Win with the Dreamer against without; at least 90% of planted false answers doubted while at most 20% of correct ones are; false share at most half of phase 1. Own tasks, link checks and resting pieces stay only if each has won its own comparison on real sequences; losing one does not close the gate |
| 3 | Learning per step on chosen goals above random goals in all five pairs; each drive, the division of steps, projects and sleep stay only if each has won its own comparison |
| 4 | Random-goal success in the last two days above the first two days, by more than its spread; no manual repair; learning continues in the switch-off test at no less than half the earlier speed |
| 5 | A challenger with `source: own` becomes champion after full confirmation |
| 6 | Defined in the plan of the second world |
| 7 | Owner decision, based on the final test and the [ladder](AUTONOMY_AND_SELF.md) |

## 7. Record of one comparison

The file is `journal/cmp-0007.json` in the half that is tested; the numbers run through both halves. Its form is
[`schemas/world/comparison.schema.json`](../schemas/world/comparison.schema.json).

```json
{"schema": "world-comparison@1", "id": "cmp-0007", "question": "Do pieces help on the same budget?",
 "change": "Dreamer keeps repeated subtrees", "source": "outside",
 "champion": "<commit>", "challenger": "<commit>", "other_half": "<commit>", "lab": "<commit>",
 "world": {"pack": "1", "language": "1", "board": "1"},
 "measure": "matches", "threshold": "5 of 5, +5%", "set": "tuning-a", "seeds": [1, 2, 3, 4, 5],
 "sessions": 10, "budget": 1000000000,
 "pairs": [], "confirmation": null, "verdict": null, "lesson": ""}
```

`pairs`, `confirmation` (the comparison on part B), `verdict` and `lesson` are filled in afterwards in a second commit. The
first commit shows what was promised. The Lab runs a promise with the workflow `world-compare.yml` in three separate jobs: one
reads the private pack, one runs the versions without secret, network or the hidden terms, one judges.

## 8. Common ways to fool oneself

| Trap | Guard |
| --- | --- |
| More computing looks like learning | Equal steps, all chains counted |
| The Explorer picks easy goals | Random goals, fixed tuning set |
| Many tries, one lucky | Two-stage confirmation, count of comparisons, worn-out parts |
| Matches that are not true rules | False share, hidden terms, planted cases |
| Good at its own riddles only | Own tasks are counted apart; only real tuning sequences decide |
| Formulas that fit known families only | Search on two thirds of the families, check on the rest, then tuning data |
| Practice has run out and looks like a standstill | Share of sequences never tried is shown beside every curve |
| The builder tunes on the test | Totals only, log of every opening |
| Stories about the agent's mind | Only measures of section 2 and the tests of the ladder are reported |
