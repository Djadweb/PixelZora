# Roadmap

## Phase 0: Repo Bootstrap And Architecture
- Objective:
  - establish the working rules, context docs, initial tooling decisions, and repo structure for future implementation
- Deliverables:
  - `AGENTS.md`
  - `.codex/` operating structure
  - README guidance
  - architecture decision baseline
- Dependencies:
  - `PROJECT.md`
  - provided asset pack
- Risks:
  - writing generic docs that do not reflect Wild Escape
  - setting expectations for tooling that the repo does not yet contain
- Definition of done:
  - future Codex runs can determine the game's scope, rules, and implementation order without rereading the full design doc

## Phase 1: Core Movement Prototype
- Objective:
  - build the first playable Fox movement slice with tuned jump-and-run feel
- Deliverables:
  - Phaser, TypeScript, and Vite scaffold
  - LevelScene prototype
  - player controller with coyote time, jump buffer, variable jump, fall tuning
  - sandbox test level
- Dependencies:
  - Phase 0
- Risks:
  - movement tuned too early against unfinished collision geometry
  - overengineering before a playable loop exists
- Definition of done:
  - one browser-playable level with responsive movement and stable camera follow

Current status:
- in progress
- scaffolded as a Fox-only browser prototype scene with movement, platform collision, camera follow, fall respawn, and placeholder collectibles

## Phase 2: Collisions, Camera, Checkpoints
- Objective:
  - lock down fair traversal rules and failure recovery
- Deliverables:
  - Tiled map loading
  - ground and one-way platform collisions
  - camera dead zone and map bounds
  - checkpoint activation and respawn flow
- Dependencies:
  - Phase 1
- Risks:
  - tile collision edge bugs
  - bad checkpoint placement causing frustration
- Definition of done:
  - player can clear a test stage, die, respawn safely, and continue without softlocks

## Phase 3: Enemies And Hazards
- Objective:
  - add readable threats without overpowering platforming
- Deliverables:
  - hazard system for pits, spikes, and at least one moving hazard
  - patrol enemy baseline
  - damage, knockback, invulnerability, death resolution
- Dependencies:
  - Phase 2
- Risks:
  - unfair hitboxes
  - enemy logic coupled too tightly to level scenes
- Definition of done:
  - one stage with mixed hazards and enemies remains readable and fair

## Phase 4: Collectibles And Progression
- Objective:
  - add scoreable replay value and persistence
- Deliverables:
  - berries and hidden medallions
  - level results screen
  - save system for unlocks, best times, best ranks, and collected medallions
- Dependencies:
  - Phase 2
- Risks:
  - collectible persistence bugs around death and checkpoints
  - save schema changing too often
- Definition of done:
  - level results and save reload behave consistently across refresh

## Phase 5: Level Pipeline And First World
- Objective:
  - build the first polished world and prove the content pipeline
- Deliverables:
  - World 1 levels plus tutorial
  - validated map conventions
  - first animal differentiation beyond Fox
  - content import routine for runtime sprite assets
- Dependencies:
  - Phases 1 through 4
- Risks:
  - source asset inconsistencies causing animation or origin drift
  - levels tuned for one animal only
- Definition of done:
  - tutorial plus World 1 are playable and documented

## Phase 6: Polish, Audio, Juice
- Objective:
  - improve readability, feedback, and retention without changing the core rules
- Deliverables:
  - audio pass
  - HUD polish
  - VFX and camera shake under accessibility control
  - rank tuning
- Dependencies:
  - Phase 5
- Risks:
  - feedback noise hurting readability
  - performance regression on mobile
- Definition of done:
  - the vertical slice feels polished, responsive, and understandable on first play

## Phase 7: Mobile Controls And Packaging
- Objective:
  - make the shared web build package-ready for Android and iOS
- Deliverables:
  - touch controls
  - safe-area-aware HUD
  - Capacitor integration
  - device pause/resume handling
- Dependencies:
  - Phase 6
- Risks:
  - touch controls obscuring gameplay
  - browser-only assumptions leaking into the mobile shell
- Definition of done:
  - the game runs in a Capacitor shell with usable touch controls

## Phase 8: Store-Readiness
- Objective:
  - prepare a release candidate without architectural churn
- Deliverables:
  - browser deployment pass
  - Android and iOS packaging validation
  - content lock for MVP
  - release notes and checklist completion
- Dependencies:
  - Phase 7
- Risks:
  - late asset or metadata gaps
  - unresolved save, input, or startup bugs
- Definition of done:
  - a stable release candidate exists for the browser and both mobile shells
