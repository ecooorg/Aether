// Minimal GitHub client for the loop.
export function github(token, fetcher = fetch) {
  const headers = {
    Authorization: `Bearer ${token}`, 'User-Agent': 'ecooorg-scheduler', 'X-GitHub-Api-Version': '2022-11-28',
  };
  const call = (method, path, accept, body) => fetcher(`https://api.github.com/repos/ecooorg/${path}`, {
    method, headers: { ...headers, Accept: accept }, body: body ? JSON.stringify(body) : undefined,
  });
  const need = async (response, path) => {
    if (!response.ok) throw new Error(`${path}: ${response.status}`);
    return response;
  };
  const get = async (path) => (await need(await call('GET', path, 'application/vnd.github+json'), path)).json();
  return {
    get,
    // the text of a file on main, or of exactly the commit `ref`, or null when it does not exist
    text: async (repo, file, ref) => {
      const path = `${repo}/contents/${file}${ref ? `?ref=${ref}` : ''}`;
      const response = await call('GET', path, 'application/vnd.github.raw+json');
      return response.status === 404 ? null : (await need(response, path)).text();
    },
    runs: async (repo, workflow, count = 5) => (
      await get(`${repo}/actions/workflows/${workflow}/runs?branch=main&per_page=${count}`)).workflow_runs,
    dispatch: async (repo, workflow, inputs) => {
      const path = `${repo}/actions/workflows/${workflow}/dispatches`;
      await need(await call('POST', path, 'application/vnd.github+json', { ref: 'main', inputs }), path);
    },
    cancel: async (repo, id) => {
      const path = `${repo}/actions/runs/${id}/cancel`;
      const response = await call('POST', path, 'application/vnd.github+json');
      if (response.status !== 409) await need(response, path); // 409: it has ended meanwhile
    },
  };
}
