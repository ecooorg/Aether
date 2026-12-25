// The twin experiment loop. One tick moves every open round by at most one step. All GitHub access comes in
// through `gh`, so the whole state machine runs in tests without a network.
export const AGENTS = {
  genesis: { repo: 'Aether_Genesis', twin: 'twin_genesis' },
  reverse: { repo: 'Aether_Reverse', twin: 'twin_revers' },
};
// exam parts an idea from outside may aim at
export const COMPONENTS = { genesis: ['solving', 'parents'], reverse: ['choice', 'history', 'archives'] };
const OUTSIDE = 'outside-ideas.yml';
const OUTSIDE_IN_A_ROW = 3;
const QUEUE_FILE = 'twin_generations/outside.json';
const BRIEF_FILE = 'twin_generations/outside_brief.md';
const LAB = 'Aether_Lab';
const EXAM = 'siie-behavior-evaluate.yml';
const SAVE = 'twin-history.yml';
const SAVE_RETRY_MS = 30 * 60e3;
const PHASE_LIMIT_MS = 90 * 60e3;
const COMPARE_EVERY_MS = 6 * 3600e3;
const EXAM_PHASES = ['exam', 'postcheck'];
const KEPT_ON_STOP = ['postcheck_wait', 'postcheck', 'settle_start', 'settle'];

export const newState = () => ({
  agents: Object.fromEntries(Object.keys(AGENTS).map((a) => [a, { round: null }])),
  rounds: [], compares: [], compare: null, events: [], handled: {},
});

export const experimentActive = (control, now) =>
  !!control && (control.mode === 'running' || control.mode === 'paused') && Date.parse(control.until || 0) > now;

const note = (state, now, text) => {
  state.events.unshift({ at: new Date(now).toISOString(), text });
  state.events.length = Math.min(state.events.length, 60);
};

const examBusy = (state) =>
  !!state.compare || Object.values(state.agents).some((a) => a.round && EXAM_PHASES.includes(a.round.phase));

async function dispatch(gh, repo, workflow, inputs) {
  const r = await gh.api('POST', `repos/ecooorg/${repo}/actions/workflows/${workflow}/dispatches`, { ref: 'main', inputs });
  if (r.status !== 204) throw new Error(`dispatch ${repo}/${workflow}: ${r.status}`);
}

async function findRun(gh, repo, workflow, title, since) {
  const r = await gh.api('GET', `repos/ecooorg/${repo}/actions/workflows/${workflow}/runs?event=workflow_dispatch&per_page=20`);
  if (r.status !== 200) throw new Error(`runs ${repo}/${workflow}: ${r.status}`);
  return r.json.workflow_runs.find((x) => x.display_title === title && Date.parse(x.created_at) >= since - 120e3) || null;
}

function enter(round, phase, now, extra = {}) {
  Object.assign(round, extra, { phase, since: now });
  delete round.run;
}

// A run of the current phase that has ended, or null while it is still going.
async function ended(gh, round, repo, workflow, title) {
  const run = await findRun(gh, repo, workflow, title, round.since);
  if (!run) return null;
  round.run = { repo, id: run.id, url: run.html_url };
  return run.status === 'completed' ? run : null;
}

// Per exam part: the verdict and the mean score of the original and of the changed version.
export function summarize(components = {}) {
  const mean = (rows, key) => Math.round((rows.reduce((s, x) => s + (x[key] || 0), 0) / (rows.length || 1)) * 1e4) / 1e4;
  return Object.fromEntries(Object.entries(components).map(([name, row]) => {
    const stages = Object.values(row.stages || {});
    return [name, {
      verdict: row.verdict, gain: mean(stages, 'gain'),
      baseline: mean(stages, 'baseline'), candidate: mean(stages, 'candidate'),
    }];
  }));
}

