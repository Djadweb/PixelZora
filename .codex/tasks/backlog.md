# Prioritized Backlog

## Engine/Core

### ENG-001: Scaffold Phaser + Vite + TypeScript project
- Priority: P0
- Description: Create the browser-first game scaffold, strict TypeScript config, Phaser bootstrap, and base folder structure documented in `.codex/context/architecture.md`.
- Dependencies: Phase 0 docs
- Acceptance criteria:
  - `npm install` works
  - `npm run dev` starts the game shell
  - `npm run build` produces a browser bundle

### ENG-002: Add shared constants and config modules
- Priority: P0
- Description: Centralize gameplay constants, animal stats, scene keys, and rank thresholds so scenes do not carry magic numbers.
- Dependencies: ENG-001
- Acceptance criteria:
  - movement and rule constants are imported from config modules
  - no duplicate copies of jump or gravity values exist in scene code

### ENG-003: Establish save adapter interface
- Priority: P1
- Description: Define a save abstraction that starts with localStorage and leaves room for Capacitor Preferences later.
- Dependencies: ENG-001
- Acceptance criteria:
  - gameplay code depends on a save interface
  - storage implementation can be swapped without scene rewrites

## Player Controller

### PLA-001: Implement Fox controller baseline
- Priority: P0
- Description: Build the first controller with responsive movement, coyote time, jump buffer, variable jump, and tuned fall behavior.
- Dependencies: ENG-001, ENG-002
- Acceptance criteria:
  - Fox movement matches documented feel targets
  - unit tests cover deterministic timing helpers where practical

### PLA-002: Add animal config-driven stat differences
- Priority: P0
- Description: Move movement tuning into animal config so Fox, Hare, Deer, Boar, and Grouse can diverge without branching scene code.
- Dependencies: PLA-001
- Acceptance criteria:
  - controller reads from config
  - switching animals changes speed, jump, health, and special hooks

### PLA-003: Implement Fox wall-slide, Grouse glide, and Boar smash hooks
- Priority: P1
- Description: Add the first-pass special movement abilities with explicit constraints from `gameplay-rules.md`.
- Dependencies: PLA-002
- Acceptance criteria:
  - each ability is documented
  - ability logic is isolated from core movement math

## Camera

### CAM-001: Build side-follow camera profile
- Priority: P0
- Description: Add dead-zone follow, forward visibility bias, and map-bound clamping.
- Dependencies: PLA-001
- Acceptance criteria:
  - camera never reveals outside map bounds
  - vertical follow is damped and readable

### CAM-002: Add context camera overrides
- Priority: P1
- Description: Support temporary camera locks or profile swaps for boss rooms, shafts, and chase segments.
- Dependencies: CAM-001
- Acceptance criteria:
  - overrides are data-driven
  - camera restores cleanly after triggers

## Enemies

### ENM-001: Implement patrol enemy baseline
- Priority: P1
- Description: Create a reusable patrol enemy with fair contact damage and clear telegraphing.
- Dependencies: Phase 2 collision work
- Acceptance criteria:
  - enemy can patrol a platform reliably
  - side contact damages the player consistently

### ENM-002: Add projectile enemy behavior
- Priority: P2
- Description: Support interval-based ranged enemies for Hunter Territory and later worlds.
- Dependencies: ENM-001
- Acceptance criteria:
  - projectile cadence is telegraphed
  - off-screen cleanup works

### ENM-003: Add chase enemy trigger zones
- Priority: P2
- Description: Implement enemies that wake on player range or trigger volume for chase sequences.
- Dependencies: ENM-001, LVL-004
- Acceptance criteria:
  - chase start and reset are stable
  - pause and respawn do not break enemy state

## Hazards

### HAZ-001: Add instant-death hazard system
- Priority: P0
- Description: Implement pits, spikes, and lethal trap zones with clean death resolution.
- Dependencies: Phase 2 collision work
- Acceptance criteria:
  - hazards are data-driven
  - hazard reset after respawn is reliable

### HAZ-002: Add moving hazard support
- Priority: P1
- Description: Support hazards such as falling rocks, swinging logs, or crushers.
- Dependencies: HAZ-001
- Acceptance criteria:
  - hazard timing is readable
  - pause and respawn restore hazard state correctly

### HAZ-003: Add biome-specific environmental modifiers
- Priority: P2
- Description: Implement mud, wind, and water-current zones through map data and shared systems.
- Dependencies: HAZ-001
- Acceptance criteria:
  - modifiers are configurable by Tiled properties
  - effects do not corrupt base movement tuning

## Pickups

### PIC-001: Implement berries and hidden medallions
- Priority: P0
- Description: Add the main collectible loop and persistence rules around death and checkpoints.
- Dependencies: Phase 2 collision work, ENG-003
- Acceptance criteria:
  - berry and medallion counts display correctly
  - persistence follows `gameplay-rules.md`

