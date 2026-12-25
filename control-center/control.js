// What the owner's buttons may change. Pure, so it is tested without a Worker.
export const AGENT_NAMES = ['genesis', 'reverse'];
export const REPOS = ['Aether', 'Aether_Genesis', 'Aether_Reverse', 'Aether_Lab'];
export const INTERVALS = [30, 60, 120, 240];
const RUN_MS = 72 * 3600e3;

export const defaultControl = () => ({
  mode: 'stopped', until: null, interval_min: 60, agents: { genesis: true, reverse: true }, requests: {}, history: [],
});

export function applyAction(control, { action, agent, value } = {}, now) {
  const next = { ...defaultControl(), ...control };
  next.agents = { ...next.agents };
  next.requests = { ...next.requests };
  const at = new Date(now).toISOString();
  const needAgent = () => { if (!AGENT_NAMES.includes(agent)) throw new Error('unknown agent'); };
  const request = (name) => {
    needAgent();
    next.requests[name] = { ...next.requests[name], [agent]: at };
  };
  if (action === 'start') {
    next.mode = 'running';
    next.until = new Date(now + RUN_MS).toISOString();
  } else if (action === 'pause') {
    if (next.mode !== 'running') throw new Error('nothing is running');
    next.mode = 'paused';
  } else if (action === 'resume') {
    if (next.mode !== 'paused') throw new Error('not paused');
    next.mode = 'running';
  } else if (action === 'stop') {
    next.mode = 'stopped';
    next.until = null;
    next.requests.stop = at;
    delete next.requests.one_round;
    delete next.requests.compare;
  } else if (action === 'cancel_attempt') request('cancel_attempt');
  else if (action === 'cancel_run') {
    if (!REPOS.includes(value?.repo) || !Number.isSafeInteger(value?.id)) throw new Error('unknown run');
    next.requests.cancel_run = { at, repo: value.repo, id: value.id };
  } else if (action === 'ask_outside' || action === 'add_ideas' || action === 'drop_idea') {
    needAgent();
    const text = typeof value === 'string' ? value.trim() : '';
    let wanted;
    if (action === 'ask_outside') {
      if (!['chat', 'gemini'].includes(value)) throw new Error('unknown way to ask');
      wanted = { action: 'ask', how: value };
    } else if (action === 'add_ideas') {
      if (!text || text.length > 4000) throw new Error('paste 1 to 4000 characters');
      wanted = { action: 'add', text };
    } else {
      if (!/^[\w.-]{1,40}$/.test(text)) throw new Error('unknown idea');
      wanted = { action: 'drop', id: text };
    }
    next.requests.outside = { ...next.requests.outside, [agent]: { at, ...wanted } };
  } else if (action === 'agent') {
    needAgent();
    next.agents[agent] = value === true;
  } else if (action === 'interval') {
    if (!INTERVALS.includes(value)) throw new Error('unsupported interval');
    next.interval_min = value;
  } else if (action === 'one_round') request('one_round');
  else if (action === 'rollback') request('rollback');
  else if (action === 'compare') next.requests.compare = at;
  else throw new Error('unknown action');
  next.history = [{ at, action, ...(agent ? { agent } : {}), ...(value !== undefined && action !== 'add_ideas' ? { value } : {}) }, ...next.history].slice(0, 50);
  return next;
}
