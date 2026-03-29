# PROJECT.md — Wild Escape

## 1. Executive Summary

**Project name:** Wild Escape  
**Genre:** 2D side-scrolling platformer  
**Visual style:** Pixel art, retro console inspired  
**Primary inspiration:** Mario-style platforming, but with playable forest animals instead of a human hero  
**Platforms:**
- Web browser first
- Android second
- iOS third

This project is a **single codebase platformer game** built for the web and then packaged for mobile app stores **without Unity**. The game should feel easy to start, responsive to control, and fun to replay. The player chooses an animal character and travels through handcrafted levels full of jumps, hazards, moving platforms, enemy encounters, secrets, collectibles, and biome-specific mechanics.

The game must be designed so that:
- it runs smoothly in desktop browsers and mobile browsers,
- it can later be wrapped as a native app for the Apple App Store and Google Play Store,
- the gameplay loop is understandable within seconds,
- the art assets provided for animals are directly usable as playable characters, NPCs, or enemies,
- new levels and animals can be added without rewriting core systems.

---

## 2. High-Level Product Vision

### 2.1 Player Fantasy
The player is a small forest animal trying to survive and escape through dangerous environments. The experience should feel like:
- fast and responsive like a classic console platformer,
- readable and charming due to pixel art visuals,
- slightly adventurous and tense because the player is a vulnerable animal in a dangerous world,
- rewarding because each animal has a different feel and can open different routes or strategies.

### 2.2 Design Pillars
1. **Tight controls first** — movement must feel good before adding complexity.
2. **Readable platforming** — jumps, hazards, enemies, and moving elements must be visually clear.
3. **Animal identity matters** — characters should not be simple reskins; each must have at least one meaningful gameplay difference.
4. **Short satisfying levels** — each level should be completable in 2 to 6 minutes on a normal run.
5. **Replayability** — collectibles, time trials, and alternate routes encourage replay.
6. **Single codebase** — the same gameplay code should power web, Android, and iOS.

---

## 3. Recommended Technology Stack

This project should use a **web-first stack** so the same game can run online and also be exported to mobile stores.

### 3.1 Core Stack
- **Game engine/framework:** Phaser 3
- **Language:** TypeScript
- **Build tool:** Vite
- **Package manager:** npm
- **Tilemap editor:** Tiled
- **Mobile wrapper:** Capacitor
- **Audio:** Web Audio API through Phaser
- **State persistence:** localStorage on web, Capacitor Preferences or localStorage fallback on mobile
- **Testing:** Vitest for logic, Playwright for browser smoke tests
- **Linting/formatting:** ESLint + Prettier

### 3.2 Why this stack
- **Phaser 3** is excellent for 2D platformers and browser deployment.
- **TypeScript** makes systems safer and easier for Codex and humans to maintain.
- **Vite** gives fast dev startup and modern build output.
- **Tiled** is ideal for creating multiple levels with collision layers, spawn points, and metadata.
- **Capacitor** wraps the web game into native iOS/Android apps without needing Unity.

### 3.3 What not to use
- Do not use Unity.
- Do not use React for gameplay rendering.
- Do not mix multiple game engines.
- Do not build custom physics from scratch unless Phaser Arcade Physics proves insufficient.

---

## 4. Core Game Concept

The player chooses one animal and plays through a sequence of side-scrolling levels. Each level contains:
- a start point,
- a finish point,
- obstacles,
- hazards,
- enemies,
- optional collectibles,
- optional secret routes,
- one or more biome mechanics.

The player wins a level by reaching the exit or goal gate. The player loses a life or respawns if they:
- touch lethal hazards,
- fall into a pit,
- take fatal damage,
- fail a forced-chase section.

### 4.1 Core Loop
1. Select animal.
2. Enter level.
3. Run, jump, dodge, and react to hazards.
4. Collect berries/tokens/secrets.
5. Reach checkpoint.
6. Reach exit.
7. Unlock next level.
8. Replay for better score, missed collectibles, or faster time.

---

## 5. Player Experience Goals

### 5.1 Feel Targets
- Horizontal movement must feel responsive, not slippery.
- Jumping must support coyote time and jump buffering.
- Characters must have slightly different handling, but all must remain viable.
- Difficulty curve must rise steadily, not suddenly.
- Death should feel fair; the player should understand why they failed.

### 5.2 Session Length
- First-time session target: 10 to 20 minutes.
- Single level target: 2 to 6 minutes.
- Full world target: 15 to 25 minutes.
- MVP total content target: 12 to 18 levels.

---

## 6. Art Direction and Asset Usage

