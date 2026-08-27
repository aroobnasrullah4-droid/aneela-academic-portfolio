/**
 * The Worker export bundles portfolio assets locally. Newly generated visual artwork
 * remains on the managed asset origin until its production asset bundle is refreshed.
 */
const MANAGED_ART_ORIGIN = "https://acadfolio-jabzhy2n.manus.space";
const externallyHostedArtwork = new Set([
  "/manus-storage/abstract-research-mural-hero_62fe70fc.png",
  "/manus-storage/abstract-research-threads_f7cef748.png",
  "/manus-storage/abstract-collaboration-study_f5f34582.png",
]);

export function managedAsset(path: string) {
  return externallyHostedArtwork.has(path) ? `${MANAGED_ART_ORIGIN}${path}` : path;
}