// What GitHub is really running in the four repositories, whoever started it.
async function running(gh) {
  const found = [];
  for (const repo of [...Object.values(AGENTS).map((a) => a.repo), LAB, 'Aether']) {
    const r = await gh.api('GET', `repos/ecooorg/${repo}/actions/runs?per_page=15`);
    if (r.status !== 200) throw new Error(`runs ${repo}: ${r.status}`);
    for (const run of r.json.workflow_runs.filter((x) => x.status !== 'completed')) {
      found.push({ repo, id: run.id, name: run.name, title: run.display_title, status: run.status, since: run.created_at, url: run.html_url });
    }
  }
  return found;
}

// A public file of an agent repository, or null when it does not exist.
async function readFile(gh, repo, path) {
  const r = await gh.api('GET', `repos/ecooorg/${repo}/contents/${path}?ref=main`);
  if (r.status === 404) return null;
  if (r.status !== 200) throw new Error(`${repo}/${path}: ${r.status}`);
  return new TextDecoder().decode(Uint8Array.from(atob(r.json.content.replace(/\s/g, '')), (c) => c.charCodeAt(0)));
}

// What waits for an outside model, and which ideas from outside wait for their own cycle.
async function readOutside(gh, state, agent) {
  const slot = state.agents[agent];
  const { repo } = AGENTS[agent];
  const data = JSON.parse((await readFile(gh, repo, QUEUE_FILE)) || '{}');
  const ideas = (Array.isArray(data.ideas) ? data.ideas : [])
    .map((row, i) => ({ id: String(row?.id || `o${i}`).slice(0, 40), component: row?.component, text: String(row?.text || '').slice(0, 1000), ...(typeof row?.title === 'string' ? { title: row.title.slice(0, 60) } : {}), from: String(row?.from || 'outside').slice(0, 60), ...(typeof row?.path === 'string' ? { path: row.path } : {}) }))
    .filter((row) => row.text && COMPONENTS[agent].includes(row.component));
  const used = new Set(slot.used || []);
  if (ideas.length) {
    const ledger = JSON.parse((await readFile(gh, repo, 'twin_generations/ideas.json')) || '{}');
    for (const id of ledger.outside_used || []) used.add(id);
  }
  const open = data.request?.status === 'open';
  slot.outside = {
    open, how: open ? data.request.how || 'chat' : null,
    brief: open ? await readFile(gh, repo, BRIEF_FILE) : null,
    queue: ideas.filter((row) => !used.has(row.id)),
  };
}

// Ready-made code from an outside model is counted apart from plain outside ideas.
const sourceOf = (round) => (!round.outside ? 'own' : round.outside.id.startsWith('inj-') ? 'injected' : 'outside');

// The scores and attempts an outside model needs to aim its ideas.
function outsideContext(state, agent) {
  const latest = state.compares.at(-1)?.[agent] || {};
  const quality = (c) => (c.candidate < 0 ? 1 + c.candidate : c.candidate); // errors are kept as negative scores
  const weakest = COMPONENTS[agent].filter((p) => latest[p]).sort((a, b) => quality(latest[a]) - quality(latest[b]))[0];
  const recent = state.rounds.filter((r) => r.agent === agent).slice(0, 6).map((r) => ({
    outcome: r.outcome, part: r.idea?.component, idea: r.idea?.text?.slice(0, 200),
  }));
  return { weakest: weakest || COMPONENTS[agent][0], latest, recent };
}

// The owner's buttons for outside ideas; the agent repository does the writing.
async function outsideRequest(gh, state, agent, wanted, now) {
  const slot = state.agents[agent];
  await dispatch(gh, AGENTS[agent].repo, OUTSIDE, {
    key: now.toString(36), action: wanted.action, how: wanted.how || '', text: wanted.text || '', idea: wanted.id || '',
    context: JSON.stringify(outsideContext(state, agent)),
  });
  if (wanted.action === 'drop') slot.used = [...(slot.used || []), wanted.id].slice(-100);
  note(state, now, `${agent}: ${{ ask: `outside ideas requested (${wanted.how})`, add: 'your ideas sent to the queue', drop: 'a queued idea removed' }[wanted.action]}`);
}