### 6.1 Visual Style
- Pixel art only.
- Clean silhouettes.
- Strong contrast between foreground, background, and hazards.
- Tile edges must be readable for platforming accuracy.
- Use parallax backgrounds sparingly so gameplay remains readable.

### 6.2 Provided Animal Assets
The asset pack includes at least these animals and states:
- Fox
- Black Grouse
- Deer
- Hare
- Boar

Animations present vary by animal, but include combinations of:
- idle
- walk
- run
- hurt
- death
- special movement states like flight or jumping run

### 6.3 How assets should be used
#### Playable animals (launch roster)
- Fox
- Hare
- Deer
- Boar
- Grouse

#### NPC or enemy reuse
Any non-selected animal may appear as:
- ambient wildlife,
- tutorial signpost character,
- race ghost reference,
- enemy variant,
- rescue objective in bonus levels.

### 6.4 Sprite Implementation Rules
- Use texture atlases or sprite sheets.
- Standardize frame names during import.
- Keep each animal in its own animation config file.
- Normalize anchor point/origin so the feet align correctly on platforms.
- Normalize collision box per animal, but allow small differences for fairness and feel.

---

## 7. Playable Character Design

All playable animals must share the same base action set:
- move left/right
- jump
- variable jump height
- land
- take damage
- die
- interact with springs or bounce objects
- collect items
- activate checkpoints
- finish level

Each animal must also have a unique gameplay identity.

### 7.1 Fox
**Role:** Balanced default character  
**Fantasy:** Agile, clever, fast  
**Traits:**
- medium run speed
- medium jump height
- quick acceleration
- wall-slide for short duration
- optional air-dash in later upgrade mode

**Best for:** New players, general purpose, secret paths

### 7.2 Hare
**Role:** Speed runner  
**Fantasy:** Very quick and springy  
**Traits:**
- highest acceleration
- highest jump arc frequency
- lowest health buffer
- can chain long jumps more easily
- slightly harder to control at max speed

**Best for:** Time trials, expert movement

### 7.3 Deer
**Role:** High jumper / graceful mover  
**Fantasy:** Leaping over danger  
**Traits:**
- highest base jump height
- long airtime
- slower turn-around on ground
- can clear wider gaps
- more forgiving jump timing

**Best for:** Vertical levels, beginners who prefer safer jumps

### 7.4 Boar
**Role:** Tank / breaker  
**Fantasy:** Heavy and strong  
**Traits:**
- lowest jump height
- slower acceleration
- highest durability
- can smash cracked blocks while sprinting
- less knockback from enemies

**Best for:** Hazard-heavy routes, alternate paths with breakable walls

### 7.5 Grouse
**Role:** Precision air-control  
**Fantasy:** Short glide / flap mobility  
**Traits:**
- normal run speed
- short jump height
- can glide briefly after jumping
- glide must be time-limited to avoid breaking level design
- vulnerable in narrow spaces if glide is triggered badly

**Best for:** aerial control, recovery, advanced route optimization

---

## 8. Shared Character Systems

### 8.1 Health Model
Recommended MVP health model:
- 2 hit states before death for most animals
- Boar has effectively 3 hits
- Hare has 1 or 2 depending on difficulty mode

Alternative simpler model:
- one-hit damage with instant respawn
- use health only for boss levels

Preferred approach for this project:
- Use **hearts** system:
  - Fox: 2 hearts
  - Hare: 2 hearts
  - Deer: 2 hearts
  - Grouse: 2 hearts
  - Boar: 3 hearts

### 8.2 Damage Rules
- Contact with enemy from side = player takes damage.
- Contact with spikes/pit/lava/crusher = instant death.
- Falling below kill zone = instant death.
- If player is damaged and still alive:
  - apply knockback,
  - apply 1.0 to 1.5 seconds invulnerability,
  - flash sprite.

### 8.3 Movement Assist Features
Must include:
- coyote time: 100 ms to 150 ms
- jump buffer: 100 ms to 150 ms
- variable jump height: releasing jump early shortens ascent
- fall multiplier: increase gravity on descent for better feel
- apex smoothing optional

### 8.4 Collision Box Rules
- hitbox must be smaller than sprite width for fairness
- feet collision must be reliable on tile edges
- do not let decorative pixels create false collisions
- per-character collision box can differ, but world collision logic must remain consistent

---

## 9. Controls

### 9.1 Desktop Controls
- Left Arrow / A = move left
- Right Arrow / D = move right
- Space / Up / W = jump
- Shift = sprint if the design keeps sprint separate
- Esc = pause
- Enter = confirm in menus

