const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** Prefix public asset paths with basePath when deployed under a subpath (e.g. GitHub Pages). */
export function assetPath(src: string): string {
  if (!src.startsWith('/') || (basePath && src.startsWith(`${basePath}/`))) {
    return src;
  }
  return `${basePath}${src}`;
}
