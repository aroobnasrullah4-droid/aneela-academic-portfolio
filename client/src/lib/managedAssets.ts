/**
 * The managed portfolio loads its visual assets from same-origin storage paths.
 * The separate Cloudflare Pages export packages copies of these assets alongside its build.
 */
export function managedAsset(path: string) {
  return path;
}