function finish(state, agent, outcome, reason, now) {
  const slot = state.agents[agent];
  const round = slot.round;
  state.rounds.unshift({
    id: round.id, agent, started: round.started, ended: new Date(now).toISOString(), outcome, reason,
    idea: round.idea || null, source: sourceOf(round), rationale: round.rationale || null, files: round.files || [], tokens: round.tokens || 0,
    components: round.components || {}, intake: round.intake || null, exam: round.exam || null,
  });
  state.rounds.length = Math.min(state.rounds.length, 200);
  if (round.idea) {
    const status = outcome === 'accepted' ? 'PASSED' : outcome.toUpperCase();
    slot.feedback = { idea_id: round.idea.id, status, components: round.components || {}, why: (round.rationale || round.idea.text).slice(0, 160), source: round.outside ? 'outside' : 'own', path: round.idea.path };
  }
  if (outcome === 'accepted') slot.last_promotion = { commit: round.commit, tree: round.tree, round: round.id };
  slot.round = null;
  note(state, now, `${agent}: round ${round.id} ${outcome}${reason ? ` (${reason})` : ''}`);
}

async function receiptOf(gh, agent, tree) {
  const { repo, twin } = AGENTS[agent];
  const r = await gh.api('GET', `repos/ecooorg/${repo}/contents/twin_generations/${twin}/promotions/${tree.slice(0, 16)}.json?ref=main`);
  if (r.status === 404) return null;
  if (r.status !== 200) throw new Error(`receipt: ${r.status}`);
  return JSON.parse(atob(r.json.content.replace(/\s/g, '')));
}