Recommended final choice:
- Always run at character speed; do not require a separate run button in MVP.
- Keep controls minimal.

### 9.2 Mobile Controls
Use on-screen touch controls:
- left button
- right button
- jump button
- optional action button only if needed later

Touch UI requirements:
- large hit targets
- semi-transparent buttons
- safe area support for notches
- no tiny UI in bottom corners on modern phones

### 9.3 Input Edge Cases
- simultaneous left+right input: choose latest input or neutralize
- jump held before landing: consume via jump buffer if within limit
- pause while airborne: restore same state cleanly
- browser loses focus: auto pause audio and gameplay

---

## 10. Camera Design

### 10.1 Camera Rules
- side-follow camera with dead zone
- keep player slightly left-of-center when moving right
- vertical follow should be damped to reduce nausea
- camera must not show outside map bounds
- boss arenas may temporarily lock camera

### 10.2 Camera Edge Cases
- fast falling should not outrun camera too much
- gliding with Grouse should still maintain good forward visibility
- entering tight vertical shafts should reduce camera lag
- respawn should snap or tween safely to checkpoint position

---

## 11. World Structure

### 11.1 Overall Progression
Recommended launch structure:
- **World 1: Forest Edge** — tutorial and basics
- **World 2: Deep Woods** — moving hazards and enemy combos
- **World 3: Rocky Highlands** — verticality, falling rocks, crumbling platforms
- **World 4: Wetlands & Riverbanks** — slippery ground, water currents, sinking logs
- **World 5: Hunter Territory** — traps, chase scenes, more aggressive enemy placement
- **World 6: Night Escape** — final world, remix of all mechanics, final boss

### 11.2 Level Count
Recommended MVP:
- 3 levels per world × 6 worlds = 18 levels total
- plus 1 tutorial micro-level = 19 total playable stages

Alternative smaller MVP:
- 3 worlds × 3 levels + 1 boss level = 10 levels

Preferred full target for Codex planning:
- Build systems for 18 levels, but ship MVP with first 6 to 8 polished levels.

---

## 12. Level Design Philosophy

Each level must be built around one primary lesson and one secondary variation.

### 12.1 Level Formula
A standard level should contain:
1. safe intro section
2. mechanic teaching section
3. mechanic + pressure section
4. checkpoint
5. harder remix
6. secret or optional challenge
7. exit gate or end marker

### 12.2 Difficulty Rules
- Never introduce hazard + enemy + moving platform + blind jump all at once on first exposure.
- Teach first, then test.
- Secret routes can be harder than main path.
- Main path must be completable by all animals unless the level is explicitly marked as character challenge mode.

### 12.3 Route Design
Every level may contain:
- **Main route** — easiest path
- **Skilled route** — faster but riskier
- **Character route** — accessible only with a certain animal trait or environmental interaction

Examples:
- Fox wall-slide route
- Deer high-jump collectible route
- Boar breakable block shortcut
- Grouse glide over hazard pit
- Hare speed-gap route

---

## 13. Biomes and Level Themes

### 13.1 World 1 — Forest Edge
**Purpose:** Tutorial world  
**Mechanics introduced:**
- running
- jumping
- simple enemies
- berries/collectibles
- pits
- checkpoints

**Visuals:** green grass, bushes, fences, simple dirt platforms  
**Hazards:** pits, spikes, rolling acorns/logs  
**Enemy density:** low

**Levels:**
- 1-1 First Steps
- 1-2 Hollow Trunks
- 1-3 Fence Run

### 13.2 World 2 — Deep Woods
**Purpose:** Add denser platforming and enemy layering  
**Mechanics introduced:**
- moving platforms
- bounce mushrooms
- hidden alcoves
- vertical climbs

**Hazards:** thorn bushes, falling branches  
**Enemy density:** medium

### 13.3 World 3 — Rocky Highlands
**Purpose:** Precision jumping and timing  
**Mechanics introduced:**
- crumbling ledges
- falling rocks
- wind gust zones
- narrow platforms

**Hazards:** crushers, rock slides, deep pits

### 13.4 World 4 — Wetlands & Riverbanks
**Purpose:** Slippery movement and environmental timing  
**Mechanics introduced:**
- water currents
- floating logs
- temporary sinking platforms
- mud slow zones

**Hazards:** drowning zones, reeds hiding traps

### 13.5 World 5 — Hunter Territory
**Purpose:** External threat and tense sequences  
**Mechanics introduced:**
- bear traps
- arrow shooters
- searchlight style spotting cones if desired
- chase set pieces

