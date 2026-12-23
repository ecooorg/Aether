#!/usr/bin/env node
/**
 * Read-only verifier for the canonical Aether documentation publication.
 * Verifies all shared files against the four mirrors, Shared Core v8, the AI-only
 * contract hash, the common NEXT structure and the publication evidence.
 */
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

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

function fail(message) {
  throw new Error(message);
}

function sha256(bytes) {
  return createHash('sha256').update(bytes).digest('hex');
}

function gitBlobSha(bytes) {
  const header = Buffer.from(`blob ${bytes.length}\\0`, 'utf8');
  return createHash('sha1').update(Buffer.concat([header, bytes])).digest('hex');
}

function apiHeaders(token) {
  return {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

async function remoteFile(repo, path) {
  const token = repo === 'ecooorg/Aether-data' ? DATA_TOKEN : GITHUB_TOKEN;
  if (repo === 'ecooorg/Aether-data' && !token) {
    fail('ECOOORG_DATA_TOKEN secret is required to verify the private Aether-data mirror. Configure a read-only Contents token for this repository.');
  }
  const encodedPath = path.split('/').map(encodeURIComponent).join('/');
  const url = `https://api.github.com/repos/${repo}/contents/${encodedPath}?ref=main`;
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

  for (const repo of ['ecooorg/Aether_Genesis', 'ecooorg/Aether_Reverse', 'ecooorg/Aether_Lab']) {
    const next = (await remoteFile(repo, 'NEXT.md')).toString('utf8');
    checkNext(repo, next);
  }

  const roadmap = canonicalFile('AETHER_DEVELOPMENT_ROADMAP.md').toString('utf8');
  if (!roadmap.startsWith('# Aether Development Roadmap')) fail('Canonical Aether Development Roadmap is missing or malformed');
  if (/^- \[[ x]\]/m.test(roadmap)) fail('AETHER_DEVELOPMENT_ROADMAP.md must not contain local execution checkboxes');

  if (publicOnly) {
    console.warn('PUBLIC-ONLY verification: private Aether-data was not checked. This is not a complete synchronization pass.');
  } else {
    console.log(`Verified ${SHARED_FILES.length} shared files across Aether and all four mirrors.`);
  }
  console.log(`Shared Core ${CORE_VERSION}, AI-only contract, checker copies and three NEXT structures are consistent for the mirrors included in this run.`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
