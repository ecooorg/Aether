# Operations: running, watching, stopping and repairing

**Topic owner:** this document. **Parent:** [Agent development strategy](AGENT_DEVELOPMENT_STRATEGY.md), sections 10 and 12.
**Status:** sections 1 to 4 and 7 describe what works today unless a phase is named. No session starts by itself. What runs without
a hand: publication, register, scoreboard and archive check in Aether, and the scheduler that reads the state every minute.

## 1. Ways of running

| Way | Phase | Started by | Frequency |
| --- | --- | --- | --- |
| Round of the tournament | 3 | The Owner's button for a prepared round, or the assistant (`tournament.yml` in Aether_Lab) | one at a time |
| By hand | 0 to 3 | The assistant during work | as needed |
| Series of the champion | 1 to 3, now paused | The Owner's buttons: 1 or 10 sessions, one after another | up to 48 a day |
| Comparison | from 2 | The assistant, later the agent's proposal | one at a time |
| Alone | from 4 | Start button of the Owner | every 30 minutes for up to seven days |

A session has at most 20 minutes and a fixed step budget. Two sessions never overlap.

## 2. Control Center

The page opens with one word – progress, standstill, regress or no signal – decided by exams alone, then shows what needs the
Owner, what runs now and which idea learns best. What it shows, where each number comes from and what the buttons do is
described in one place: [architecture](AETHER_CONTROL_CENTER.md).

## 3. Stop and undo

| Need | Way |
| --- | --- |
| Stop everything | Stop button; a running round, session or comparison is cancelled and nothing new starts |
| Undo a session | Return both memories to the commit before it; both halves together |
| Undo a champion | Return `champion/` to the commit named in the last comparison |
| Doubt about the world | Freeze: no comparison counts until the planted cases pass again |

Undo is always a new commit. History is never rewritten.

## 4. When something breaks

| Sign | Automatic reaction | Then |
| --- | --- | --- |
| Session failed | Memory unchanged, repeated once with the same seed | Second failure stops the series |
| Halves show different session numbers | No new session | Repeat the missing record from the bundle |
| Verified results differ from claimed ones | Session discarded, series stopped | Find the cause before anything else; it is a fault of the interpreter or a leak |
| Malformed message on the board | Session stopped | Fix the chain, add a test |
| Memory larger than its share | Next session cleans hypotheses first, then moves old records | Report if still too large |
| Planted cases fail | Everything stops | Results since the last pass are marked as doubtful |
| No learning for 100 sessions | Boredom rises, outside help may be asked | First look at the share of sequences never tried; if it is used up, the pack is the cause, not the agent. At the next gate: review |
| Own tasks above 15% of the steps, or found among real results | Session discarded | Fault of the session frame: repair it with a test |

A fault in our code is repaired with a test that would have caught it. Tests and thresholds are not loosened to make
something pass.

## 5. Budgets

| Item | Limit |
| --- | --- |
| Session | 20 minutes, 1,000,000,000 steps |
| Actions runs of the program | one session or one comparison at a time; a round of the tournament up to 256 lives, about 18 side by side |
| Outside model | at most 2 requests a week, only under the boredom rule; 0 on the Owner's word |
| Repository | 20 MiB now; up to 20 MiB per version and 60 MiB in total by a separate change when needed |
| `Aether-data` | the ceiling set in Shared Core |
| Cloudflare | working copy of the state only |

## 6. Asking an outside model

1. The rule is met: boredom above 0.8 for three sessions.
2. The request is built from a template: stuck families by their computed signs, kinds of programs tried, what was
   refuted. No tuning or final-test data, no private data.
3. The answer must be pieces or slot formulas in the language, or a described idea. Anything else is discarded.
4. Accepted items enter the board as `source: outside` and are tested like own ideas.
5. The journal records model, date, request and what became of it.

The prompt templates among the Owner's concept papers (`archive/new_concept/` in `Aether-data`) serve as a starting point for this template.

## 7. Data and safety

- Jobs that load agent code have no secrets and cannot write. Jobs with secrets never load agent code.
- The pack is read only by the `prepare` and comparison jobs.
- Links are checked on practice sequences only; the answer never names a position or a term.
- Every new kind of file is added to the backup in the same change.
- Full boards go to `Aether-data` after each session; the restore from there is rehearsed once in phase 1 and before
  phase 4.
- Journals in public repositories contain sequence numbers, programs and numbers, no private data.

## 8. Reports to the Owner

| When | What |
| --- | --- |
| After each step of the plan | Two or three sentences: done, seen, next |
| At a gate | One page: promised, measured, passed or not, recommendation |
| During phase 4 | One short message a day, at once if something stops |
| Weekly from phase 4 | Growth, findings, own share, costs, level |

Reports are in Russian in the chat; records in the repositories are in English. Bad news comes first.

## 9. Who does what

| Role | Task |
| --- | --- |
| Owner | Direction, gates, access, start of autonomous running, end |
| Assistant (outside model) | Builds, repairs, plans comparisons, reports; its work is marked as outside work |
| Aether | Everything inside a session; from phase 5 proposals for its own change |
| Lab | Judges, by fixed rules |
