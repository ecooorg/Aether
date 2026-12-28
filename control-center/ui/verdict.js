// Progress, standstill or regress: decided by measurements alone, never by a text somebody wrote.
// One yardstick: right answers on the same 2,000 sequences that no participant has practised.
const HOUR = 3600e3;
export const FRESH = 48 * HOUR; // a record counts as progress for two days
export const SILENT = 40 * 60e3; // the scheduler gives a sign of life at least every 15 minutes

// A difference below this cannot be told from chance.
export const noise = (right) => Math.max(5, 0.05 * right);

export function verdict(points = [], now = Date.now(), tickAt = null) {
  const rows = [...points].sort((a, b) => a.at.localeCompare(b.at));
  if (!rows.length) return { state: 'unknown', best: null, last: null, record: null };
  let best = rows[0];
  let record = null; // the last point that beat all before it
  for (const p of rows.slice(1)) {
    if (p.right > best.right + noise(best.right)) { best = p; record = p; }
  }
  const mine = rows.filter((p) => p.who === 'champion');
  const top = Math.max(...mine.map((p) => p.right));
  const fell = mine.length > 1 && mine.at(-1).right < top - noise(top);
  const last = rows.at(-1);
  let state = 'still';
  if (record && now - Date.parse(record.at) <= FRESH) state = 'progress';
  else if (fell) state = 'regress';
  if (tickAt && now - Date.parse(tickAt) > SILENT) state = 'silent';
  return { state, best, last, record, since: (record || rows[0]).at };
}

// Does a prototype still grow at the end of its life? Exams after 0, 1, 2, 3 and 4 quarters.
export function growth(right = []) {
  if (right.length < 5) return 'unknown';
  const early = right[2] - right[0];
  const late = right[4] - right[2];
  if (late <= -noise(right[2])) return 'falling';
  if (late < Math.max(2, 0.02 * right[2])) return 'flat';
  return late >= 0.5 * early ? 'growing' : 'slowing';
}