**Hazards:** cages, nets, triggered traps

### 13.6 World 6 — Night Escape
**Purpose:** Final synthesis of mechanics  
**Mechanics introduced:**
- darkness zones with fireflies/lanterns
- advanced enemy combinations
- escape gauntlets
- final boss

**Hazards:** mixed hazards from previous worlds, limited visibility sections

---

## 14. Level-by-Level Outline

### Tutorial — Safe Meadow
- teaches movement
- single collectible
- no enemies
- very short

### 1-1 First Steps
- first gaps
- first berry trail guidance
- first checkpoint

### 1-2 Hollow Trunks
- low ceilings
- enemy patrol intro
- hidden berry alcove

### 1-3 Fence Run
- basic speed rhythm
- moving obstacle intro
- mini-boss encounter optional

### 2-1 Canopy Lifts
- moving platforms
- vertical climb intro

### 2-2 Thorn Maze
- tight navigation
- damage vs instant-death distinction taught

### 2-3 Root Cavern
- denser enemy platform combos
- secret route behind breakable wall

### 3-1 Cliff Leap
- long jumps
- wind zone intro

### 3-2 Falling Ridge
- timed rock falls
- checkpoint placement critical

### 3-3 Broken Summit
- crumbling platform mastery
- first major boss

### 4-1 Marsh Run
- slippery ground intro
- mud slow zones

### 4-2 River Drift
- floating logs
- current timing

### 4-3 Bog of Echoes
- mixed wetland mechanics
- optional rescue collectible

### 5-1 Snare Path
- bear trap intro
- low enemy count, high hazard tension

### 5-2 Arrow Field
- projectile timing
- cover usage through terrain

### 5-3 Hunter Camp
- stealth-flavored sections without becoming a stealth game
- chase sequence ending

### 6-1 Moonlit Ascent
- darkness visibility tests
- advanced vertical platforming

### 6-2 Final Sprint
- full-speed escape gauntlet
- minimal downtime

### 6-3 Den of the Hunter
- final boss
- ending cutscene trigger

---

## 15. Enemies

Enemy design must stay readable and not overpower platforming.

### 15.1 Enemy Categories
1. **Patrol enemies** — walk back and forth on platforms
2. **Chase enemies** — activate when player enters range
3. **Projectile enemies** — fire at intervals
4. **Aerial enemies** — move on patterns above or across jumps
5. **Trap enemies** — hidden or triggered hazards

### 15.2 Example Enemy Roster
- Small fox rival / aggressive critter patrol
- Boar charger
- Bird swooper
- Snake or thorn-beast ground hazard
- Hunter archer
- Hunter hound chase enemy

### 15.3 Enemy Rules
- enemies should telegraph attacks
- first encounter of a new enemy must be in a safe context
- enemy hitboxes must be fair
- stomping enemies is optional; if supported, it must be consistent across enemy types

Preferred rule:
- This game is mainly about **avoidance**, not enemy stomping like Mario.
- Some enemies can be bypassed rather than killed.

---

## 16. Bosses

Bosses should be limited in number but memorable.

### 16.1 Boss Philosophy
- 2 to 4 phases max
- clear telegraphs
- use arena movement and platforming, not just standing combat
- no bullet-hell overload

### 16.2 Planned Bosses
#### Boss 1: Alpha Boar
- appears end of Rocky Highlands or Deep Woods
- charges across arena
- breaks pillars
- player wins by baiting charges into obstacles

#### Boss 2: Hunter Captain
- final boss
- uses traps, arrows, and hounds
- arena includes platforms and falling cages
- final phase is a chase/escape rather than direct defeat

---

## 17. Hazards

### 17.1 Common Hazards
- pits
- spikes
- thorn bushes
- falling rocks
- breakable floors
- collapsing bridges
- mud slow zones
- water currents
- bear traps
- projectile arrows
- swinging logs

### 17.2 Hazard Rules
- lethal hazards must read clearly from a distance
- safe platform edges must be distinguishable from decorative background
- trap activation must have sound and/or animation cue
- hazards must reset correctly after respawn

### 17.3 Edge Cases
- player respawns on a checkpoint occupied by moving enemy -> enemy must reset away from spawn
- moving platform absent during respawn -> respawn logic must wait or place safely
- hazard animation mid-state during pause/resume -> state must restore properly

---

## 18. Collectibles and Progression Items

### 18.1 Main Collectible
Use **berries** as the main collectible.

Purposes:
- score
- completion percentage
- unlock cosmetic content or character variants later

