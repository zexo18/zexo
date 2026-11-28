# ZEXO — Minecraft Bedrock Hub

A mobile-first Minecraft Bedrock community platform inspired by the supplied app reference video.

## Current interface
- Home dashboard with Shop, My Skin, Play with Friends and Mods shortcuts
- Featured server cards, community spotlight and recommended content
- Catalog tabs for Mods, Modpacks, Resource Packs and Worlds
- Search, source, game-version, category and sort filters
- Skin studio preview and local image preview
- Shop, multiplayer directory and More/dashboard sections
- Responsive desktop layout and fixed mobile bottom navigation

## Development
This is currently a front-end preview. Sample catalog cards and server entries are clearly marked as examples; verified downloads, sign-in, creator uploads, live server data, checkout and 3D skin rendering still need backend implementation.

## Hosting
## Cloudflare Worker
- Worker name: `zexo`
- Public endpoint: `https://zexo.zentroofficer.workers.dev`
- `wrangler.toml` configures the existing D1 database (`DB`) and R2 bucket (`FILES`).
- `src/worker.js` serves `/api/health` and `/api/mods`, then falls back to static assets.
- The build copies `index.html` into `public/`; Cloudflare Workers Builds should use `npm run build` as the build command and `npm run deploy` as the deploy command.
- Connect the existing Worker to this repository in Cloudflare: Worker → Settings → Builds → Connect. Select `zexo18/zexo` and the `main` branch. Confirm the build/deploy settings before saving.
