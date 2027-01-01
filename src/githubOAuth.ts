const CLIENT_ID = import.meta.env.VITE_GITHUB_CLIENT_ID?.trim();
const EXCHANGE_URL = import.meta.env.VITE_OAUTH_EXCHANGE_URL?.trim();
const CONFIGURED_CALLBACK_URL = import.meta.env.VITE_OAUTH_CALLBACK_URL?.trim();
const TRANSACTION_KEY = 'portfolio.github.oauth.transaction.v1';

export const oauthConfigured = Boolean(CLIENT_ID && EXCHANGE_URL);

function randomString(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function callbackUrl(): string {
  if (CONFIGURED_CALLBACK_URL) {
    const configured = new URL(CONFIGURED_CALLBACK_URL);
    if (configured.search || configured.hash ||
        (configured.protocol !== 'https:' && configured.hostname !== 'localhost')) {
      throw new Error('La URL de callback OAuth no es válida.');
    }
    return configured.href;
  }

  const current = new URL(window.location.href);
  if (/\/(?:index\.html)?$/.test(current.pathname) || current.pathname.endsWith('/')) {
    current.pathname = current.pathname.replace(/(?:index\.html)?$/, '');
  }
  if (!current.pathname.endsWith('/')) current.pathname += '/';
  current.search = '';
  current.hash = '';
  return current.href;
}

export async function beginGitHubOAuth(): Promise<void> {
  if (!CLIENT_ID || !EXCHANGE_URL) throw new Error('OAuth no está configurado.');
  const exchangeUrl = new URL(EXCHANGE_URL);
  if (exchangeUrl.protocol !== 'https:') throw new Error('El servicio OAuth debe utilizar HTTPS.');
  const state = randomString();
  const verifier = randomString();
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier)));
  const challenge = btoa(String.fromCharCode(...digest)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  sessionStorage.setItem(TRANSACTION_KEY, JSON.stringify({ state, verifier }));
  const url = new URL('https://github.com/login/oauth/authorize');
  url.search = new URLSearchParams({
    client_id: CLIENT_ID,
    redirect_uri: callbackUrl(),
    state,
    code_challenge: challenge,
    code_challenge_method: 'S256',
  }).toString();
  window.location.assign(url.href);
}

async function completeGitHubOAuth(): Promise<string | null> {
  const url = new URL(window.location.href);
  const code = url.searchParams.get('code');
  const error = url.searchParams.get('error');
  if (!code && !error) return null;
  const state = url.searchParams.get('state');
  url.searchParams.delete('code');
  url.searchParams.delete('state');
  url.searchParams.delete('error');
  url.searchParams.delete('error_description');
  url.searchParams.delete('error_uri');
  history.replaceState(null, '', url.href);
  window.location.hash = '#/admin';
  const saved = sessionStorage.getItem(TRANSACTION_KEY);
  sessionStorage.removeItem(TRANSACTION_KEY);
  if (!saved || !state) throw new Error('La solicitud OAuth no corresponde a esta sesión.');
  const transaction: unknown = JSON.parse(saved);
  if (!transaction || typeof transaction !== 'object' ||
      !('state' in transaction) || transaction.state !== state ||
      !('verifier' in transaction) || typeof transaction.verifier !== 'string') {
    throw new Error('La solicitud OAuth no corresponde a esta sesión.');
  }
  if (error || !code) throw new Error('GitHub no autorizó el inicio de sesión.');
  if (!EXCHANGE_URL) throw new Error('El servicio OAuth no está configurado.');
  const signal = AbortSignal.timeout(30_000);
  try {
    const response = await fetch(EXCHANGE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code, verifier: transaction.verifier }),
      signal,
    });
    if (!response.ok) throw new Error('No se pudo completar la autorización de GitHub.');
    const data: unknown = await response.json();
    if (!data || typeof data !== 'object' || !('access_token' in data) || typeof data.access_token !== 'string' || !data.access_token.trim()) {
      throw new Error('Respuesta OAuth no válida.');
    }
    return data.access_token;
  } catch (error) {
    if (signal.aborted) throw new Error('El servicio OAuth no respondió en 30 segundos. Inicia sesión de nuevo.');
    throw error;
  }
}

// React StrictMode can run effects twice; the single-use authorization code must be exchanged once.
let callback: Promise<string | null> | undefined;
export function getGitHubOAuthCallback(): Promise<string | null> {
  callback ??= completeGitHubOAuth();
  return callback;
}