### 18.2 Secondary Collectible
Use **forest tokens** or **paw medallions** for level mastery.
- 3 hidden per level
- required for 100 percent completion

### 18.3 Utility Pickups
- heart refill
- temporary shield leaf
- speed feather
- extra life acorn if lives system exists

### 18.4 Unlockables
- new palettes/skins
- challenge mode
- time trial ghost
- bonus level

---

## 19. Score, Win, Loss, and Ranking

### 19.1 Level Completion Metrics
Each level result screen should show:
- time
- berries collected / total
- hidden tokens found / total
- deaths
- animal used
- rank

### 19.2 Ranking Formula
Suggested rank tiers:
- S
- A
- B
- C

Suggested score inputs:
- finish time
- collectible percentage
- deaths penalty
- no-damage bonus optional

### 19.3 Completion Types
- level complete
- perfect collectible clear
- speed clear
- no-death clear
- all-animals clear optional meta challenge

---

## 20. Game Modes

### 20.1 Story / Main Adventure
Default mode. Levels unlock in order.

### 20.2 Time Trial
Unlocked after beating a level once.
- timer visible
- fastest run stored locally
- ghost replay optional future feature

### 20.3 Character Challenge
Optional later mode.
- curated levels highlighting a specific animal

---

## 21. Difficulty Modes

Recommended launch:
- **Normal** only for MVP

Optional later:
- **Casual** — more checkpoints, more health
- **Normal** — default
- **Hard** — fewer health points, stricter checkpoints, faster enemy patterns

---

## 22. Checkpoints and Respawn

### 22.1 Checkpoints
- 1 to 3 per level depending on size
- visually obvious
- activate with sound and color change

### 22.2 Respawn Rules
On death:
- freeze gameplay briefly
- play death animation/sound
- fade or snap to checkpoint
- restore player to checkpoint with default health for chosen ruleset or restore previous partial state depending on design

Preferred rule:
- restore to full health at checkpoint to reduce frustration in a platformer.

### 22.3 Respawn Edge Cases
- if checkpoint is inside moving hazard zone, move checkpoint or add safe bubble
- if collectible was picked before death, determine whether collectibles persist or reset

Preferred rule:
- berries persist after checkpoint activation,
- hidden medallions persist once collected,
- temporary pickups reset.

---

## 23. Save System

### 23.1 What to Save
- unlocked levels
- best times per level
- best rank per level
- collected hidden tokens
- settings
- chosen animal preference

### 23.2 Web Save
- localStorage JSON

### 23.3 Mobile Save
- Capacitor Preferences or localStorage via WebView persistence

### 23.4 Save Edge Cases
- corrupted save -> fallback to defaults with backup attempt
- version mismatch -> run migration function
- private browser mode -> degrade gracefully and warn that progress may not persist

---

## 24. Menus and UI

### 24.1 Required Screens
- splash screen
- title screen
- animal select
- world map or level select
- settings
- pause menu
- level complete screen
- game over screen
- credits

### 24.2 HUD
HUD should include:
- hearts/health
- collectible count
- optional timer
- pause button on mobile

### 24.3 UI Principles
- pixel-friendly fonts
- scalable for desktop and mobile
- avoid clutter
- consistent icon language

---

## 25. Audio Design

### 25.1 Audio Categories
- background music per biome
- jump sounds
- land sounds
- hit sounds
- enemy cues
- checkpoint activation
- collectible pickup
- level complete sting
- boss music

### 25.2 Audio Rules
- music loops cleanly
- volume sliders for master, music, sfx
- mute on browser tab unfocus optional
- do not overload with too many repeated high-frequency sounds

---

## 26. Narrative and World Framing

This game does not need heavy dialogue. The story should be light and implied.

### 26.1 Premise
The forest is becoming unsafe. Human traps, predators, and environmental danger force the animals to keep moving deeper through the wilderness toward a safer refuge.

### 26.2 Story Delivery
- opening text card or short cutscene
- biome transitions
- boss intros
- ending card and credits

### 26.3 Tone
- adventurous
- slightly tense
- not horror
- family-safe

---

## 27. Accessibility and Usability

Must include:
- rebindable keyboard controls if possible
- music/sfx sliders
- screen shake toggle
- high contrast hazard outlines if needed
- touch controls scaling on mobile
- pause/resume that works reliably

Optional:
- colorblind-friendly collectible variants
- reduced motion toggle
- assist mode with extra checkpoints

---

## 28. Performance Requirements

### 28.1 Targets
- desktop browser: stable 60 FPS
- modern mid-range mobile: stable 60 FPS or at minimum consistent 30 FPS
- quick scene transitions
- no large stutters during asset loading

