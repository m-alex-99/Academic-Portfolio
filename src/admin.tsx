import { createContext, useCallback, useContext, useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { beginGitHubOAuth, getGitHubOAuthCallback, oauthConfigured } from './githubOAuth';

// Only this GitHub account unlocks the admin tools (edit mode and AI assistant).
export const OWNER_LOGIN = import.meta.env.VITE_OWNER_LOGIN?.trim() || (import.meta.env.VITE_DATASET === 'sample' ? 'usuario-ejemplo' : 'm-alex-99');
const TOKEN_KEY = import.meta.env.VITE_DATASET === 'sample' ? 'portfolio.sample.admin.token.v1' : 'portfolio.admin.token.v1';

interface AdminCtx {
  isAdmin: boolean;
  token: string | null;
  checking: boolean;
  oauthError: string;
  login: (token: string) => Promise<boolean>;
  logout: () => void;
}

const Ctx = createContext<AdminCtx | null>(null);

async function isOwner(token: string): Promise<boolean> {
  const signal = AbortSignal.timeout(30_000);
  let r: Response;
  let u: unknown;
  try {
    r = await fetch('https://api.github.com/user', {
      headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json' },
      signal,
    });
    if (r.ok) u = await r.json();
  } catch {
    if (signal.aborted) throw new Error('GitHub no respondió en 30 segundos. Vuelve a intentarlo.');
    throw new Error('No se pudo conectar con GitHub. Comprueba la conexión y vuelve a intentarlo.');
  }
  if (r.status === 401) return false;
  if (!r.ok) throw new Error(`GitHub no pudo verificar la cuenta (HTTP ${r.status}). Vuelve a intentarlo más tarde.`);
  if (!u || typeof u !== 'object' || !('login' in u) || typeof u.login !== 'string' || !u.login.trim()) {
    throw new Error('GitHub devolvió una respuesta de cuenta no válida.');
  }
  return u.login.toLowerCase() === OWNER_LOGIN.toLowerCase();
}

const readToken = () => {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
};

export function AdminProvider({ children }: { children: ReactNode }) {
  const [isAdmin, setIsAdmin] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [checking, setChecking] = useState(() =>
    readToken() !== null || new URLSearchParams(window.location.search).has('code') ||
    new URLSearchParams(window.location.search).has('error'),
  );
  const [oauthError, setOAuthError] = useState('');

  const login = useCallback(async (token: string) => {
    const t = token.trim();
    const ok = t !== '' && (await isOwner(t));
    try {
      if (ok) {
        localStorage.setItem(TOKEN_KEY, t);
      } else {
        localStorage.removeItem(TOKEN_KEY);
      }
    } catch {
      /* session-only access if storage is blocked */
    }
    setIsAdmin(ok);
    setToken(ok ? t : null);
    return ok;
  }, []);

  const logout = useCallback(() => {
    try {
      localStorage.removeItem(TOKEN_KEY);
    } catch {
      /* ignore */
    }
    setIsAdmin(false);
    setToken(null);
  }, []);

  useEffect(() => {
    let active = true;
    getGitHubOAuthCallback().then(async (accessToken) => {
      if (!active) return;
      if (accessToken) {
        const ok = await login(accessToken);
        if (active && !ok) setOAuthError(`La cuenta autorizada no es @${OWNER_LOGIN}.`);
        return;
      }
      const token = readToken();
      if (!token) return;
      const ok = await isOwner(token);
      if (!active) return;
      if (!ok) {
        logout();
        setOAuthError('La sesión guardada ya no es válida. Inicia sesión de nuevo.');
        return;
      }
      setIsAdmin(ok);
      setToken(ok ? token : null);
    }).catch((err: unknown) => {
      if (active) setOAuthError(err instanceof Error ? err.message : 'Error de autorización.');
    }).finally(() => {
      if (active) setChecking(false);
    });
    return () => { active = false; };
  }, [login, logout]);

  const value = useMemo(() => ({ isAdmin, token, checking, oauthError, login, logout }), [isAdmin, token, checking, oauthError, login, logout]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAdmin(): AdminCtx {
  const c = useContext(Ctx);
  if (!c) throw new Error('useAdmin must be used inside AdminProvider');
  return c;
}

export function AdminLogin() {
  const { isAdmin, checking, oauthError, login, logout } = useAdmin();
  const [token, setToken] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [oauthBusy, setOauthBusy] = useState(false);

  const startOAuth = async () => {
    setOauthBusy(true);
    setError('');
    try {
      await beginGitHubOAuth();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo iniciar GitHub.');
      setOauthBusy(false);
    }
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const ok = await login(token);
      if (!ok) setError(`Token no válido o la cuenta no es @${OWNER_LOGIN}.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo verificar la cuenta de GitHub.');
    } finally {
      setBusy(false);
      setToken('');
    }
  };

  return (
    <main className="mx-auto max-w-xl space-y-5 px-6 py-16">
      <h1 className="font-mono text-xl text-white">
        <span className="text-signal">$</span> admin
      </h1>
      {checking ? (
        <p className="text-slate-400">Comprobando…</p>
      ) : isAdmin ? (
        <div className="space-y-4">
          <p className="text-slate-300">
            Sesión iniciada como <span className="text-signal">@{OWNER_LOGIN}</span>. Ya ves ✎ (edición) y ✦ (IA) en la cabecera.
          </p>
          <div className="flex gap-3">
            <Link to="/" className="rounded border border-signal px-3 py-1 font-mono text-sm text-signal">
              Ir al portfolio
            </Link>
            <button type="button" onClick={logout} className="rounded border border-ink-700 px-3 py-1 font-mono text-sm text-slate-300">
              Cerrar sesión
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <p className="text-sm text-slate-400">
            Solo la cuenta <span className="text-slate-200">@{OWNER_LOGIN}</span> puede usar el modo edición y el asistente de IA.
            {' '}La sesión de github.com no inicia sesión automáticamente en este portfolio.
          </p>
          {oauthConfigured ? (
            <button type="button" onClick={startOAuth} disabled={oauthBusy} className="rounded border border-signal px-3 py-1 font-mono text-sm text-signal disabled:opacity-40">
              {oauthBusy ? 'Conectando…' : 'Continuar con GitHub'}
            </button>
          ) : (
            <p className="text-sm text-amber-400">
              El acceso con OAuth no está configurado en este despliegue. Puedes entrar con un token de GitHub.
            </p>
          )}
          <p className="text-sm text-slate-400">
            Un token sin permisos adicionales permite editar localmente. Para publicar, usa un token limitado a este repositorio con Contents y Pull requests en lectura y escritura. Se guarda en este navegador.
          </p>
          <input
            type="password"
            autoComplete="off"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            placeholder="github_pat_…"
            aria-label="Token de GitHub"
            className="w-full rounded border border-ink-700 bg-ink-900 px-3 py-2 font-mono text-sm text-slate-200"
          />
          {error || oauthError ? <p className="text-sm text-amber-400">{error || oauthError}</p> : null}
          <button
            type="submit"
            disabled={busy || !token.trim()}
            className="rounded border border-signal px-3 py-1 font-mono text-sm text-signal disabled:opacity-40"
          >
            {busy ? 'Verificando…' : 'Entrar'}
          </button>
        </form>
      )}
    </main>
  );
}
