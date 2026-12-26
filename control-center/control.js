// What the owner's buttons may change. Pure, so it is tested without a Worker.
export const SERIES = [1, 10, 25];

export const defaultControl = () => ({ series: null, stop: null, history: [] });

// `series` is the last one asked for; it counts until a later `stop`.
export function applyAction(control, { action, value } = {}, now) {
  const next = { ...defaultControl(), ...control };
  const at = new Date(now).toISOString();
  if (action === 'start') {
    if (!SERIES.includes(value)) throw new Error('unknown length of a series');
    next.series = { at, count: value };
  } else if (action === 'stop') next.stop = at;
  else throw new Error('unknown action');
  next.history = [{ at, action, ...(value === undefined ? {} : { value }) }, ...next.history].slice(0, 50);
  return next;
}
