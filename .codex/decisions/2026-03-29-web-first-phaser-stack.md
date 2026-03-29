# 2026-03-29 Web-First Phaser Stack

## Context
`PROJECT.md` defines Wild Escape as a browser-first 2D platformer that later ships to Android and iOS from the same codebase. The repo currently contains design and asset material, but no gameplay scaffold.

## Decision
Standardize future implementation around Phaser 3, TypeScript, Vite, Tiled JSON maps, Phaser Arcade Physics, and Capacitor packaging. Keep the runtime architecture web-first and modular, with raw art isolated from runtime assets.

## Consequences
- Future Codex tasks should not introduce Unity, React gameplay rendering, or a second engine.
- Runtime asset prep must copy from `assets/` into `public/assets/`.
- Native packaging belongs at the edge of the app, not inside gameplay systems.
