// What the owner's buttons may change. Pure, so it is tested without a Worker.
export const SERIES = [1, 10, 25];
export const LABEL = /^[a-z0-9-]{1,40}$/;

export const defaultControl = () => ({ series: null, round: null, stop: null, history: [] });

// `series` and `round` are the last ones asked for; they count until a later `stop`.
export function applyAction(control, { action, value } = {}, now) {
  const next = { ...defaultControl(), ...control };
  const at = new Date(now).toISOString();
  if (action === 'start') {
    if (!SERIES.includes(value)) throw new Error('unknown length of a series');
    next.series = { at, count: value };
  } else if (action === 'round') {
    if (typeof value !== 'string' || !LABEL.test(value)) throw new Error('unknown round');
    next.round = { at, label: value };
  } else if (action === 'stop') next.stop = at;
  else throw new Error('unknown action');
  next.history = [{ at, action, ...(value === undefined ? {} : { value }) }, ...next.history].slice(0, 50);
  return next;
}