async function step(gh, state, agent, now) {
  const slot = state.agents[agent];
  const round = slot.round;
  const { repo, twin } = AGENTS[agent];
  if (now - round.since > PHASE_LIMIT_MS && !round.phase.endsWith('_wait') && !KEPT_ON_STOP.includes(round.phase)) {
    return finish(state, agent, 'failed', `no answer in phase ${round.phase}`, now);
  }
  if (round.phase === 'idea') {
    await dispatch(gh, repo, 'twin-round.yml', { round_id: round.id, feedback: slot.feedback ? JSON.stringify(slot.feedback) : '', outside: round.outside ? JSON.stringify(round.outside) : '' });
    enter(round, 'idea_run', now);
  } else if (round.phase === 'idea_run') {
    const run = await ended(gh, round, repo, 'twin-round.yml', `twin-round ${round.id}`);
    if (!run) return;
    const files = run.conclusion === 'success' ? await gh.artifact(repo, run.id, `twin-round-${round.id}`) : null;
    if (!files?.['round.json']) return finish(state, agent, 'failed', 'the idea run did not produce a report', now);
    const report = files['round.json'];
    Object.assign(round, { idea: round.outside?.title && report.idea ? { ...report.idea, title: round.outside.title } : report.idea, tokens: report.tokens || 0, intake: run.id });
    if (report.status !== 'candidate') return finish(state, agent, 'no_candidate', report.reason || '', now);
    enter(round, 'exam_wait', now, { rationale: report.rationale, files: report.files, tree: report.tree });
  } else if (round.phase === 'exam_wait') {
    if (examBusy(state)) return;
    await dispatch(gh, LAB, EXAM, { executor: agent, run_id: String(round.intake), artifact: `twin-candidate-${round.id}` });
    enter(round, 'exam', now);
  } else if (round.phase === 'exam') {
    const run = await ended(gh, round, LAB, EXAM, `exam ${agent} ${round.intake}`);
    if (!run) return;
    const files = run.conclusion === 'success' ? await gh.artifact(LAB, run.id, `siie-behavior-${run.id}`) : null;
    const verdict = files?.['behavior.json'];
    if (!verdict) return finish(state, agent, 'exam_failed', 'Lab could not judge the candidate', now);
    round.components = summarize(verdict.components);
    round.exam = run.id;
    const parts = Object.values(round.components);
    if (verdict.status === 'NOT_IMPROVED' && parts.length && parts.every((c) => c.candidate === c.baseline)) {
      return finish(state, agent, 'no_effect', 'every score is exactly as before', now);
    }
    if (verdict.status !== 'IMPROVED') {
      return finish(state, agent, 'rejected', verdict.status === 'REJECTED' ? 'the candidate broke the exam' : 'no measurable gain', now);
    }
    enter(round, 'promote', now);
  } else if (round.phase === 'promote') {
    await dispatch(gh, repo, 'twin-promote.yml', { intake_run_id: String(round.intake), artifact: `twin-candidate-${round.id}`, lab_run_id: String(round.exam) });
    enter(round, 'promote_run', now);
  } else if (round.phase === 'promote_run') {
    const run = await ended(gh, round, repo, 'twin-promote.yml', `twin-promote ${round.exam}`);
    if (!run) return;
    if (run.conclusion !== 'success') return finish(state, agent, 'failed', 'promotion did not finish', now);
    const receipt = await receiptOf(gh, agent, round.tree);
    if (!receipt) return finish(state, agent, 'refused', 'the promotion gate refused it', now);
    const log = await gh.api('GET', `repos/ecooorg/${repo}/commits?path=twin_generations/${twin}/promotions/${round.tree.slice(0, 16)}.json&per_page=5`);
    round.commit = log.json?.find((c) => c.commit.message.startsWith('twin: promote'))?.sha;
    enter(round, 'postcheck_wait', now);
  } else if (round.phase === 'postcheck_wait') {
    if (examBusy(state)) return;
    await dispatch(gh, LAB, EXAM, { executor: agent, post_check: round.tree.slice(0, 16) });
    round.checks = (round.checks || 0) + 1;
    enter(round, 'postcheck', now);
  } else if (round.phase === 'postcheck') {
    const run = await ended(gh, round, LAB, EXAM, `post-check ${agent} ${round.tree.slice(0, 16)}`);
    if (!run && now - round.since <= PHASE_LIMIT_MS) return;
    if (run?.conclusion === 'success') return enter(round, 'settle_start', now);
    if (round.checks < 3) return enter(round, 'postcheck_wait', now);
    // no check, no promotion: put the twin back
    await dispatch(gh, repo, 'twin-rollback.yml', { commit: round.commit });
    return finish(state, agent, 'rolled_back', 'the second check never arrived', now);
  } else if (round.phase === 'settle_start') {
    await dispatch(gh, repo, 'twin-post-check.yml', {});
    enter(round, 'settle', now);
  } else if (round.phase === 'settle') {
    const run = await ended(gh, round, repo, 'twin-post-check.yml', 'twin-post-check');
    if (!run && now - round.since <= PHASE_LIMIT_MS) return;
    const receipt = await receiptOf(gh, agent, round.tree);
    if (receipt?.post_check === 'passed') return finish(state, agent, 'accepted', 'passed both checks', now);
    if (receipt?.post_check === 'rolled_back') return finish(state, agent, 'rolled_back', receipt.reason || '', now);
    enter(round, 'settle_start', now);
  }
}

async function compareStep(gh, state, control, now, wanted) {
  if (state.compare) {
    const run = await ended(gh, state.compare, LAB, EXAM, 'compare');
    if (!run) {
      if (now - state.compare.since > PHASE_LIMIT_MS) state.compare = null;
      return;
    }
    const files = run.conclusion === 'success' ? await gh.artifact(LAB, run.id, `siie-behavior-${run.id}`) : null;
    state.compare = null;
    if (!files) return note(state, now, 'comparison with the parents failed');
    const point = { at: new Date(now).toISOString() };
    for (const [agent, { twin }] of Object.entries(AGENTS)) {
      point[agent] = summarize(files[`${agent}__${twin}.json`]?.components);
    }
    state.compares.push(point);
    state.compares.splice(0, state.compares.length - 100);
    return note(state, now, 'comparison with the parents recorded');
  }
  const last = Date.parse(state.compares.at(-1)?.at || 0);
  const periodic = control.mode === 'running' && experimentActive(control, now) && now - Math.max(last, state.compare_tried || 0) > COMPARE_EVERY_MS;
  if ((wanted || periodic) && !examBusy(state)) {
    await dispatch(gh, LAB, EXAM, {});
    state.compare = { phase: 'compare', since: now };
    state.compare_tried = now;
    state.handled.compare = control.requests?.compare || state.handled.compare;
  }
}