### 28.2 Performance Rules
- preload assets per scene or per world wisely
- use sprite atlases
- pool common effects where possible
- avoid massive physics bodies counts in a single scene
- keep background layers lightweight

---

## 29. Recommended Project Folder Structure

```text
wild-escape/
  public/
    assets/
      audio/
      fonts/
      images/
      sprites/
      tilemaps/
    icons/
  src/
    main.ts
    game/
      config/
        gameConfig.ts
        constants.ts
      core/
        Game.ts
        SceneKeys.ts
        EventBus.ts
      entities/
        player/
          Player.ts
          PlayerController.ts
          playerTypes.ts
          animals/
            foxConfig.ts
            hareConfig.ts
            deerConfig.ts
            boarConfig.ts
            grouseConfig.ts
        enemies/
          BaseEnemy.ts
          PatrolEnemy.ts
          ProjectileEnemy.ts
          ChaseEnemy.ts
        hazards/
          Spike.ts
          Trap.ts
          FallingRock.ts
          WaterZone.ts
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
        SaveSystem.ts
        CheckpointSystem.ts
        CollectibleSystem.ts
        CameraSystem.ts
        InputSystem.ts
      ui/
        HUD.ts
        Buttons.ts
        TouchControls.ts
      data/
        levels/
          world1-level1.json
          world1-level2.json
        animals.ts
        progression.ts
    styles/
  capacitor.config.ts
  package.json
  tsconfig.json
  vite.config.ts
```

---

## 30. Scene Flow

1. BootScene
2. PreloadScene
3. TitleScene
4. AnimalSelectScene
5. WorldMapScene
6. LevelScene
7. ResultsScene
8. back to WorldMapScene or next LevelScene

Pause and settings can overlay LevelScene.

---

## 31. Data Model Recommendations

### 31.1 Animal Config Structure
Each animal should define:
- id
- displayName
- moveSpeed
- acceleration
- airControl
- jumpVelocity
- maxHealth
- specialAbilityType
- collisionBox
- animationKeys

### 31.2 Level Metadata Structure
Each level should define:
- id
- world
- title
- tilemapKey
- backgroundKey
- musicKey
- playerSpawn
- exitPoint
- collectibleCount
- hiddenTokenCount
- checkpointPositions
- allowedAnimals or null for all
- targetTimeS for ranking

### 31.3 Save Data Structure
Should store:
- version
- unlockedLevels
- bestTimes
- bestRanks
- hiddenTokensCollected
- settings
- lastSelectedAnimal

---

## 32. Physics and Movement Rules

Use **Phaser Arcade Physics** unless impossible.

### 32.1 Movement Defaults
Codex should tune these through constants, not magic numbers scattered through code.

Suggested starting values, to be tuned:
- gravityY: 1100 to 1500
- moveSpeed: 140 to 220 by animal
- jumpVelocity: -360 to -460 by animal
- maxFallSpeed: clamp if needed
- acceleration: 900 to 1600
- dragX on ground: moderate

### 32.2 Special Ability Rules
- Fox wall-slide: slow downward velocity while touching wall and airborne
- Grouse glide: lower gravity for short duration only after jump apex or button hold
- Boar smash: only while sprint threshold or in scripted smash zones
- Deer high jump: passive higher jump, not active skill button
- Hare momentum: faster speed retention

### 32.3 Anti-Frustration Rules
- no hidden instant-death pits without telegraph
- no enemy spawning directly on player
- no blind jumps requiring memorization on main path

---

## 33. Tilemap and Collision Layer Standards

### 33.1 Tiled Layer Naming
Standardize these names:
- Ground
- OneWayPlatforms
- Hazards
- DecorationsBack
- DecorationsFront
- Checkpoints
- Collectibles
- Enemies
- PlayerSpawn
- Exit
- Triggers

### 33.2 Tile Properties
Use Tiled custom properties where useful:
- `collides: true`
- `oneWay: true`
- `hazardType: spikes | water | trap | pit`
- `breakable: true`
- `windForce: number`
- `currentForceX: number`
- `currentForceY: number`

---

## 34. Animation Standards

### 34.1 Required Player States
At minimum:
- idle
- run or walk
- jump
- fall
- hurt
- death

### 34.2 Optional States
- wall-slide
- glide
- land
- celebrate

### 34.3 Animation Rules
- animations must not block input except death/hard-hit if chosen
- hurt animation can be interrupted by recovery if necessary
- death animation leads to respawn state only after completion or timeout

