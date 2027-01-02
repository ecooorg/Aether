// Who the agent is and what it holds. Everything comes from the Lab: `agent/passport.json` says who it is, `island/days.json`
// what was measured. Pure, so it is tested. No name of an agent is written in the code of the page.
import { told } from './days.js';

// The agent of today, or the plain statement that its numbers are not there yet: the numbers of another agent are never
// shown under its name.
export function standing(book, passport, needed, counted) {
  const now = book?.now;
  const name = passport?.name || now?.name;
  if (!name) return null;
  const generation = passport?.generation ?? now?.generation;
  const known = !!now?.islands && (!passport || passport.learner === now.learner);
  if (!known) return { name, generation, known: false };
  const before = now.before?.islands ? { name: now.before.name, ...told(now.before, needed, counted) } : null;
  return { name, generation, known, since: now.since, from: now.from, day: now.day, of: now.of, before, shares: now.shares || {}, ...told(now, needed, counted) };
}

// Every version, oldest first, with the numbers of the daily islands or, until they are there, of those on which it won.
export function versions(early, book) {
  const later = (book?.agents || []).map((agent) => {
    const measured = agent.daily || agent.won?.after;
    return measured && { name: agent.name, exam: measured.exam, islands: measured.islands, won: agent.daily ? null : agent.won.islands };
  });
  return [...(early || []), ...later.filter(Boolean)];
}

const EARLY = { third: '3rd' }; // measured on the daily islands before there was a history of agents
export const nameOf = (learner, book) => (book?.agents || []).find((a) => a.learner === learner)?.name || EARLY[learner] || '–';

// Who was the main agent on a day, and whether it was new then.
export function agentOn(date, book) {
  const agents = book?.agents || [];
  const mine = agents.filter((a) => a.since <= date).at(-1);
  return { name: mine?.name || nameOf(book?.days?.[date]?.result?.agent, book), isNew: agents.indexOf(mine) > 0 && mine.since === date };
}
