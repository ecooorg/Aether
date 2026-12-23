#!/usr/bin/env node
/**
 * Read-only verifier for the canonical Aether documentation publication.
 * Verifies all shared files against the four mirrors, Shared Core v8, the AI-only
 * contract hash, the common NEXT structure, project documentation hierarchy, private archive integrity and publication evidence.
 */
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const CANONICAL_REPO = 'ecooorg/Aether';
const MIRRORS = [
  'ecooorg/Aether_Genesis',
  'ecooorg/Aether_Reverse',
  'ecooorg/Aether_Lab',
  'ecooorg/Aether-data',
];
const PUBLIC_MIRRORS = MIRRORS.filter((repo) => repo !== 'ecooorg/Aether-data');
const SHARED_FILES = [
  'docs/SELF_IMPROVEMENT_SYSTEM_SPECIFICATION.md',
  'docs/AI_MODEL_ORCHESTRATION.md',
  'docs/AI_AGENT_ROLES_AND_RESPONSIBILITIES.md',
  'docs/SELF_IMPROVEMENT_LIFECYCLE.md',
  'docs/CAPABILITY_EVALUATION.md',
  'docs/EVOLUTION_MEMORY_AND_KNOWLEDGE.md',
  'docs/DOCUMENTATION_COMPLIANCE.md',
  'docs/SELF_IMPROVEMENT_REQUIREMENTS.json',
  'docs/SELF_IMPROVEMENT_TRACEABILITY_MATRIX.md',
  'docs/SELF_IMPROVEMENT_SYNC.md',
  'docs/SELF_IMPROVEMENT_SYNC.json',
];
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
const CORE_VERSION = 'v8';
const CORE_SHA256 = '2a26cd3db0203d626d01411fb70c38fec1587cde5fc4af7deb93ed9e0fd2be36';
const AI_ONLY_SHA256 = 'c0e9e00d08744df478a743ad8b00c38b90d779240decc31e253b5bb9ebcd5172';
const GITHUB_TOKEN = process.env.GITHUB_TOKEN || '';
const DATA_TOKEN = process.env.ECOOORG_DATA_TOKEN || '';
let dataCheckoutPath;

function privateGit(args, options = {}) {
  if (!DATA_TOKEN) fail('ECOOORG_DATA_TOKEN secret is required to read private Aether-data.');
  const basic = Buffer.from(`x-access-token:${DATA_TOKEN}`, 'utf8').toString('base64');
  const env = {
    ...process.env,
    GIT_TERMINAL_PROMPT: '0',
    GIT_CONFIG_COUNT: '1',
    GIT_CONFIG_KEY_0: 'http.https://github.com/.extraheader',
    GIT_CONFIG_VALUE_0: `AUTHORIZATION: basic ${basic}`,
  };
  return execFileSync('git', args, { env, encoding: null, maxBuffer: 64 * 1024 * 1024, ...options });
}

function privateDataCheckout() {
  if (dataCheckoutPath) return dataCheckoutPath;
  const directory = mkdtempSync(join(tmpdir(), 'aether-data-'));
  try {
    privateGit([
      'clone', '--quiet', '--depth=1', '--no-checkout',
      'https://github.com/ecooorg/Aether-data.git', directory,
    ], { stdio: 'pipe' });
    dataCheckoutPath = directory;
    process.on('exit', () => {
      try { rmSync(directory, { recursive: true, force: true }); } catch {}
    });
    return directory;
  } catch (error) {
    try { rmSync(directory, { recursive: true, force: true }); } catch {}
    fail(`ecooorg/Aether-data: authenticated Git tree fetch failed (${String(error.message || error).slice(0, 240)})`);
  }
}

function fail(message) {
  throw new Error(message);
}

function sha256(bytes) {
  return createHash('sha256').update(bytes).digest('hex');
}

function gitBlobSha(bytes) {
  const header = Buffer.from(`blob ${bytes.length}\0`, 'utf8');
  return createHash('sha1').update(Buffer.concat([header, bytes])).digest('hex');
}

