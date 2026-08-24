/**
 * Resolves assets from `public/` when the site is hosted beneath a repository
 * path, such as GitHub Pages' `/motion-simulation` URL.
 */
export function staticAssetPath(
  path: string,
  basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "",
) {
  const normalizedBasePath = basePath.replace(/\/+$/, "");
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  return `${normalizedBasePath}${normalizedPath}`;
}
