// ecooorg-scheduler (Cloudflare Worker): dispatches GitHub workflows on time, because GitHub's own schedule
// triggers mostly do not fire (C5.0: 1 of 96; Reverse pulse 5 of 48 a day). One cron trigger, every minute.
// PLAN is looked at every fifth minute and decides by UTC minute and hour.
// Secret GITHUB_TOKEN: fine-grained token with Actions read/write on the listed repositories (set by the owner).
// The same worker runs the sessions of the agent Aether (sessions.js); the Control Center writes its buttons to the
// shared KV namespace and only reads what is reported here. Deployed by the Control Center deploy workflow.
import { newState, tick } from './sessions.js';
import { github } from './github.js';
import { defaultControl } from '../control.js';
const EVERY_TICK = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];
const EVERY_10 = [0, 10, 20, 30, 40, 50];
export const PLAN = [
  // [minutes, hours (null = every hour), repository, workflow, inputs]
  // The old processes of Aether_Genesis, Aether_Reverse and Aether_Lab are retired (owner decisions 2026-12-25 and 26).
  [[35], [0], 'Aether_Lab', 'day.yml', { night: 'true' }], // the agent is measured again if its code or the exam has changed
  [[33], null, 'Aether', 'state.yml', null], // the live state for a new conversation, in case the call after a run was lost
  [[50], [5], 'JobSprache', 'monitor.yml', null],
  // Mosaic (public repository, no Actions-minutes cost). Its own GitHub cron fired about once in five hours (2026-12-19).
  [EVERY_TICK, null, 'Mosaic', 'immogr-archive-collector.yml', null], // source collection, every 5 minutes (own queue)
  [EVERY_10, null, 'Mosaic', 'immogr-archive-processing.yml', null], // property extraction, every 10 minutes (own queue)
  [[17], [3], 'Mosaic', 'immogr-candidates-export.yml', null], // daily external-search candidates HTML into Mosaic-data
  [[41], [2], 'Mosaic', 'data-backup.yml', null], // nightly D1/R2 backup into Mosaic-data
];
async function dispatch(env, repo, workflow, inputs) {
  const body = { ref: 'main' };
  if (inputs) body.inputs = inputs;
  const r = await fetch(`https://api.github.com/repos/ecooorg/${repo}/actions/workflows/${workflow}/dispatches`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.GITHUB_TOKEN}`, Accept: 'application/vnd.github+json', 'User-Agent': 'ecooorg-scheduler', 'X-GitHub-Api-Version': '2022-11-28' },
    body: JSON.stringify(body),
  });
  return `${repo}/${workflow} -> ${r.status}${r.ok ? '' : ` ${(await r.text()).slice(0, 200)}`}`;
}
export function due(date) {
  const m = date.getUTCMinutes(), h = date.getUTCHours();
  return PLAN.filter(([mins, hours]) => mins.some(x => m >= x && m < x + 5) && (!hours || hours.includes(h)));
}
async function read(env, key) {
  const text = await env.AETHER_CC.get(key);
  return text ? JSON.parse(text) : null;
}

// KV allows few writes a day on the free plan: write only when something changed, or every 15 minutes as a sign of life.
export async function runLoop(env, now, gh = github(env.GITHUB_TOKEN)) {
  // before the first button press no series is started, but what is running is still reported and recorded
  const control = (await read(env, 'world:control')) || defaultControl();
  const saved = await read(env, 'world:state');
  const before = JSON.stringify({ ...newState(), ...saved, tick_at: null });
  const state = await tick(gh, control, saved || newState(), now, env.GIT_SHA || null);
  if (JSON.stringify({ ...state, tick_at: null }) !== before || now - Date.parse(state.tick_at || 0) >= 15 * 60e3) {
    state.tick_at = new Date(now).toISOString();
    await env.AETHER_CC.put('world:state', JSON.stringify(state));
  }
}

export default {
  async scheduled(event, env) {
    if (!env.GITHUB_TOKEN) { console.log('GITHUB_TOKEN secret is not set'); return; }
    const when = new Date(event.scheduledTime);
    await runLoop(env, when.getTime()).catch((error) => console.error(`sessions: ${error.message || error}`));
    if (when.getUTCMinutes() % 5 !== 0) return;
    const list = due(when);
    if (!list.length) return;
    const results = await Promise.all(list.map(([, , r, w, i]) => dispatch(env, r, w, i)));
    for (const line of results) (line.includes('-> 204') ? console.log : console.error)(line);
  },
  async fetch() { return new Response(JSON.stringify(PLAN.map(p => p.slice(0, 4))), { headers: { 'content-type': 'application/json' } }); },
};
