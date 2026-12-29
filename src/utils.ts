/** Resolves a path under public/ respecting Vite's (relative) base. */
export const assetUrl = (path: string): string =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const isPlaceholder = (value: string): boolean => value.includes('[TODO');

/** Removes [TODO ...] markers so unfinished placeholders never reach generated files. */
export const stripTodo = (value: string): string =>
  value.replace(/\[TODO[^\]]*\]/g, '').replace(/\s{2,}/g, ' ').trim();
