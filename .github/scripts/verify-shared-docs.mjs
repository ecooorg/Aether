#!/usr/bin/env node
/**
 * Read-only check of the documentation hierarchy: canonical index and roadmap, one NEXT.md queue per project,
 * no retired local plans. Byte parity is verified by scripts/publish.py; the private archive by
 * scripts/verify_data_archive.py.
 */
import { readFileSync } from 'node:fs';

const CANONICAL_REPO = 'ecooorg/Aether';
const NEXT_HEADINGS = [
  '## 1. Strategic alignment',
  '## 2. Current state',
  '## 3. Current development phase',
  '## 4. Active work packages',
  '## 5. Execution backlog',
  '## 6. Cross-project dependencies',
  '## 7. Acceptance criteria',
  '## 8. Risks and blockers',
  '## 9. Evidence and verification',
  '## 10. Next transition',
];
const GITHUB_TOKEN = process.env.GITHUB_TOKEN || '';

function fail(message) {
  throw new Error(message);
}

function apiHeaders(token) {
  return {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

async function remoteFile(repo, path, ref = 'main') {
  const token = GITHUB_TOKEN;
  const encodedPath = path.split('/').map(encodeURIComponent).join('/');
  const url = `https://api.github.com/repos/${repo}/contents/${encodedPath}?ref=${encodeURIComponent(ref)}`;
  const response = await fetch(url, { headers: apiHeaders(token) });
  if (!response.ok) {
    fail(`${repo}/${path}: GitHub API returned ${response.status} ${response.statusText}`);
  }
  const payload = await response.json();
  if (payload.type !== 'file' || payload.encoding !== 'base64' || typeof payload.content !== 'string') {
    fail(`${repo}/${path}: expected a base64 file response`);
  }
  return Buffer.from(payload.content.replace(/\s/g, ''), 'base64');
}


async function remoteTree(repo) {
  const token = GITHUB_TOKEN;
  const headers = apiHeaders(token);
  const branchResponse = await fetch(`https://api.github.com/repos/${repo}/branches/main`, { headers });
  if (!branchResponse.ok) fail(`${repo}: cannot read main branch (${branchResponse.status} ${branchResponse.statusText})`);
  const branch = await branchResponse.json();
  const rootTreeSha = branch.commit?.commit?.tree?.sha;
  if (!rootTreeSha) fail(`${repo}: main branch response has no tree SHA`);

  // Prefer one recursive request. It is complete for normal-sized trees and
  // avoids exhausting the shared GitHub API quota with one request per folder.
  const recursiveResponse = await fetch(
    `https://api.github.com/repos/${repo}/git/trees/${rootTreeSha}?recursive=1`,
    { headers },
  );
  if (!recursiveResponse.ok) {
    fail(`${repo}: cannot read recursive tree ${rootTreeSha} (${recursiveResponse.status} ${recursiveResponse.statusText})`);
  }
  const recursivePayload = await recursiveResponse.json();
  if (!recursivePayload.truncated) {
    const entries = new Map();
    for (const entry of recursivePayload.tree || []) {
      if (entry.type === 'blob') {
        if (entries.has(entry.path)) fail(`${repo}: duplicate tree path ${entry.path}`);
        entries.set(entry.path, { ...entry, path: entry.path });
      }
    }
    return { sha: branch.commit.sha, entries };
  }

  const pending = [{ sha: rootTreeSha, prefix: '' }];
  const entries = new Map();
  const visited = new Set();
  await new Promise((resolve, reject) => {
    let active = 0;
    let settled = false;
    const pump = () => {
      if (settled) return;
      while (active < 2 && pending.length) {
        const current = pending.shift();
        if (!current || visited.has(current.sha)) continue;
        visited.add(current.sha);
        active += 1;
        fetch(`https://api.github.com/repos/${repo}/git/trees/${current.sha}`, { headers })
          .then(async (response) => {
            if (!response.ok) fail(`${repo}: cannot read tree ${current.sha} (${response.status} ${response.statusText})`);
            const payload = await response.json();
            if (payload.truncated) fail(`${repo}: tree ${current.sha} is truncated even without recursive traversal`);
            for (const entry of payload.tree || []) {
              const path = current.prefix ? `${current.prefix}/${entry.path}` : entry.path;
              if (entry.type === 'tree') {
                pending.push({ sha: entry.sha, prefix: path });
              } else if (entry.type === 'blob') {
                if (entries.has(path)) fail(`${repo}: duplicate tree path ${path}`);
                entries.set(path, { ...entry, path });
              }
            }
          })
          .catch((error) => {
            if (!settled) {
              settled = true;
              reject(error);
            }
          })
          .finally(() => {
            active -= 1;
            if (settled) return;
            if (!pending.length && active === 0) {
              settled = true;
              resolve();
            } else {
              pump();
            }
          });
      }
      if (!pending.length && active === 0 && !settled) {
        settled = true;
        resolve();
      }
    };
    pump();
  });
  return { sha: branch.commit.sha, entries };
}

function checkNext(repo, text) {
  if (text.includes('\\n')) fail(`${repo}/NEXT.md: contains a literal escaped newline; use real Markdown line breaks`);
  let previous = -1;
  for (const heading of NEXT_HEADINGS) {
    const first = text.indexOf(heading);
    if (first < 0 || first <= previous || text.indexOf(heading, first + heading.length) >= 0) {
      fail(`${repo}/NEXT.md: missing, duplicated or out-of-order section ${heading}`);
    }
    previous = first;
  }
  if (!text.includes('https://github.com/ecooorg/Aether/blob/main/AETHER_DEVELOPMENT_ROADMAP.md')) {
    fail(`${repo}/NEXT.md: missing canonical Aether Roadmap link`);
  }
  if (text.includes('Owner plan execution checklist')) {
    fail(`${repo}/NEXT.md: shared Owner Plan must live in Aether Development Roadmap, not a local queue`);
  }
  if (repo === 'ecooorg/Aether_Reverse') {
    const packages = [...text.matchAll(/^### Package [1-6] — /gm)].map((match) => match[0]);
    if (packages.length !== 6) fail('Aether_Reverse/NEXT.md: expected all six ordered package headings under section 4');
  }
}


function checkMarkdownLinks(repo, fromPath, markdown, entries) {
  const links = [...markdown.matchAll(/!?\[[^\]]*\]\(([^)]+)\)/g)];
  for (const match of links) {
    const href = match[1].trim().replace(/^<|>$/g, '');
    if (!href || href.startsWith('#') || /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(href)) continue;
    const target = href.split(/[?#]/, 1)[0];
    if (!target) continue;
    let segments = target.startsWith('/') ? [] : fromPath.split('/').slice(0, -1);
    for (const rawSegment of target.split('/')) {
      let segment;
      try { segment = decodeURIComponent(rawSegment); } catch { fail(`${repo}/${fromPath}: malformed URL encoding in link ${href}`); }
      if (!segment || segment === '.') continue;
      if (segment === '..') segments.pop();
      else segments.push(segment);
    }
    const resolved = segments.join('/');
    const exists = target.endsWith('/')
      ? [...entries.keys()].some((candidate) => candidate.startsWith(`${resolved}/`))
      : entries.has(resolved) || [...entries.keys()].some((candidate) => candidate.startsWith(`${resolved}/`));
    if (!exists) fail(`${repo}/${fromPath}: broken local Markdown link ${href} (resolved to ${resolved})`);
  }
}

async function verifyProjectHierarchy() {
  const projects = [
    {
      repo: 'ecooorg/Aether_Genesis',
      forbiddenPaths: ['docs/ROADMAP.md'],
      forbiddenIndexReferences: ['docs/ROADMAP.md'],
    },
    {
      repo: 'ecooorg/Aether_Reverse',
      forbiddenPaths: ['docs/ROADMAP.md', 'docs/ITERATION_READINESS.md', 'docs/AETHER_COGNITIVE_DEVELOPMENT.md'],
      forbiddenIndexReferences: ['docs/ROADMAP.md', 'ITERATION_READINESS.md', 'AETHER_COGNITIVE_DEVELOPMENT.md'],
    },
    {
      repo: 'ecooorg/Aether_Lab',
      forbiddenPaths: ['docs/ROADMAP.md', 'docs/PLAN.md', 'cognitive/docs/ACE_ROADMAP.md', 'cognitive/Aether_Cognitive_Engine_Project_Proposal.md'],
      forbiddenIndexReferences: ['docs/ROADMAP.md', 'docs/PLAN.md', 'ACE_ROADMAP.md', 'Aether_Cognitive_Engine_Project_Proposal.md'],
    },
  ];
  const snapshots = new Map();
  for (const project of projects) {
    const snapshot = await remoteTree(project.repo);
    snapshots.set(project.repo, snapshot);
    const [agentsBytes, nextBytes, indexBytes] = await Promise.all([
      remoteFile(project.repo, 'AGENTS.md', snapshot.sha),
      remoteFile(project.repo, 'NEXT.md', snapshot.sha),
      remoteFile(project.repo, 'docs/INDEX.md', snapshot.sha),
    ]);
    const agents = agentsBytes.toString('utf8');
    const index = indexBytes.toString('utf8');
    const next = nextBytes.toString('utf8');
    checkNext(project.repo, next);
    checkMarkdownLinks(project.repo, 'AGENTS.md', agents, snapshot.entries);
    checkMarkdownLinks(project.repo, 'NEXT.md', next, snapshot.entries);
    checkMarkdownLinks(project.repo, 'docs/INDEX.md', index, snapshot.entries);
    if (!/NEXT\.md[^\n]{0,120}(?:sole|only|authoritative)[^\n]{0,80}(?:queue|task)|(?:sole|only) local (?:execution )?queue/i.test(agents)) {
      fail(`${project.repo}/AGENTS.md: does not declare root NEXT.md as the sole local execution queue`);
    }
    if (!/central Aether Roadmap|AETHER_DEVELOPMENT_ROADMAP\.md/i.test(agents)) {
      fail(`${project.repo}/AGENTS.md: does not defer cross-project milestones to the canonical Aether Roadmap`);
    }
    if (!/code[\s\S]{0,180}exact-SHA|exact-SHA[\s\S]{0,180}code/i.test(agents)) {
      fail(`${project.repo}/AGENTS.md: does not identify code and exact-SHA evidence as implementation truth`);
    }
    for (const retired of project.forbiddenPaths) {
      if (snapshot.entries.has(retired)) fail(`${project.repo}/${retired}: retired local planning document still exists`);
    }
    for (const retired of project.forbiddenIndexReferences) {
      if (index.includes(retired)) fail(`${project.repo}/docs/INDEX.md: still links retired document ${retired}`);
    }
    if (!index.includes('NEXT.md')) fail(`${project.repo}/docs/INDEX.md: does not point to the local execution queue`);
  }
  console.log('Verified Genesis, Reverse and Lab: one canonical strategic roadmap, one root NEXT.md queue per project, no retired local plans.');
  return snapshots;
}

async function main() {
  if (!GITHUB_TOKEN) fail('GITHUB_TOKEN is missing from the workflow environment.');
  const canonicalSnapshot = await remoteTree(CANONICAL_REPO);
  const canonicalIndex = (await remoteFile(CANONICAL_REPO, 'docs/INDEX.md', canonicalSnapshot.sha)).toString('utf8');
  checkMarkdownLinks(CANONICAL_REPO, 'docs/INDEX.md', canonicalIndex, canonicalSnapshot.entries);
  await verifyProjectHierarchy();

  const roadmap = readFileSync('AETHER_DEVELOPMENT_ROADMAP.md', 'utf8');
  if (!roadmap.startsWith('# Aether Development Roadmap')) fail('Canonical Aether Development Roadmap is missing or malformed');
  if (/^- \[[ x]\]/m.test(roadmap)) fail('AETHER_DEVELOPMENT_ROADMAP.md must not contain local execution checkboxes');
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
