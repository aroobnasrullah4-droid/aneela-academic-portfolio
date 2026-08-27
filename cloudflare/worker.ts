/**
 * Cloudflare Worker deployment: serves the built Vite application and provides
 * a single-page-application fallback for portfolio detail routes.
 */
export default {
  async fetch(request: Request, env: { ASSETS: Fetcher }) {
    return env.ASSETS.fetch(request);
  },
};
