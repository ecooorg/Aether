# Ideas that do not buy results with size

**Topic owner:** this document. **Parent:** [Development plan](DEVELOPMENT_PLAN.md).
**Use:** ideas that could bring the agent closer to the goal through method, not through a larger agent or network
(Owner, 28.12.2026), and the log of the daily watch for new methods. Nothing here is accepted or built until it has a
step in the plan. Each idea is first measured for its ceiling: can it give anything at all?
**State (28.12.2026):** ideas 1 to 4 were measured and not taken up ([Results](RESULTS.md)). Ideas 5 to 9 wait for the outcome of the
[tournament](https://github.com/ecooorg/Aether_Lab/blob/main/tournament/README.md), where 5, 7 and 9 live in another form
(`archive`, `repair`, `language`). The daily watch is switched off since 28.12.2026.

## Ideas, in the order to measure them

| No. | Idea | What is new for Aether | First measurement | Origin |
| --- | --- | --- | --- | --- |
| 1 | **Every program against every sequence.** Whatever the search builds is looked up among all unsolved sequences, not only the goals | Today the other sequences are looked at once, in the first session; what the search builds later (with new pieces, in the meet search, in simplify) is checked against the goals only | Count unsolved practice rows that current programs would hit | Used by Gauthier and Urban |
| 2 | **Wave from every find.** Change one part of each solved program and check the variants against all sequences | The measured transforms changed the output (12 of 1,826); this changes the program | Variants of the champion's solutions, counted hits | Program-to-program translation, Gauthier and Urban |
| 3 | **Guesses about links between unsolved sequences.** "B is A plus something simple" while neither has a program; the world checks on further terms. One solution then opens a group | A measure of own ideas that does not depend on matches | Count checked links on practice rows against random pairs | Own, builds on step 02.4 |
| 4 | **Patterns with holes.** The sleep phase finds program shapes with a free place, not only closed parts | Pieces today are fixed subtrees | Share of solutions that a few shapes would shorten; hits of filled shapes | Library learning (Stitch, babble) |
| 5 | **Near misses as stepping stones.** Keep a small, varied store of programs that fit most terms and change them | Closeness is measured and then thrown away | Share of rows with a near miss within one change of a solution | Quality-diversity search |
| 6 | **Learn from all that was built, not only from finds.** Every program is a correct answer for its own output | Training data for the small guide network without new search | Guide trained on built programs against the present guide | Hindsight relabelling |
| 7 | **Guess, run, repair.** A small network sees which terms its program got wrong and changes it | The interpreter's answer flows back into the next proposal | Rows solved per step against one-shot proposals | Recursive small networks, adapted |
| 8 | **Curiosity by compression.** Prefer what shortens the description of everything solved | A drive measured on the agent's own knowledge, not on the hit rate | Only after 4 shows that shortening is possible | Schmidhuber, compression progress |
| 9 | **Invent pieces for what stays unsolved.** Enumerate very small new pieces and keep one only if it explains at least two unsolved sequences | The source of a new piece is the failures, not the finds (unlike 4) | Count practice rows newly hit by such pieces, on held-out terms, against random pieces of the same size | Seed agent, Williams 2026 |

## Sources

- [Gauthier and Urban, Learning program synthesis for integer sequences from scratch](https://arxiv.org/pdf/2202.11908)
- [Gauthier and Urban, Solving one third of the OEIS from scratch](https://aitp-conference.org/2024/abstract/AITP_2024_paper_3.pdf):
  a self-learning loop that kept growing; a program counts when it matches any sequence; program-to-program translation
  added solutions; a larger network gave no clear gain
- [Bowers et al., Top-down synthesis for library learning](https://arxiv.org/abs/2211.16605v2)
- [Poesia et al., Learning formal mathematics from intrinsic motivation](https://arxiv.org/abs/2407.00695)
- [Butt et al., CodeIt: hindsight relabelling](https://arxiv.org/pdf/2402.04858)
- [Jolicoeur-Martineau, Recursive reasoning with tiny networks](https://arxiv.org/abs/2510.04871); a later analysis
  finds that much of the result depends on the task identifiers ([2512.11847](https://arxiv.org/abs/2512.11847v1))
- [Schmidhuber, Driven by compression progress](https://arxiv.org/pdf/0812.4360.pdf)

## Daily watch

One line per finding that could matter: date, what, source, which idea or step it touches.

- 2026-12-28: an agent with no language model grew by learned search-order guidance (without it, 2% of the growth) and by inventing small pieces that fit at least two uncovered tasks (without it, 64%); its acceptance test cut harmful changes but added no growth; one author, synthetic tasks, handicapped start ([Williams, A seed agent that improves its own state](https://arxiv.org/abs/2612.12330)); touches ideas 4 and 9.