### PIC-002: Add utility pickups
- Priority: P2
- Description: Implement heart refill, temporary shield leaf, and speed feather with clear reset behavior.
- Dependencies: PIC-001
- Acceptance criteria:
  - pickup lifetime and reset rules are documented
  - utility pickups do not break level balance

## UI/HUD

### UI-001: Build HUD shell
- Priority: P1
- Description: Display health, berry count, optional timer, and pause affordance.
- Dependencies: PLA-001, PIC-001
- Acceptance criteria:
  - HUD scales cleanly for browser and future touch controls
  - values update from gameplay systems, not direct scene mutation

### UI-002: Implement title, animal select, and results screens
- Priority: P1
- Description: Build the first required menu flow around the playable slice.
- Dependencies: ENG-001, PLA-002
- Acceptance criteria:
  - player can launch a level, choose an animal, and see results after completion

## Levels

### LVL-001: Define Tiled map conventions in runtime code
- Priority: P0
- Description: Build loaders and metadata readers aligned with `.codex/context/content-pipeline.md`.
- Dependencies: ENG-001
- Acceptance criteria:
  - one Tiled JSON level loads with collision and object layers
  - invalid map structure reports actionable errors

### LVL-002: Build tutorial level Safe Meadow
- Priority: P0
- Description: Create the movement tutorial micro-level with no enemies and a single collectible.
- Dependencies: PLA-001, CAM-001, LVL-001
- Acceptance criteria:
  - first-time player can learn movement in under one minute
  - level ends with a clean exit flow

### LVL-003: Build World 1 vertical slice
- Priority: P1
- Description: Implement World 1-1 through 1-3 with checkpoints, berries, and readable hazards.
- Dependencies: LVL-002, HAZ-001, PIC-001
- Acceptance criteria:
  - all three levels are completable with intended animals
  - route teaching follows documented progression

### LVL-004: Add trigger system for scripted events
- Priority: P2
- Description: Implement reusable trigger volumes for camera locks, chase starts, boss starts, and cutscene beats.
- Dependencies: LVL-001
- Acceptance criteria:
  - trigger effects are data-driven
  - cleanup on pause, death, and scene exit is stable

## Audio

### AUD-001: Build audio system and settings hooks
- Priority: P2
- Description: Add music and SFX channels, volume settings, and focus-loss pause handling.
- Dependencies: ENG-003, UI-001
- Acceptance criteria:
  - audio loops do not stack
  - volume settings persist

## Save/Progress

### SAV-001: Persist progression and best results
- Priority: P1
- Description: Save unlocked levels, best times, best ranks, hidden medallions, settings, and last selected animal.
- Dependencies: ENG-003, PIC-001, UI-002
- Acceptance criteria:
  - save survives refresh
  - version field exists for future migration

### SAV-002: Add save migration and corruption fallback
- Priority: P3
- Description: Handle malformed or outdated save data safely.
- Dependencies: SAV-001
- Acceptance criteria:
  - corrupted save falls back cleanly
  - migration path is tested for at least one version bump case

## Mobile/Export

### MOB-001: Add touch controls through InputSystem
- Priority: P1
- Description: Implement touch buttons without bypassing the shared action abstraction.
- Dependencies: UI-001, PLA-001
- Acceptance criteria:
  - touch and keyboard both drive the same player logic
  - touch UI respects safe areas

### MOB-002: Integrate Capacitor shell
- Priority: P2
- Description: Add Capacitor config and sync flow once the browser build is stable.
- Dependencies: ENG-001, MOB-001
- Acceptance criteria:
  - web build syncs into Android and iOS shells
  - no gameplay code depends directly on native APIs

## Polish

### POL-001: Add checkpoint, damage, and completion feedback
- Priority: P2
- Description: Improve game feel with sound, visual feedback, and restrained screen shake.
- Dependencies: HAZ-001, PIC-001, AUD-001
- Acceptance criteria:
  - feedback improves clarity without hiding hazards
  - screen shake toggle exists

### POL-002: Tune rank thresholds and result metrics
- Priority: P3
- Description: Finalize rank inputs for time, collectibles, and deaths.
- Dependencies: PIC-001, SAV-001
- Acceptance criteria:
  - result screen rank feels fair on tutorial and World 1 levels

## QA

### QA-001: Add browser smoke tests
- Priority: P1
- Description: Create Playwright smoke coverage for launch, level load, and pause or resume flows.
- Dependencies: ENG-001, UI-002
- Acceptance criteria:
  - core browser path is covered in CI or documented local test flow

### QA-002: Add content validation checks
- Priority: P2
- Description: Validate Tiled level requirements, object-layer conventions, and collectible counts before content merges.
- Dependencies: LVL-001
- Acceptance criteria:
  - invalid levels fail fast with actionable output
