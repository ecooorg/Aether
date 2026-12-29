# Known methods and the Owner's ideas, goal by goal

**Topic owner:** this document. **Parent:** [Goals](GOALS.md). Searched on 29.12.2026. The sources are mostly preprints, read
through summaries and abstracts, not in full; none of their results was repeated by this project. **A method named here is a
candidate, not a finding.** Read the source in full before building from it.

## 1. Order of use (agreed direction: gather what is known, invent where it fails)

1. For each goal the best known method is run on the island: that is the bar.
2. Where it misses the success number, the reason is found.
3. An own idea is made for that reason, one or two at a time.
4. It stays only if it beats the known one in all five worlds.

## 2. What the search found

- **No single method or system was found that covers all seven goals.**
- The nearest public test is ARC-AGI-3: games with no stated rules or goals. The top private score of its 2026 prize was about
  73%. The methods its report highlights keep a **searchable record of what was seen and done** and a **model of the world written
  as a program that is revised when a prediction fails** ([ARC Prize](https://arcprize.org/blog/arc-prize-2026-results-analysis)).
  Such agents lean on large language models; this project takes the two ideas, not the model. The program search built for
  number sequences is a candidate writer of laws; whether it can do that is not yet tested.

## 3. Goal by goal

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

## 4. Rules taken from the works for every trial

Success and failure written down before the run; marks not averaged; a part stays only if the agent is worse without it; a set
used many times is replaced by a fresh one; unclear is not a pass.

## 5. From the other twelve works (read in full on 29.12.2026)

Design papers and popular editions: ideas to try, not evidence. Each is kept only if the agent is worse without it.

| Goal | Idea | Source work | What to try on the island |
| --- | --- | --- | --- |
| 1. Self; 7. Growth | The forecast and its confidence are written down before the act; a miss is sorted into data, assumption, reasoning, execution or, last, chance | Before You Choose | Score forecasts with the Brier score and keep the kind of miss with the memory |
| 2. Memory | The trust in a stored observation fades with its age; the same news heard twice is not counted twice | DFTES (ephemeris synchronisation) | Age-weighted records, against the newest record simply winning |
| 3. Curiosity | Test what is most likely to change the next decision, and only if the test costs less than it can give | Before You Choose | Choose experiments by value of information, against learning progress alone |
| 4. Initiative | A goal carries its give-up condition from the start; an act that cannot be undone needs more certainty than one that can | Before You Choose; Before Autonomy | Count dead ends and irreversible losses with and without |
| 4. Initiative | A low-effort mode when strength is low, limited in time and then reviewed; several lines of interest kept side by side | Adaptive Homeostasis | Watch whether rest turns into doing nothing, and whether the lived experience narrows |
| 7. Growth | "No failure seen" in n trials still allows a failure rate of about 3/n at 95% confidence | Before Autonomy | Report every "0 times" with its number of trials |