// Finished attempts and comparisons are copied to the private data repository, so Cloudflare holds only a
// working copy of them. A record is marked saved only after the writing run has succeeded.
async function saveStep(gh, state, now) {
  const rounds = state.rounds.filter((r) => !r.saved).map(({ saved, ...r }) => ({ type: 'attempt', ...r }));
  const points = state.compares.filter((c) => !c.saved).map(({ saved, ...c }) => ({ type: 'comparison', id: `compare-${c.at}`, ...c }));
  if (state.saving) {
    const run = await ended(gh, state.saving, LAB, SAVE, `twin-history ${state.saving.key}`);
    if (!run && now - state.saving.since <= PHASE_LIMIT_MS) return;
    if (run?.conclusion === 'success') {
      const done = new Set(state.saving.ids);
      for (const r of state.rounds) if (done.has(r.id)) r.saved = true;
      for (const c of state.compares) if (done.has(`compare-${c.at}`)) c.saved = true;
    } else state.save_failed = now;
    state.saving = null;
    return;
  }
  const records = [];
  let size = 0; // one workflow input takes at most 65,535 characters
  for (const record of [...rounds.reverse(), ...points]) {
    size += JSON.stringify(record).length + 1;
    if (records.length && size > 50_000) break;
    records.push(record);
  }
  if (!records.length || now - (state.save_failed || 0) < SAVE_RETRY_MS) return;
  const key = now.toString(36);
  state.save_failed = now; // cleared below; a refused dispatch is not repeated every minute
  await dispatch(gh, LAB, SAVE, { key, records: JSON.stringify(records) });
  state.save_failed = 0;
  state.saving = { since: now, key, ids: records.map((r) => r.id) };
}

// Ends one agent's open round. A candidate that is already going into the copy is not interrupted.
async function cancelRound(gh, state, agent, now) {
  const round = state.agents[agent].round;
  if (!round || round.phase === 'promote_run') return;
  if (round.run) await gh.api('POST', `repos/ecooorg/${round.run.repo}/actions/runs/${round.run.id}/cancel`);
  if (KEPT_ON_STOP.includes(round.phase)) {
    // a promotion that still needs its check stays open and is checked when the experiment runs again
    enter(round, 'postcheck_wait', now);
    round.single = false;
  } else finish(state, agent, 'stopped', 'stopped by the owner', now);
}

async function stop(gh, state, now) {
  for (const agent of Object.keys(state.agents)) await cancelRound(gh, state, agent, now);
  if (state.compare?.run) await gh.api('POST', `repos/ecooorg/${LAB}/actions/runs/${state.compare.run.id}/cancel`);
  state.compare = null;
  note(state, now, 'stop: open runs cancelled');
}

// The owner's cancel of one run shown on the page; anything the page did not list is ignored.
async function cancelRun(gh, state, wanted, now) {
  if (!state.running?.some((r) => r.repo === wanted.repo && r.id === wanted.id)) return;
  const r = await gh.api('POST', `repos/ecooorg/${wanted.repo}/actions/runs/${wanted.id}/cancel`);
  if (r.status !== 202) throw new Error(`cancel ${wanted.repo}: ${r.status}`);
  note(state, now, `cancel of a run in ${wanted.repo} requested`);
}

