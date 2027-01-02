// The days of the project: whether the agent moved against yesterday and against a week ago. Pure, so it is tested.
// Every day is measured on the same islands, so a changed number is a changed agent or island.
export const STEP = 0.02; // a smaller change of the mean share is not called a movement

const shares = (result) => Object.values(result.islands).map((halves) => Math.min(...halves.map(([held, of]) => (of ? held / of : 0))));

export function told(result, needed, counted) {
  const held = Object.values(result.islands).filter((halves) => halves.every(([h, of]) => of >= counted && h >= needed * of)).length;
  const all = shares(result);
  const by = Object.fromEntries(Object.keys(result.islands).map((n, k) => [n, all[k]]));
  return { held, mean: all.reduce((a, b) => a + b, 0) / all.length, exam: result.exam, by };
}

export function direction(now, then) {
  const up = now.held > then.held || now.mean - then.mean >= STEP;
  const down = now.held < then.held || now.mean - then.mean <= -STEP;
  if (up && down) return 'mixed';
  if (up) return 'progress';
  return down ? 'regress' : 'same';
}

const before = (date, days) => new Date(Date.parse(date) - days * 86400e3).toISOString().slice(0, 10);

// The last week of measured days, oldest first, and what today is compared with.
export function week(book, needed, counted) {
  const all = Object.entries(book?.days || {}).sort(([a], [b]) => a.localeCompare(b));
  const measured = all.filter(([, d]) => d.result).map(([date, d]) => ({ date, agent: d.result.agent, lived: d.result.lived, ...told(d.result, needed, counted) }));
  if (!measured.length) return null;
  const now = measured.at(-1);
  const at = (days) => measured.filter((d) => d.date <= before(now.date, days)).at(-1);
  const compared = [['yesterday', at(1)], at(7) ? ['a week ago', at(7)] : ['the first day', measured[0]]]
    .filter(([, then]) => then && then !== now)
    .map(([name, then]) => ({ name, date: then.date, way: direction(now, then), held: now.held - then.held, mean: now.mean - then.mean }));
  let since = now.date;
  for (let k = measured.length - 1; k >= 0 && measured[k].agent === now.agent; k -= 1) since = measured[k].date;
  const days = measured.filter((d) => d.date > before(now.date, 7));
  const last = at(1);
  return {
    days,
    // each goal on its own: what it was on each shown day, and how many points it moved since the day before
    goals: Object.fromEntries(Object.keys(now.by).map((n) => [n, {
      shares: days.map((d) => d.by[n]), moved: last ? Math.round(100 * (now.by[n] - last.by[n])) : null,
    }])),
    compared,
    unchanged: Math.round((Date.parse(now.date) - Date.parse(since)) / 86400e3),
    work: all.filter(([date]) => date > before(all.at(-1)[0], 7)).map(([date, d]) => ({
      date, lives: d.work?.lives || 0, variants: d.work?.variants || 0, seconds: d.result?.seconds,
      changed: measured.some((m, k) => k && m.date === date && m.agent !== measured[k - 1].agent),
    })),
  };
}

// What is said under one gap: whether it is a step back, and what the best changed copy did for it. The copies are judged on
// islands of their own, not on the control islands, and it is said so.
export function gapLines(gap, day) {
  const out = [];
  if (gap.proven_worse) out.push({ text: 'Worse than the version before, and not by chance.', bad: true });
  else if (gap.was && gap.was.share - gap.held / gap.of >= STEP) out.push({ text: `It was ${Math.round(100 * gap.was.share)}% on ${day(gap.was.day)}. The drop is small enough to be chance.`, bad: false });
  if (gap.best_copy === undefined) out.push({ text: 'No changed copy has been judged on it yet.', bad: false });
  else if (gap.best_copy <= 0) out.push({ text: 'No changed copy of the agent has moved it up.', bad: true });
  else {
    const added = `The best changed copy added ${gap.best_copy} ${gap.best_copy === 1 ? 'island' : 'islands'} on its own test islands`;
    if (gap.best_copy >= gap.short) out.push({ text: `${added}, yet did not replace the agent.`, bad: false });
    else out.push({ text: `${added}; ${gap.short} are missing.`, bad: gap.best_copy < gap.short / 2 });
  }
  return out;
}
