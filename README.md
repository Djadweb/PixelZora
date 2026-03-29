# Wild Escape

<img width="522" height="867" alt="Screenshot 2026-03-29 at 11 40 08 pm" src="https://github.com/user-attachments/assets/f27c4b55-263a-4666-b1b6-911b090f3c26" />


Wild Escape is a browser-first 2D side-scrolling platformer built in Phaser 3. The game is designed around five playable forest animals, Mario-like jump-and-run readability, fair hazard telegraphing, responsive controls, and a web-first runtime that can later be packaged for Android and iOS.

## Current Status

This repository currently contains:
- a Phaser 3 + TypeScript + Vite prototype
- one playable Fox test scene
- responsive left/right movement
- jump with coyote time, jump buffering, variable jump height, and tuned gravity
- ground, platform, obstacle, and landing-pad collisions
- spike hazards and moving hazards
- checkpoint respawn
- collectible pickups
- finish gate completion
- a portrait `9:16` prototype viewport used for current gameplay testing

This is not a full game build yet. It is the first playable movement slice for the larger Wild Escape roadmap in [.codex/tasks/roadmap.md](.codex/tasks/roadmap.md).

## Stack

- Phaser 3
- TypeScript
- Vite
- Vitest
- ESLint
- Tiled JSON maps planned for level authoring
- Capacitor planned for mobile packaging

## Controls

- Move left: `A` or `Left Arrow`
- Move right: `D` or `Right Arrow`
- Jump: `W`, `Up Arrow`, or `Space`

## Getting Started

### Prerequisites

- Node.js 20+
- npm 10+

### Install

```bash
npm install
```

### Run The Prototype

```bash
npm run dev
```

Then open:

```text
http://localhost:5173
```

## Available Scripts

- `npm run dev` starts the Vite dev server
- `npm run build` creates a production build
- `npm run preview` serves the production build locally
- `npm run typecheck` runs TypeScript without emitting files
- `npm run lint` runs ESLint
- `npm run test` runs Vitest
- `npm run validate:content` checks expected content files and asset assumptions
- `npm run validate:gameplay` checks protected gameplay tuning tokens

## Recommended Validation Pass

Run these before pushing a gameplay change:

```bash
npm run validate:content
npm run validate:gameplay
npm run typecheck
npm run lint
npm run test
npm run build
```

## Repo Layout

- [PROJECT.md](PROJECT.md): primary design and product brief
- [AGENTS.md](AGENTS.md): repo operating rules for Codex work
- [.codex/context](.codex/context): gameplay, architecture, content, and mobile constraints
- [assets](assets): provided source art, sprite exports, and Tiled source files
- [public/assets/sprites/animals/fox](public/assets/sprites/animals/fox): current runtime Fox sheets
- [src](src): gameplay code
- [scripts](scripts): content and gameplay validation scripts
- [tests](tests): deterministic gameplay tests

## Working With Codex

Future Codex tasks in this repo should:
1. Read [PROJECT.md](PROJECT.md) first.
2. Read [AGENTS.md](AGENTS.md).
3. Read the relevant files in [.codex/context](.codex/context).
4. Preserve the documented gameplay feel and architecture boundaries.
5. Keep changes small, reviewable, and playable when possible.
6. Update docs when behavior changes.

Source-of-truth order:
1. [PROJECT.md](PROJECT.md)
2. [AGENTS.md](AGENTS.md)
3. [.codex/context](.codex/context)
4. existing implementation and code comments

## Current Prototype Notes

- The current scene auto-loads a Fox-only test course.
- The viewport is temporarily portrait for prototype playtesting, even though the long-term design target in [PROJECT.md](PROJECT.md) is broader and more level-driven.
- The prototype currently favors debug visibility and movement validation over final presentation.
- Runtime Fox assets are loaded from `public/assets/sprites/animals/fox/`.

## Planned Next Steps

- replace the hardcoded prototype course with a Tiled-driven level
- add cleaner jump, fall, hurt, and death animation handling
- move from prototype debug blocks to production-ready environment art
- expand hazards, checkpoints, and collectibles into data-driven content
- begin Phase 2 camera, collision, and checkpoint refinement

## Assets

- Provided art and source files live under [assets](assets).
- Runtime-ready files should be promoted into `public/assets/` only after they match the documented content pipeline in [.codex/context/content-pipeline.md](.codex/context/content-pipeline.md).
- Do not treat Aseprite or PSD source files as runtime assets.

## Screenshot

I updated this README for GitHub, but I could not embed the chat-attached screenshot directly because it is not exposed as a local file inside the workspace. Once that image exists in the repo as a normal file, it can be linked here with standard Markdown.