export async function tick(gh, control, state, now) {
  if (!control || !['running', 'paused', 'stopped'].includes(control.mode)) return state; // unreadable control: do nothing
  const requests = control.requests || {};
  state.error = null;
  const attempt = async (label, work) => {
    try { await work(); } catch (error) { state.error = `${label}: ${String(error.message || error).slice(0, 200)}`; }
  };
  if (requests.stop && requests.stop !== state.handled.stop) {
    await attempt('stop', () => stop(gh, state, now));
    state.handled.stop = requests.stop;
  }
  const asked = requests.cancel_run;
  if (asked && asked.at !== state.handled.cancel_run) {
    await attempt('cancel run', () => cancelRun(gh, state, asked, now));
    state.handled.cancel_run = asked.at;
  }
  for (const agent of Object.keys(state.agents)) {
    const at = requests.cancel_attempt?.[agent];
    if (!at || at === state.handled[`cancel_${agent}`]) continue;
    await attempt(`cancel ${agent}`, () => cancelRound(gh, state, agent, now));
    state.handled[`cancel_${agent}`] = at;
  }
  for (const agent of Object.keys(state.agents)) {
    await attempt(`outside ideas ${agent}`, () => readOutside(gh, state, agent));
    const wanted = requests.outside?.[agent];
    if (!wanted || wanted.at === state.handled[`outside_${agent}`]) continue;
    await attempt(`outside ideas ${agent}`, () => outsideRequest(gh, state, agent, wanted, now));
    state.handled[`outside_${agent}`] = wanted.at;
  }
  // a new run starts at once: attempts made before it do not count against the interval
  if (control.mode === 'running' && control.until !== state.handled.run) {
    for (const slot of Object.values(state.agents)) slot.last_start = 0;
    state.handled.run = control.until;
  }
  for (const [agent, slot] of Object.entries(state.agents)) {
    const enabled = control.agents?.[agent] !== false;
    const one = requests.one_round?.[agent];
    const back = requests.rollback?.[agent];
    if (back && back !== state.handled[`rollback_${agent}`] && !slot.round) {
      await attempt(`rollback ${agent}`, async () => {
        if (slot.last_promotion?.commit) {
          await dispatch(gh, AGENTS[agent].repo, 'twin-rollback.yml', { commit: slot.last_promotion.commit });
          note(state, now, `${agent}: rollback of round ${slot.last_promotion.round} started`);
          slot.last_promotion = null;
        } else note(state, now, `${agent}: nothing to roll back`);
        state.handled[`rollback_${agent}`] = back;
      });
      continue;
    }
    const single = one && one !== state.handled[`one_${agent}`];
    const due = control.mode === 'running' && enabled && experimentActive(control, now)
      && now - (slot.last_start || 0) >= (control.interval_min || 60) * 60e3;
    if (!slot.round && (single || due)) {
      slot.round = { id: `${agent[0]}${now.toString(36)}`, phase: 'idea', since: now, started: new Date(now).toISOString(), single: !!single };
      slot.last_start = now;
      // an outside idea takes a cycle of its own instead of the agent's idea; while some wait, the agent
      // still gets one cycle in four for its own, the only way to see its independence grow
      const next = slot.outside?.queue.find((row) => !(slot.used || []).includes(row.id));
      const streak = slot.outside_streak ?? (slot.last_source === 'outside' ? 1 : 0);
      if (next && streak < OUTSIDE_IN_A_ROW) {
        slot.round.outside = next;
        slot.used = [...(slot.used || []), next.id].slice(-100);
        slot.outside.queue = slot.outside.queue.filter((row) => row.id !== next.id);
        slot.last_source = 'outside';
        slot.outside_streak = streak + 1;
      } else {
        slot.last_source = 'own';
        slot.outside_streak = 0;
      }
      if (single) state.handled[`one_${agent}`] = one;
    }
    // a running experiment finishes its open rounds, also after the 72 hours and for a switched-off agent
    if (slot.round && (control.mode === 'running' || slot.round.single)) {
      await attempt(agent, () => step(gh, state, agent, now));
    }
  }
  const wanted = !!requests.compare && requests.compare !== state.handled.compare;
  if (control.mode === 'running' || wanted || state.compare) await attempt('compare', () => compareStep(gh, state, control, now, wanted));
  await attempt('saving the history', () => saveStep(gh, state, now));
  await attempt('running list', async () => { state.running = await running(gh); });
  return state;
}
