# Game Design Context

## Game Fantasy
- The player is a vulnerable forest animal escaping through dangerous wilderness.
- The tone is adventurous and slightly tense, not horror and not combat-heavy.
- The fantasy is movement mastery, route choice, and survival rather than overpowering enemies.

## Core Loop
1. Pick an animal.
2. Enter a handcrafted side-scrolling level.
3. Run, jump, dodge, and use that animal's identity.
4. Collect berries, hidden medallions, and optional secrets.
5. Reach checkpoints and the level exit.
6. Unlock the next stage and replay for better rank or route mastery.

## Playable Characters
- Fox: balanced default, quick acceleration, short wall-slide utility
- Hare: fastest acceleration and strongest momentum, least forgiving at top speed
- Deer: highest jump and forgiving airtime, slower turn-around
- Boar: tanky route-breaker, low jump, can smash cracked blocks
- Grouse: precise air-control with a short glide, useful for recovery and optimized lines

## Level Flow
- Tutorial micro-level: Safe Meadow
- Worlds:
  - World 1: Forest Edge
  - World 2: Deep Woods
  - World 3: Rocky Highlands
  - World 4: Wetlands and Riverbanks
  - World 5: Hunter Territory
  - World 6: Night Escape
- Standard stage structure:
  - safe intro
  - teach one main mechanic
  - apply pressure
  - checkpoint
  - harder remix
  - optional secret or skilled route
  - exit gate

## Hazards
- Pits
- Spikes and thorn bushes
- Falling rocks and crushers
- Breakable floors and collapsing bridges
- Mud slow zones and water currents
- Bear traps, arrow shooters, swinging logs, and chase sections

Hazards must read clearly from a distance and reset cleanly after respawn.

## Collectibles
- Berries: main collectible for score and completion percentage
- Forest tokens or paw medallions: three hidden mastery collectibles per level
- Utility pickups: heart refill, temporary shield leaf, speed feather, optional extra-life style pickup if lives are used later

## Enemy Categories
- Patrol enemies
- Chase enemies
- Projectile enemies
- Aerial enemies
- Trap-style enemies

Enemy pressure supports platforming. Avoid turning the game into a stomp-combat platformer.

## Checkpoints
- Usually 1 to 3 per level
- Visually obvious and audibly confirmed
- Restore the player to a safe state and full health on respawn
- Must never trap the player inside a hazard or impossible setup

## Win And Fail Conditions
- Win: reach the exit or goal gate while alive
- Fail:
  - lethal hazard contact
  - falling below the kill zone
  - losing all hearts
  - failing a forced chase

## Target Feel
- Quick to understand within seconds
- Tight, responsive horizontal movement
- Coyote time and jump buffering always available
- Readable collision edges and fair hitboxes
- Progressive challenge escalation with clean onboarding

## MVP Definition Of Done
- Phaser 3 and TypeScript scaffold in place
- Core movement prototype polished for at least Fox, Deer, and Hare
- Two polished browser-playable levels plus menu flow
- Tiled map loading, checkpoints, berries, hidden tokens, hazards, and save basics working
- Touch controls usable for later mobile packaging

## Vision Guardrails
- Do not drift into combat-first design.
- Do not turn animals into palette swaps.
- Do not add complex dialogue, backend features, or procedural generation to MVP.
- Do not sacrifice readable hazards or fair checkpoints for visual clutter.
- Do not remove the side-scrolling structure in favor of open exploration.
