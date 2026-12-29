import type { Content } from './store';

const api = 'https://api.github.com';

async function request(path: string, token: string, method = 'GET', body?: unknown): Promise<unknown> {
  const response = await fetch(`${api}${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      ...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
    signal: AbortSignal.timeout(30000),
  });
  if (!response.ok) {
    if (response.status === 401 || response.status === 403) {
      throw new Error('GitHub rechazó la operación. Inicia sesión con un token del repositorio con Contents y Pull requests en lectura y escritura.');
    }
    throw new Error(`GitHub no pudo completar la operación (HTTP ${response.status}).`);
  }
  return response.json();
}

function object(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Respuesta de GitHub no válida.');
  return value as Record<string, unknown>;
}

function text(value: unknown): string {
  if (typeof value !== 'string' || !value) throw new Error('Respuesta de GitHub no válida.');
  return value;
}

export async function publishContent(content: Content, token: string, repository: string): Promise<string> {
  if (!/^[a-zA-Z0-9_.-]+\/[a-zA-Z0-9_.-]+$/.test(repository)) {
    throw new Error('Configura VITE_GITHUB_REPOSITORY con propietario/repositorio para publicar.');
  }
  if (!token.trim()) throw new Error('Inicia sesión en administración antes de publicar.');
  const root = `/repos/${repository}`;
  const repo = object(await request(root, token));
  const base = text(repo.default_branch);
  const ref = object(await request(`${root}/git/ref/heads/${encodeURIComponent(base)}`, token));
  const sha = text(object(ref.object).sha);
  const file = object(await request(`${root}/contents/public/content.json?ref=${encodeURIComponent(sha)}`, token));
  const json = `${JSON.stringify(content, null, 2)}\n`;
  const encoded = btoa(Array.from(new TextEncoder().encode(json), (byte) => String.fromCharCode(byte)).join(''));
  const existing = text(file.content).replace(/\s/g, '');
  const decoded = new TextDecoder().decode(Uint8Array.from(atob(existing), (character) => character.charCodeAt(0)));
  if (JSON.stringify(JSON.parse(decoded)) === JSON.stringify(content)) {
    throw new Error('No hay cambios que publicar respecto al contenido del repositorio.');
  }
  const branch = `portfolio-content-${crypto.randomUUID()}`;
  try {
    await request(`${root}/git/refs`, token, 'POST', { ref: `refs/heads/${branch}`, sha });
    await request(`${root}/contents/public/content.json`, token, 'PUT', {
      message: 'Update portfolio content from the editor',
      content: encoded,
      sha: text(file.sha),
      branch,
    });
    const pr = object(await request(`${root}/pulls`, token, 'POST', {
      title: 'Actualizar contenido del portfolio',
      head: branch,
      base,
      body: 'Contenido enviado desde el editor del portfolio. Revisar los cambios de `public/content.json` antes de fusionar. La web pública se actualizará cuando termine el despliegue tras la fusión.',
    }));
    const url = text(pr.html_url);
    if (!new RegExp(`^https://github\\.com/${repository.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}/pull/\\d+$`, 'i').test(url)) {
      throw new Error('GitHub devolvió un enlace de PR inesperado.');
    }
    return url;
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    throw new Error(`${reason} Comprueba la rama ${branch} y las PR del repositorio antes de reintentar; la operación podría haberse completado parcialmente. Tu borrador local se conserva.`);
  }
}
