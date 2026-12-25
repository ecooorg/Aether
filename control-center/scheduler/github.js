// Minimal GitHub client for the loop: REST calls and reading the JSON files of one run artifact.
async function inflate(bytes) {
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

// Reads the .json members of a zip (stored or deflated), keyed by base name.
export async function unzipJson(buffer) {
  const data = new Uint8Array(buffer);
  const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
  let end = data.length - 22;
  while (end >= 0 && view.getUint32(end, true) !== 0x06054b50) end -= 1;
  if (end < 0) throw new Error('not a zip file');
  let at = view.getUint32(end + 16, true);
  const files = {};
  for (let n = view.getUint16(end + 10, true); n > 0; n -= 1) {
    const method = view.getUint16(at + 10, true);
    const size = view.getUint32(at + 20, true);
    const nameLength = view.getUint16(at + 28, true);
    const local = view.getUint32(at + 42, true);
    const name = new TextDecoder().decode(data.subarray(at + 46, at + 46 + nameLength));
    at += 46 + nameLength + view.getUint16(at + 30, true) + view.getUint16(at + 32, true);
    if (!name.endsWith('.json') || size > 500_000) continue;
    const start = local + 30 + view.getUint16(local + 26, true) + view.getUint16(local + 28, true);
    const body = data.subarray(start, start + size);
    files[name.split('/').pop()] = JSON.parse(new TextDecoder().decode(method === 8 ? await inflate(body) : body));
  }
  return files;
}

export function github(token, fetcher = fetch) {
  const headers = {
    Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json',
    'User-Agent': 'ecooorg-scheduler', 'X-GitHub-Api-Version': '2022-11-28',
  };
  const api = async (method, path, body) => {
    const r = await fetcher(`https://api.github.com/${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined });
    const text = r.status === 204 ? '' : await r.text();
    let json = null;
    try { json = text ? JSON.parse(text) : null; } catch { json = null; }
    return { status: r.status, json };
  };
  const artifact = async (repo, run, name) => {
    const list = await api('GET', `repos/ecooorg/${repo}/actions/runs/${run}/artifacts?per_page=50`);
    const found = list.json?.artifacts?.find((a) => a.name === name);
    if (!found) return null;
    // the download answers with a redirect to storage that must not get our token
    const first = await fetcher(`https://api.github.com/repos/ecooorg/${repo}/actions/artifacts/${found.id}/zip`, { headers, redirect: 'manual' });
    const location = first.headers.get('location');
    const file = location ? await fetcher(location) : first;
    if (!file.ok) throw new Error(`artifact ${name}: ${file.status}`);
    return unzipJson(await file.arrayBuffer());
  };
  return { api, artifact };
}
