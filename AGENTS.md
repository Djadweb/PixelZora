# AGENTS.md

## Project Summary
- Project: Wild Escape
- Genre: 2D side-scrolling pixel-art platformer
- Core feel: Mario-like jump-and-run structure with forest animals, stronger emphasis on avoidance, readable hazards, and character movement identity
- Platforms: web browser first, then Android, then iOS from the same codebase
- Current repo state: design doc plus raw/exported art assets. Gameplay code has not been scaffolded yet.

## Source Of Truth Order
1. `PROJECT.md`
2. `AGENTS.md`
3. `.codex/context/*`
4. Code comments and existing implementation

If two sources disagree, follow the higher item and document the correction.

## Stack Summary
- Engine: Phaser 3 with Arcade Physics unless a documented blocker appears
- Language: TypeScript with strict typing
- Tooling: Vite, npm, ESLint, Prettier
- Tests: Vitest for deterministic logic, Playwright for browser smoke coverage
- Level authoring: Tiled JSON maps
- Mobile packaging: Capacitor wrapping the web build
- Persistence: localStorage first, Capacitor Preferences when mobile packaging is introduced

## Required Working Order
1. Read `PROJECT.md`.
2. Read `AGENTS.md`.
3. Read the relevant files in `.codex/context/`.
4. Inspect current code or assets before changing anything.
5. Make the smallest change that keeps the project moving.

## Architecture Rules
- Preserve a hard separation between:
  - engine/bootstrap code
  - gameplay logic
  - content data
  - platform and export concerns
- Keep deterministic rules in config or data modules, not embedded in scene code.
- Build for a playable vertical slice first, then scale outward.
- Prefer data-driven levels, animal tuning, hazards, and collectibles over hardcoded per-level logic.
- Keep scene responsibilities narrow: boot/preload/menu flow stays out of level gameplay code.
- Treat `assets/` as source art and source map material. Runtime-ready assets belong in future `public/assets/`.
- Do not switch engines, rendering stacks, or physics models without a decision note in `.codex/decisions/`.

## Gameplay Consistency Rules
- Preserve the intended Mario-like but animal-based feel.
- Keep controls responsive and simple.
- Prefer deterministic platforming logic over highly dynamic simulation.
- Maintain readable telegraphing for hazards, enemies, checkpoints, and exits.
- Keep fair checkpoint spacing and clean onboarding for new mechanics.
- Never silently change any of the following without updating docs and calling it out in the task report:
  - jump feel
  - gravity
  - acceleration
  - air control
  - collision sizes
  - checkpoint rules
  - collectible persistence
  - damage and invulnerability timing

## Coding Standards
- Use TypeScript strict mode when the code scaffold is created.
- Prefer pure config objects for animal tuning, level metadata, and ranking parameters.
- Keep magic numbers out of gameplay code. Route them through named constants or data files.
- Add comments only where the intent would otherwise be non-obvious.
- Keep files focused. If a scene or system becomes large, split by responsibility.
- Avoid global mutable state except for intentionally central systems such as saves, audio, and settings.
- Do not add dependencies casually. Any new dependency needs a clear reason tied to delivery.

## Branch And Change Strategy
- Prefer small, reviewable changes over large rewrites.
- Keep the game playable at every milestone when possible.
- Do not rewrite working systems to satisfy style preferences.
- If a change affects save data, level data, asset naming, or gameplay constants, update docs in the same task.
- Never revert unrelated user changes.

## Testing Expectations
- Deterministic logic needs tests.
- Movement tuning changes require targeted validation notes even if automated tests are limited.
- Before closing a task, run the strongest available validations for the current repo state.
- Once the app scaffold exists, the default validation bar is:
  - `npm run build`
  - `npm run typecheck`
  - `npm run lint`
  - `npm run test`
  - relevant content or gameplay validation scripts

## Documentation Update Policy
- Update `.codex/context/gameplay-rules.md` whenever movement, damage, pickups, checkpoints, or completion logic changes.
- Update `.codex/context/architecture.md` when module boundaries, scene flow, or save format changes.
- Update `.codex/context/content-pipeline.md` when asset or Tiled conventions change.
- Update `.codex/context/mobile-export.md` when packaging requirements or mobile UI rules change.
- Add a decision note in `.codex/decisions/` for architecture changes that future agents must understand.

## Delivery Format For Each Task
- Summary of what changed
- Why it changed
- Files touched
- Validations run
- Risks, assumptions, or follow-up work
- Recommended next task

## Non-Negotiables
- Do not invent multiplayer, backend services, procedural generation, monetization systems, or roguelike loops.
- Do not add Unity, React-based gameplay rendering, or a second engine.
- Do not load PSD or Aseprite source files directly at runtime.
- Do not ship unreadable hazard art, blind jumps on the main path, or checkpoint states that can softlock the player.