function apiHeaders(token) {
  return {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

async function remoteFile(repo, path, ref = 'main') {
  if (repo === 'ecooorg/Aether-data') {
    const directory = privateDataCheckout();
    try {
      const revision = ref === 'main' ? 'origin/main' : ref;
      return privateGit(['-C', directory, 'show', `${revision}:${path}`], { stdio: 'pipe' });
    } catch (error) {
      fail(`ecooorg/Aether-data/${path}: cannot read private Git object (${String(error.message || error).slice(0, 200)})`);
    }
  }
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
  if (repo === 'ecooorg/Aether-data') {
    const directory = privateDataCheckout();
    let revision;
    let listing;
    try {
      revision = privateGit(['-C', directory, 'rev-parse', 'origin/main']).toString('utf8').trim();
      listing = privateGit(['-C', directory, 'ls-tree', '-r', '-l', '-z', 'origin/main']);
    } catch (error) {
      fail(`ecooorg/Aether-data: cannot enumerate private Git tree (${String(error.message || error).slice(0, 240)})`);
    }
    const entries = new Map();
    for (const record of listing.toString('utf8').split('\0')) {
      if (!record) continue;
      const tab = record.indexOf('\t');
      if (tab < 0) fail('ecooorg/Aether-data: malformed git ls-tree record');
      const [mode, type, sha, sizeText] = record.slice(0, tab).trim().split(/\\s+/);
      const path = record.slice(tab + 1);
      if (type !== 'blob') continue;
      if (entries.has(path)) fail(`ecooorg/Aether-data: duplicate tree path ${path}`);
      entries.set(path, { mode, type, sha, size: Number(sizeText), path });
    }
    return { sha: revision, entries };
  }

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

async function remoteBlob(repo, sha) {
  if (repo === 'ecooorg/Aether-data') {
    const directory = privateDataCheckout();
    try {
      return privateGit(['-C', directory, 'cat-file', 'blob', sha], { stdio: 'pipe' });
    } catch (error) {
      fail(`ecooorg/Aether-data: cannot read blob ${sha} (${String(error.message || error).slice(0, 200)})`);
    }
  }
  const token = GITHUB_TOKEN;
  const response = await fetch(`https://api.github.com/repos/${repo}/git/blobs/${sha}`, { headers: apiHeaders(token) });
  if (!response.ok) fail(`${repo}: cannot read blob ${sha} (${response.status} ${response.statusText})`);
  const payload = await response.json();
  if (payload.encoding !== 'base64' || typeof payload.content !== 'string') {
    fail(`${repo}: blob ${sha} was not returned as base64`);
  }
  return Buffer.from(payload.content.replace(/\s/g, ''), 'base64');
}

function checkManifestGroups(actual, expected, repo) {
  const keys = new Set([...Object.keys(actual), ...Object.keys(expected || {})]);
  for (const key of keys) {
    const a = actual[key];
    const e = expected?.[key];
    if (!a || !e || a.files !== e.files || a.bytes !== e.bytes || a.jsonl_rows !== e.jsonl_rows) {
      fail(`${repo}/MANIFEST.json: group ${key} differs; actual ${JSON.stringify(a)}, recorded ${JSON.stringify(e)}`);
    }
  }
}

function canonicalFile(path) {
  return readFileSync(path);
}

function extractCore(agentText) {
  const begin = `<!-- BEGIN SHARED CORE ${CORE_VERSION} -->`;
  const end = `<!-- END SHARED CORE ${CORE_VERSION} -->`;
  const start = agentText.indexOf(begin);
  const finish = agentText.indexOf(end, start);
  if (start < 0 || finish < start) fail(`AGENTS.md: missing or misordered Shared Core ${CORE_VERSION} markers`);
  return Buffer.from(agentText.slice(start, finish + end.length) + '\n', 'utf8');
}

function extractAiOnly(agentText) {
  const heading = '## AI-only development and documentation contract';
  const start = agentText.indexOf(heading);
  const finish = agentText.indexOf('\n## Project rules', start);
  if (start < 0 || finish <= start) fail('AGENTS.md: missing AI-only development and documentation contract');
  return Buffer.from(agentText.slice(start, finish).trimEnd() + '\n', 'utf8');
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

async function verifyPrivateArchive(snapshots) {
  const repo = 'ecooorg/Aether-data';
  const snapshot = await remoteTree(repo);
  const [agentsBytes, branchesReadmeBytes, archiveReadmeBytes, archiveManifestBytes, manifestBytes, indexBytes] = await Promise.all([
    remoteFile(repo, 'AGENTS.md', snapshot.sha),
    remoteFile(repo, 'branches/README.md', snapshot.sha),
    remoteFile(repo, 'archive/documentation-cleanup/README.md', snapshot.sha),
    remoteFile(repo, 'archive/documentation-cleanup/MANIFEST.json', snapshot.sha),
    remoteFile(repo, 'MANIFEST.json', snapshot.sha),
    remoteFile(repo, 'docs/INDEX.md', snapshot.sha),
  ]);
  const agents = agentsBytes.toString('utf8');
  const branchesReadme = branchesReadmeBytes.toString('utf8');
  const archiveReadme = archiveReadmeBytes.toString('utf8');
  checkMarkdownLinks(repo, 'AGENTS.md', agents, snapshot.entries);
  checkMarkdownLinks(repo, 'branches/README.md', branchesReadme, snapshot.entries);
  checkMarkdownLinks(repo, 'archive/documentation-cleanup/README.md', archiveReadme, snapshot.entries);
  checkMarkdownLinks(repo, 'docs/INDEX.md', indexBytes.toString('utf8'), snapshot.entries);
  if (!agents.includes('historical') || !agents.includes('non-authoritative') || !agents.includes('branches/<repo>/<branch>')) {
    fail('Aether-data/AGENTS.md: branch snapshots are not explicitly marked historical and non-authoritative');
  }
  if (!branchesReadme.includes('Nothing under `branches/` is authoritative.')) {
    fail('Aether-data/branches/README.md: missing explicit non-authoritative snapshot warning');
  }
  if (!agents.includes('AETHER_DEVELOPMENT_ROADMAP.md') || !agents.includes('MUST NOT gain a root `NEXT.md`')) {
    fail('Aether-data/AGENTS.md: missing canonical roadmap and no-local-queue boundary');
  }
  if (!archiveReadme.includes('ecooorg/Aether/AETHER_DEVELOPMENT_ROADMAP.md') || !archiveReadme.includes('root `NEXT.md`')) {
    fail('Aether-data/archive/documentation-cleanup/README.md: stale planning authority guidance');
  }

  const archiveManifest = JSON.parse(archiveManifestBytes.toString('utf8'));
  const requiredArchivedSources = [
    'ecooorg/Aether_Genesis/docs/ROADMAP.md',
    'ecooorg/Aether_Lab/cognitive/docs/ACE_ROADMAP.md',
    'ecooorg/Aether_Lab/cognitive/Aether_Cognitive_Engine_Project_Proposal.md',
    'ecooorg/Aether_Reverse/docs/ARCHITECTURE.md',
    'ecooorg/Aether_Reverse/docs/CAPABILITIES.md',
    'ecooorg/Aether_Reverse/docs/MCP.md',
    'ecooorg/Aether_Reverse/docs/AETHER_ARCHITECTURE.md',
    'ecooorg/Aether_Reverse/docs/AETHER_EVOLUTION.md',
    'ecooorg/Aether_Reverse/docs/ITERATION_READINESS.md',
    'ecooorg/Aether_Reverse/docs/AETHER_COGNITIVE_DEVELOPMENT.md',
  ];
  const archiveEntries = archiveManifest.entries || [];
  const archiveBySource = new Map(archiveEntries.map((entry) => [entry.source, entry]));
  const uniqueArchivePaths = new Set();
  if (archiveBySource.size !== archiveEntries.length) fail('Aether-data archive manifest contains duplicate source paths');
  for (const entry of archiveEntries) {
    if (!entry.source || !entry.source_blob_sha || !entry.archive || !entry.reason || !Number.isInteger(entry.bytes)) {
      fail('Aether-data archive manifest contains an incomplete provenance entry');
    }
    if (uniqueArchivePaths.has(entry.archive)) fail(`Aether-data archive manifest contains duplicate archive path ${entry.archive}`);
    uniqueArchivePaths.add(entry.archive);
    const archived = snapshot.entries.get(entry.archive);
    if (!archived || archived.sha !== entry.source_blob_sha || archived.size !== entry.bytes) {
      fail(`Aether-data archive manifest entry does not match its preserved blob: ${entry.archive}`);
    }
  }
  for (const source of requiredArchivedSources) {
    const entry = archiveBySource.get(source);
    if (!entry || entry.archived_at !== '2026-12-23') fail(`Aether-data archive manifest is missing the 2026-12-23 entry for ${source}`);
    const archived = snapshot.entries.get(entry.archive);
    if (!archived || archived.sha !== entry.source_blob_sha || archived.size !== entry.bytes) {
      fail(`Aether-data archive copy does not match its source blob/byte count: ${entry.archive}`);
    }
    const parts = source.split('/');
    const sourceRepo = parts.slice(0, 2).join('/');
    const sourcePath = parts.slice(2).join('/');
    const sourceSnapshot = snapshots.get(sourceRepo);
    const current = sourceSnapshot?.entries.get(sourcePath);
    if (current && current.sha === entry.source_blob_sha) {
      fail(`${source}: the archived historical blob remains unchanged in the active repository`);
    }
  }

  if (snapshot.entries.has('NEXT.md') || snapshot.entries.has('ROADMAP.md') || snapshot.entries.has('AETHER_DEVELOPMENT_ROADMAP.md')) {
    fail('Aether-data must remain a data/archive store, not a project roadmap or execution queue owner');
  }

  const manifest = JSON.parse(manifestBytes.toString('utf8'));
  if (manifest.schema !== 'ecooorg.data-manifest/1' || manifest.depth !== 1 || (manifest.exclude || []).length !== 0) {
    fail('Aether-data/MANIFEST.json: unexpected schema, depth or exclusions');
  }
  const files = [...snapshot.entries.values()]
    .filter((entry) => entry.path !== 'MANIFEST.json')
    .sort((a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0));
  const listing = files.map((entry) => `${entry.path} ${entry.size || 0}\n`).join('');
  const listingHash = sha256(Buffer.from(listing, 'utf8'));
  const groups = {};
  for (const entry of files) {
    const parts = entry.path.split('/');
    const key = parts.length > 1 ? parts[0] : '.';
    if (!groups[key]) groups[key] = { bytes: 0, files: 0, jsonl_rows: 0 };
    groups[key].files += 1;
    groups[key].bytes += entry.size || 0;
  }
  const jsonlFiles = files.filter((entry) => entry.path.endsWith('.jsonl'));
  for (const entry of jsonlFiles) {
    const bytes = await remoteBlob(repo, entry.sha);
    const rows = bytes.toString('utf8').split(/\r?\n/).filter((line) => line.trim()).length;
    const key = entry.path.includes('/') ? entry.path.split('/')[0] : '.';
    groups[key].jsonl_rows += rows;
  }
  const total = {
    bytes: files.reduce((sum, entry) => sum + (entry.size || 0), 0),
    files: files.length,
    jsonl_rows: Object.values(groups).reduce((sum, group) => sum + group.jsonl_rows, 0),
  };
  if (manifest.listing_sha256 !== listingHash) {
    fail(`Aether-data/MANIFEST.json: listing SHA-256 mismatch; actual ${listingHash}, recorded ${manifest.listing_sha256}`);
  }
  if (manifest.total?.bytes !== total.bytes || manifest.total?.files !== total.files || manifest.total?.jsonl_rows !== total.jsonl_rows) {
    fail(`Aether-data/MANIFEST.json: total mismatch; actual ${JSON.stringify(total)}, recorded ${JSON.stringify(manifest.total)}`);
  }
  checkManifestGroups(groups, manifest.groups, repo);
  console.log(`Verified all ${archiveEntries.length} archive provenance entries and the branches/ non-authoritative boundary.`);
  console.log(`Verified Aether-data: ${total.files} files, ${total.bytes} bytes, ${total.jsonl_rows} JSONL rows, archive manifest ${archiveManifest.entries.length} entries.`);
}

async function main() {
  const publicOnly = process.argv.includes('--public-only');
  const mirrorsToVerify = publicOnly ? PUBLIC_MIRRORS : MIRRORS;
  if (!GITHUB_TOKEN) fail('GITHUB_TOKEN is missing from the workflow environment.');
  if (!DATA_TOKEN && !publicOnly) fail('ECOOORG_DATA_TOKEN secret is required to verify the private Aether-data mirror. Configure a read-only Contents token for this repository.');

  const manifestBytes = canonicalFile('docs/SELF_IMPROVEMENT_SYNC.json');
  const manifest = JSON.parse(manifestBytes.toString('utf8'));
  const evidence = JSON.parse(canonicalFile('docs/SYNC_EVIDENCE.json').toString('utf8'));

  if (manifest.schema_version !== '1.1.0') fail(`Unexpected sync manifest schema ${manifest.schema_version}`);
  if (manifest.status !== 'synchronized') fail(`Sync manifest status is ${manifest.status}, expected synchronized`);
  if (manifest.canonical_source?.repository !== CANONICAL_REPO || manifest.canonical_source?.branch !== 'main') {
    fail('Sync manifest does not identify ecooorg/Aether main as the canonical source');
  }
  if (JSON.stringify(manifest.repositories) !== JSON.stringify(MIRRORS)) fail('Sync manifest mirror repository list differs from the required four mirrors');
  if (JSON.stringify(manifest.canonical_source.mirror_repositories) !== JSON.stringify(MIRRORS)) {
    fail('Canonical source mirror list differs from the required four mirrors');
  }
  if (JSON.stringify(manifest.shared_files) !== JSON.stringify(SHARED_FILES)) fail('Sync manifest shared_files differs from the required canonical set');
  if (manifest.shared_core?.version !== CORE_VERSION || manifest.shared_core?.sha256 !== CORE_SHA256) {
    fail('Sync manifest Shared Core version/hash does not match the verifier');
  }
  if (evidence.status !== 'verified') fail('SYNC_EVIDENCE.json is not marked verified');
  if (evidence.shared_core?.version !== CORE_VERSION || evidence.shared_core?.sha256 !== CORE_SHA256) fail('SYNC_EVIDENCE.json Shared Core version/hash mismatch');
  if (evidence.ai_only_contract?.sha256 !== AI_ONLY_SHA256) fail('SYNC_EVIDENCE.json AI-only contract hash mismatch');
  if (evidence.shared_core?.checker_blob_sha !== evidence.automation?.mirror_checker_blob_sha) fail('SYNC_EVIDENCE.json checker blob references disagree');
  if (evidence.shared_files?.length !== SHARED_FILES.length) fail('SYNC_EVIDENCE.json does not contain all 11 shared file digests');

  const evidenceByPath = new Map(evidence.shared_files.map((entry) => [entry.path, entry]));
  for (const path of SHARED_FILES) {
    const canonical = canonicalFile(path);
    const expectedHash = sha256(canonical);
    const evidenceEntry = evidenceByPath.get(path);
    if (!evidenceEntry) fail(`Aether/${path}: missing SHA-256 evidence entry`);
    if (evidenceEntry.sha256 !== expectedHash) fail(`Aether/${path}: evidence SHA-256 mismatch; expected ${expectedHash}, recorded ${evidenceEntry.sha256}`);
    if (evidenceEntry.bytes !== canonical.length) fail(`Aether/${path}: evidence byte length mismatch; expected ${canonical.length}, recorded ${evidenceEntry.bytes}`);
    for (const repo of mirrorsToVerify) {
      const mirror = await remoteFile(repo, path);
      const mirrorHash = sha256(mirror);
      if (mirrorHash !== expectedHash || mirror.length !== canonical.length) {
        fail(`${repo}/${path}: SHA-256/size mismatch; expected ${expectedHash}, received ${mirrorHash}`);
      }
    }
  }

  let checkerHash = null;
  let checkerGitBlobHash = null;
  let coreHash = null;
  let aiOnlyHash = null;
  for (const repo of mirrorsToVerify) {
    const [agentBytes, checkerBytes] = await Promise.all([
      remoteFile(repo, 'AGENTS.md'),
      remoteFile(repo, '.github/scripts/agents-core-check.mjs'),
    ]);
    const agentText = agentBytes.toString('utf8').replace(/\r\n/g, '\n');
    const thisCoreHash = sha256(extractCore(agentText));
    const thisAiHash = sha256(extractAiOnly(agentText));
    const thisCheckerHash = sha256(checkerBytes);
    const thisCheckerGitBlobHash = gitBlobSha(checkerBytes);
    if (thisCoreHash !== CORE_SHA256) fail(`${repo}/AGENTS.md: Shared Core ${CORE_VERSION} SHA-256 mismatch`);
    if (thisAiHash !== AI_ONLY_SHA256) fail(`${repo}/AGENTS.md: AI-only contract SHA-256 mismatch`);
    const checkerText = checkerBytes.toString('utf8');
    if (!checkerText.includes(`const CORE_VERSION = '${CORE_VERSION}'`) ||
        !checkerText.includes(`const CORE_SHA256 = '${CORE_SHA256}'`) ||
        !checkerText.includes(`const AI_ONLY_SHA256 = '${AI_ONLY_SHA256}'`)) {
      fail(`${repo}/.github/scripts/agents-core-check.mjs: checker constants do not match canonical hashes`);
    }
    if (coreHash !== null && coreHash !== thisCoreHash) fail('Shared Core block differs between mirror repositories');
    if (aiOnlyHash !== null && aiOnlyHash !== thisAiHash) fail('AI-only contract differs between mirror repositories');
    if (checkerHash !== null && checkerHash !== thisCheckerHash) fail('agents-core-check.mjs differs between mirror repositories');
    if (checkerGitBlobHash !== null && checkerGitBlobHash !== thisCheckerGitBlobHash) fail('agents-core-check.mjs Git blob differs between mirror repositories');
    coreHash = thisCoreHash;
    aiOnlyHash = thisAiHash;
    checkerHash = thisCheckerHash;
    checkerGitBlobHash = thisCheckerGitBlobHash;
  }
  if (checkerGitBlobHash !== evidence.shared_core.checker_blob_sha) fail('agents-core-check.mjs Git blob SHA differs from SYNC_EVIDENCE.json');

  const canonicalSnapshot = await remoteTree(CANONICAL_REPO);
  const canonicalIndex = (await remoteFile(CANONICAL_REPO, 'docs/INDEX.md', canonicalSnapshot.sha)).toString('utf8');
  checkMarkdownLinks(CANONICAL_REPO, 'docs/INDEX.md', canonicalIndex, canonicalSnapshot.entries);
  const projectSnapshots = await verifyProjectHierarchy();
  if (!publicOnly) await verifyPrivateArchive(projectSnapshots);

  const roadmap = canonicalFile('AETHER_DEVELOPMENT_ROADMAP.md').toString('utf8');
  if (!roadmap.startsWith('# Aether Development Roadmap')) fail('Canonical Aether Development Roadmap is missing or malformed');
  if (/^- \[[ x]\]/m.test(roadmap)) fail('AETHER_DEVELOPMENT_ROADMAP.md must not contain local execution checkboxes');

  if (publicOnly) {
    console.warn('PUBLIC-ONLY verification: private Aether-data was not checked. This is not a complete synchronization pass.');
  } else {
    console.log(`Verified ${SHARED_FILES.length} shared files across Aether and all four mirrors.`);
  }
  console.log(`Shared Core ${CORE_VERSION}, AI-only contract, checker copies and documentation hierarchy are consistent for the mirrors included in this run.`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
