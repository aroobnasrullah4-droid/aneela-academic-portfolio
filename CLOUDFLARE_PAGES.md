# Cloudflare Pages deployment

This repository is a self-contained export of the academic portfolio. All portfolio images and the downloadable CV are included in `client/public/manus-storage/`, so no managed platform asset URLs are required after deployment.

In Cloudflare Pages, connect this repository and use the following build settings:

| Setting | Value |
|---|---|
| Framework preset | Vite |
| Production branch | `main` |
| Build command | `pnpm build` |
| Build output directory | `dist/public` |
| Node.js version | `22` |

Cloudflare Pages will provide a `pages.dev` URL when the first deployment completes. For future updates, push commits to `main` and Cloudflare Pages will rebuild the site automatically.
