export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin');
    let callback;
    try {
      callback = new URL(env.CALLBACK_URL);
      if (callback.search || callback.hash || (callback.protocol !== 'https:' && callback.hostname !== 'localhost')) throw new Error();
    } catch {
      return new Response('OAuth configuration error', { status: 500 });
    }
    if (origin !== callback.origin) return new Response('Forbidden', { status: 403 });
    const headers = {
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Cache-Control': 'no-store',
      'Vary': 'Origin',
    };
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers });
    if (request.method !== 'POST') return new Response('Method not allowed', { status: 405, headers });
    if (!env.GITHUB_CLIENT_ID || !env.GITHUB_CLIENT_SECRET) return new Response('OAuth configuration error', { status: 500, headers });
    if (!request.headers.get('Content-Type')?.toLowerCase().startsWith('application/json')) {
      return new Response('Expected JSON', { status: 415, headers });
    }
    const text = await request.text();
    if (text.length > 4096) return new Response('Request too large', { status: 413, headers });
    let body;
    try {
      body = JSON.parse(text);
    } catch {
      return new Response('Invalid JSON', { status: 400, headers });
    }
    if (!body || typeof body.code !== 'string' || !/^[a-zA-Z0-9_-]{1,256}$/.test(body.code) ||
        typeof body.verifier !== 'string' || !/^[a-zA-Z0-9_-]{43,128}$/.test(body.verifier)) {
      return new Response('Invalid authorization request', { status: 400, headers });
    }
    let github;
    try {
      github = await fetch('https://github.com/login/oauth/access_token', {
        method: 'POST',
        headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(30_000),
        body: JSON.stringify({
          client_id: env.GITHUB_CLIENT_ID,
          client_secret: env.GITHUB_CLIENT_SECRET,
          code: body.code,
          code_verifier: body.verifier,
          redirect_uri: callback.href,
        }),
      });
      const data = await github.json();
      if (!github.ok || typeof data.access_token !== 'string') {
        return new Response('GitHub authorization failed', { status: 401, headers });
      }
      headers['Content-Type'] = 'application/json';
      return new Response(JSON.stringify({ access_token: data.access_token }), { headers });
    } catch {
      return new Response('GitHub unavailable', { status: 502, headers });
    }
  },
};