---

## 35. Game Rules and Edge Cases

### 35.1 General Edge Cases
- player reaches exit while damaged in knockback state
- player dies exactly when touching checkpoint
- player collects token and dies same frame
- player pauses during moving platform transition
- browser/tab loses focus during boss phase
- audio context suspended on mobile browser
- orientation changes on phone during gameplay

### 35.2 Required Decisions
Codex should implement these rules:
- **checkpoint wins over death only if checkpoint activated fully before kill event**
- **collectible pickup persists if pickup event occurred before death resolution**
- **exit trigger should be disabled while dead**
- **pause should freeze timers and enemy AI**
- **orientation warning shown if portrait on mobile; gameplay designed for landscape**

### 35.3 Collision Edge Cases
- standing partly on one-way platform edge
- jumping upward through one-way then landing
- moving platform carrying player into ceiling
- gliding across tile seams

Codex should prioritize stable handling over perfect realism.

---

## 36. Content Pipeline

### 36.1 Asset Import Pipeline
1. receive raw sprite sheets
2. trim or standardize frame size
3. export with consistent naming
4. create animation definitions
5. test alignment in sandbox scene
6. integrate into animal config

### 36.2 Level Pipeline
1. design level on paper/blockout
2. build tilemap graybox in Tiled
3. place spawn, exit, hazards, checkpoints
4. playtest with Fox first
5. validate with all animals
6. add collectibles and secret routes
7. add decorations and polish
8. run performance check

---

## 37. Development Milestones

### Milestone 1 — Prototype
- one playable level
- one animal
- movement, jump, camera, collision
- one hazard
- one collectible
- one checkpoint

### Milestone 2 — Vertical Slice
- 3 animals
- 2 polished levels
- menus
- results screen
- save system
- mobile touch controls

### Milestone 3 — MVP
- all 5 animals
- 6 to 8 levels
- 2 worlds minimum
- music and sfx basics
- web deployment
- Android packaging

### Milestone 4 — Full Launch
- 18 levels
- all worlds
- bosses
- iOS build
- store assets and submissions

---

## 38. Local Development Setup

### 38.1 Prerequisites
- Node.js 20+
- npm 10+
- Git
- Tiled editor
- Android Studio for Android export
- Xcode on macOS for iOS export
- Apple Developer account for App Store submission
- Google Play Console account for Android submission

### 38.2 Create Project
```bash
git clone <repo-url>
cd wild-escape
npm install
```

### 38.3 Run Development Server
```bash
npm run dev
```

Expected local URL:
- `http://localhost:5173`

### 38.4 Build Production Web Version
```bash
npm run build
```

### 38.5 Preview Production Build
```bash
npm run preview
```

---

