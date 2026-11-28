# ZEXO — Minecraft Bedrock Hub

A mobile-first Minecraft Bedrock community platform.

## Current interface
- Home dashboard with Shop, My Skin, Play with Friends and Mods shortcuts
- Featured server cards, community spotlight and recommended content
- Catalog tabs for Mods, Modpacks, Resource Packs and Worlds
- Search, source, game-version, category and sort filters
- Skin studio preview and local image preview
- Shop, multiplayer directory and More/dashboard sections
- Responsive desktop layout and fixed mobile bottom navigation

## Cloudflare deployment
- Live Worker: https://zexo.zentroofficer.workers.dev
- Worker name: `zexo`
- Main source: `src/worker.js`
- The Worker serves the current `index.html` interface and exposes `/api/health` and `/api/mods`.
- D1 binding: `DB` → `zexo-db`
- R2 binding: `FILES` → `zexo-files`
- Current deployed version was uploaded to the existing Worker from the GitHub `main` branch source.

## Development and feature status
- The current UI is a front-end experience; sample catalog cards and server entries are examples.
- The health route checks the API and D1 connection.
- The mods route reads published catalog records from D1.
- Sign-in, creator uploads, moderation, verified downloads, live server data, checkout, user coin balances and 3D skin rendering are not implemented yet.
- Do not store secrets in this repository. Add authentication and server-side authorization before enabling creator/admin actions.
