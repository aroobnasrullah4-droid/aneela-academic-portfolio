# Cloudflare Worker static-site deployment

This repository is a self-contained export of the academic portfolio. All portfolio images and the downloadable CV are included in `client/public/manus-storage/`, so no managed platform asset URLs are required after deployment. It is configured for the Cloudflare Worker build screen currently connected to this repository.

In Cloudflare Workers Builds, use the following settings:

| Setting | Value |
|---|---|
| Worker entry point | `wrangler.jsonc` |
| Production branch | `main` |
| Build command | `pnpm build` |
| Deploy command | `pnpm deploy` or `npx wrangler deploy` |
| Node.js version | `22` |

The Worker will provide a `workers.dev` URL when the first deployment completes. The `wrangler.jsonc` file uses `dist/public` as the static-assets directory and enables a single-page-application fallback, so all portfolio project-detail URLs work directly.
