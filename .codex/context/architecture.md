# Architecture Blueprint

## Target Folder Structure
```text
PixelZora/
  assets/                    # raw source art, exports, Tiled source files
  public/
    assets/
      audio/
      fonts/
      sprites/
        animals/
        enemies/
        hazards/
      tilemaps/
      ui/
  src/
    main.ts
    game/
      config/
        constants/
        animals/
        levels/
      core/
        Game.ts
        SceneKeys.ts
        events/
      data/
        animals.ts
        progression.ts
      entities/
        player/
        enemies/
        hazards/
        props/
      scenes/
        BootScene.ts
        PreloadScene.ts
        TitleScene.ts
        AnimalSelectScene.ts
        WorldMapScene.ts
        LevelScene.ts
        PauseScene.ts
        ResultsScene.ts
        SettingsScene.ts
      systems/
        AnimationSystem.ts
        AudioSystem.ts
        CameraSystem.ts
        CheckpointSystem.ts
        CollectibleSystem.ts
        InputSystem.ts
        SaveSystem.ts
      ui/
        hud/
        touch/
      utils/
  tests/
    unit/
    e2e/
```

## Module Boundaries
- Engine layer:
  - Phaser bootstrap, scene registration, shared engine config
- Gameplay layer:
  - movement, hazards, enemies, checkpoints, scoring, level completion
- Content layer:
  - animal configs, level metadata, Tiled map data, animation definitions
- Platform layer:
  - save adapter, mobile wrapper integration, touch shell, build/export config

Do not let scene classes become the dumping ground for all four layers.

## State Ownership
- Scene state:
  - transient objects tied to a single run of a scene
- Gameplay systems:
  - runtime rules such as checkpoint state, collectible state, ranking timers
- Save system:
  - unlocked levels, best times, best ranks, hidden tokens, settings, preferred animal
- Config/data:
  - animal stats, level metadata, rank thresholds, hazard tuning

Scene code may read config and save state, but config must not depend on scene objects.

## Scene Architecture
- `BootScene`: configure renderer, scaling, and persisted settings
- `PreloadScene`: load the next needed asset group, not the entire future game
- `TitleScene`: splash, title, and entry to animal select
- `AnimalSelectScene`: choose animal and preview stats/identity
- `WorldMapScene`: level progression and world navigation
- `LevelScene`: all runtime platforming, HUD hooks, checkpointing, and completion
- `PauseScene`: overlays level state and freezes timers and AI
- `ResultsScene`: show time, berries, medallions, deaths, rank, next action
- `SettingsScene`: audio, motion, controls, and accessibility toggles

## Current Implementation Snapshot
- Implemented now:
  - `BootScene`
  - `PreloadScene`
  - `LevelScene`
  - `Player`
  - `PlayerController`
  - `InputSystem`
  - `CameraSystem`
  - `CollectibleSystem`
  - `CheckpointSystem`
  - `HazardSystem`
  - Fox-only runtime asset loading
- Not implemented yet:
  - menu flow
  - Tiled JSON level loading
  - save system
  - enemy and hazard systems
  - touch controls

Treat the current code as a Phase 1 movement slice, not the finished scene stack.

## Asset Loading Strategy
- Keep `assets/` as source material only.
- Copy or export runtime-ready PNG, JSON, and audio into `public/assets/`.
- Load only the assets needed for the current menu flow, world, or level set.
- Group assets by world where possible to reduce preload spikes on mobile.
- Do not load PSD or Aseprite files in the game runtime.

## Animation Strategy
- Define animation keys in per-animal and per-enemy config modules.
- Normalize naming to `animal.state.direction` when directional variants matter in source art.
- Runtime gameplay should prefer side-view states:
  - `idle`
  - `run`
  - `jump`
  - `fall`
  - `hurt`
  - `death`
- Keep frame rate and loop rules in data, not scattered inside scenes.

## Collision Strategy
- Use Phaser Arcade Physics.
- Ground collision comes from Tiled collision layers and tile properties.
- One-way platforms must be a separate layer with explicit handling.
- Player hurtboxes should be smaller than the visible sprite.
- Hazard resolution order:
  - instant-death hazards
  - enemy damage
  - pickups
  - checkpoint and exit

## Input Abstraction
- Normalize keyboard, gamepad, and touch input into shared actions:
  - moveLeft
  - moveRight
  - jumpPressed
  - jumpHeld
  - pause
  - confirm
- Gameplay systems read input actions, not raw key codes.
- Left plus right conflict should resolve to latest pressed input or neutral if timestamps match.

## Camera Rules
- Follow the player with a horizontal dead zone and forward visibility bias.
- Keep the player slightly left of center while moving right.
- Clamp to map bounds.
- Reduce vertical lag in shafts and high-speed falls.
- Boss and chase scenes may temporarily override follow rules through explicit camera profiles.

## Save And Progress Data Format
```json
{
  "version": 1,
  "unlockedLevels": ["tutorial-safe-meadow", "world1-1"],
  "bestTimesMs": { "world1-1": 142500 },
  "bestRanks": { "world1-1": "A" },
  "hiddenTokens": { "world1-1": ["token-1"] },
  "settings": {
    "masterVolume": 0.8,
    "musicVolume": 0.7,
    "sfxVolume": 0.9,
    "screenShake": true,
    "touchScale": 1
  },
  "lastSelectedAnimal": "fox"
}
```

## Mobile Export Boundaries
- Keep game code browser-safe first.
- Wrap the built web app with Capacitor rather than splitting codebases.
- Restrict native-specific logic to adapter modules.
- Touch controls, safe-area handling, pause/resume hooks, and persistent storage adapters must sit at the platform layer.

## Anti-Patterns To Avoid
- Scene files that own movement math, save logic, UI layout, and enemy AI at once
- Hardcoded per-level exceptions in scene code when Tiled data can represent the rule
- Runtime imports from raw source art directories
- Physics constants duplicated across entities
- Hidden collision hacks that are not documented in gameplay rules
- Camera behavior tied directly to specific animal classes instead of configurable profiles
