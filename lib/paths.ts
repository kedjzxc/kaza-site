export const basePath = process.env.NEXT_PUBLIC_BASE_PATH?.replace(/\/+$/, '') ?? '';

export function assetPath(path: string): string {
  if (/^(?:https?:)?\/\//.test(path) || path.startsWith('#') || path.startsWith(basePath + '/')) return path;
  return basePath + (path.startsWith('/') ? path : '/' + path);
}