## 39. Suggested package.json Scripts

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "lint": "eslint .",
    "test": "vitest",
    "test:e2e": "playwright test",
    "cap:sync": "npx cap sync",
    "cap:android": "npx cap open android",
    "cap:ios": "npx cap open ios"
  }
}
```

---

## 40. Web Deployment

Recommended platforms:
- Netlify
- Vercel
- Cloudflare Pages
- static host on your own server

### 40.1 Web Build Output
The Vite build generates a `dist/` folder. Deploy that folder.

### 40.2 Web Deployment Rules
- use relative asset paths if needed for hosting environment
- test on desktop Chrome, Firefox, Safari, Edge
- test on mobile Chrome/Safari
- confirm audio unlock behavior on first interaction

---

## 41. Mobile Export Strategy

This project should **not** be rewritten for mobile. It should be packaged from the web build using Capacitor.

### 41.1 Why Capacitor
- supports wrapping modern web apps as native apps
- works well with Vite builds
- opens native projects in Android Studio and Xcode
- easier than maintaining separate codebases

### 41.2 Capacitor Install
```bash
npm install @capacitor/core @capacitor/cli
npm install @capacitor/android @capacitor/ios
npx cap init
```

Example app ID:
- `com.yourstudio.wildescape`

Example app name:
- `Wild Escape`

### 41.3 Capacitor Build Flow
1. build web app
2. copy/sync web assets into native projects
3. open Android Studio or Xcode
4. sign and archive build
5. upload to store

Commands:
```bash
npm run build
npx cap sync
npx cap open android
npx cap open ios
```

---

## 42. Android Export and Store Upload

### 42.1 Requirements
- Android Studio installed
- Android SDK installed
- Java/JDK available
- Google Play Developer account
- app icon, feature graphic, screenshots, privacy policy URL

### 42.2 Build Steps
1. Run production build:
```bash
npm run build
```
2. Sync Capacitor:
```bash
npx cap sync android
```
3. Open Android project:
```bash
npx cap open android
```
4. In Android Studio:
- let Gradle sync
- set package name
- set version code and version name
- configure app icon and splash
- test on emulator and device

### 42.3 Signing Android App
In Android Studio:
- Build → Generate Signed Bundle / APK
- choose **Android App Bundle (AAB)** for Play Store
- create or select keystore
- keep keystore safe permanently

### 42.4 Android Testing Checklist
- launch performance acceptable
- touch controls aligned on multiple screens
- back button behavior correct
- pause/resume after app backgrounding works
- save persists after app restart
- no browser UI visible in app

### 42.5 Play Store Submission
In Google Play Console:
- create app
- upload AAB
- fill store listing
- upload screenshots
- content rating
- target audience
- privacy policy
- app access declarations if needed
- submit for review

---

## 43. iOS Export and App Store Upload

### 43.1 Requirements
- macOS
- Xcode installed
- Apple Developer account
- app icons, screenshots, privacy policy URL, app metadata

### 43.2 Build Steps
1. Run production build:
```bash
npm run build
```
2. Sync Capacitor:
```bash
npx cap sync ios
```
3. Open Xcode project:
```bash
npx cap open ios
```
4. In Xcode:
- set team and signing
- set bundle identifier
- configure app version and build number
- configure icons and launch screen
- test on simulator and real iPhone/iPad if supported

### 43.3 iOS Archive and Upload
In Xcode:
- Product → Archive
- use Organizer to validate
- upload to App Store Connect

### 43.4 App Store Connect Steps
- create app record
- fill app information
- upload screenshots for required devices
- set age rating
- privacy information
- in-app purchase metadata if any
- submit build for review

### 43.5 iOS Testing Checklist
- safe area on notched devices
- landscape orientation correct
- audio resumes after interruptions
- app handles phone lock/unlock cleanly
- touch controls responsive on different screen sizes

---

## 44. Store Compliance Considerations

### 44.1 Common Requirements
- privacy policy page
- contact email
- no broken links
- stable app startup
- no placeholder art in release
- proper age rating disclosures

### 44.2 If Ads or Analytics Are Added Later
- request consent where required
- disclose tracking/privacy correctly
- ensure no ad overlays ruin gameplay or violate store standards

---

## 45. Monetization Guidance

Preferred launch approach:
- premium or free without aggressive monetization

Optional later:
- cosmetic skins
- extra challenge worlds
- one-time ad removal

Do not design the core game loop around energy systems or forced waiting.

---

## 46. QA Checklist

### 46.1 Gameplay QA
- every level completable with intended animals
- no unwinnable checkpoint states
- no softlocks in corners or moving platforms
- exit always reachable if player is alive and path is intended

### 46.2 Technical QA
- no console errors in production build
- save/load works after refresh/app restart
- pause/resume stable
- audio does not stack unexpectedly across scenes
- scene transitions cleanly destroy old objects

### 46.3 Device QA
Test on:
- desktop browser at 1080p
- laptop lower resolution
- Android mid-range phone
- iPhone modern notch device
- tablet if supported

---

## 47. Future Expansion Ideas

- local co-op or alternating runs
- ghost racing
- seasonal skins
- level editor
- online leaderboard
- cloud save
- more animals and biomes

These are not part of MVP.

---

## 48. Non-Goals for MVP

- no online multiplayer
- no open world
- no RPG inventory system
- no complex combat combo tree
- no procedural level generation
- no heavy dialogue system

---

## 49. Final Build Definition

A release candidate is ready when:
- all MVP levels are complete
- all 5 animals are playable
- web build is stable
- Android and iOS package successfully
- controls are polished
- checkpoints and saves are reliable
- store assets and metadata are ready
- no critical bugs remain

---

## 50. Direct Implementation Summary for Codex

Codex should interpret this project as:
- a **Phaser 3 + TypeScript + Vite** game,
- built as a **2D pixel-art side-scrolling platformer**,
- with **5 playable forest animals**,
- **Mario-like platforming structure**, but more focused on avoidance, movement identity, and environmental hazards,
- using **Tiled** for levels,
- using **Capacitor** to export the same codebase to Android and iOS,
- starting with a strong movement prototype, then a polished vertical slice, then MVP worlds.

Priority order for implementation:
1. movement feel
2. collision and camera
3. level loading from Tiled
4. checkpoints and collectibles
5. character differentiation
6. hazards and enemies
7. menus and save system
8. mobile touch controls
9. store packaging

