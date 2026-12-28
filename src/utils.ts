/** Resolves a path under public/ respecting Vite's (relative) base. */
export const assetUrl = (path: string): string =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const isPlaceholder = (value: string): boolean => value.includes('[TODO');
