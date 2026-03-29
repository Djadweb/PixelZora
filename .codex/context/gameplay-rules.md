# Gameplay Rules

This file is the gameplay behavior contract. If implementation changes any item here, update this file and mention the change in the task report.

## Shared Tuning Baseline
- Gravity target: `1320`
- Coyote time: `120 ms`
- Jump buffer: `120 ms`
- Variable jump cutoff: releasing jump early clamps upward velocity to roughly `55%` of current rise speed
- Fall multiplier: `1.65`
- Max fall speed target: `520`
- Damage invulnerability: `1.2 s`
- Checkpoint health restore: full restore

These are starting constants for the first playable slice, not throwaway placeholders.

## Animal Tuning Targets
- Fox:
  - speed `180`
  - jump velocity `-760`
  - hearts `2`
  - fast acceleration, short wall-slide utility
- Hare:
  - speed `210`
  - jump velocity `-390`
  - hearts `2`
  - strongest acceleration and lowest handling forgiveness
- Deer:
  - speed `170`
  - jump velocity `-445`
  - hearts `2`
  - high jump and softer airtime feel
- Boar:
  - speed `155`
  - jump velocity `-350`
  - hearts `3`
  - slower acceleration, reduced knockback, block-break utility
- Grouse:
  - speed `175`
  - jump velocity `-375`
  - hearts `2`
  - brief glide and strong air recovery

## Movement Rules
- Horizontal movement must respond immediately to input; do not build ice-like movement unless a level surface explicitly calls for it.
- Ground acceleration should be stronger than air acceleration.
- Releasing left or right should decelerate quickly on normal ground.
- All animals share the same action set:
  - move
  - jump
  - variable jump
  - land
  - take damage
  - die
  - collect
  - activate checkpoint
  - finish level

## Jump Rules
- Jump may trigger when grounded or within coyote time.
- Buffered jump fires on landing if the buffer is still valid.
- Variable jump height is required.
- Descent should feel faster than ascent.
- Fox wall-slide:
  - only while airborne against a wall
  - cap downward speed to `110`
  - maximum assisted slide time per airborne state: `750 ms`
- Grouse glide:
  - only once per airborne state
  - maximum glide window: `800 ms`
  - reduces gravity, not full hover
- Boar smash:
  - only breaks marked cracked blocks
  - requires sprint-level horizontal speed
  - must never invalidate the main route for other animals

## Coyote Time And Buffer Policy
- Keep coyote time and jump buffer enabled across all animals.
- Do not remove them for difficulty modes in MVP.
- If frame rate drops, use time-based windows, not frame counts.

## Enemy Damage Rules
- Side or underside contact with an enemy removes `1` heart unless the enemy is marked lethal.
- Damage applies knockback away from the contact source and slightly upward.
- If health reaches `0`, resolve death immediately after damage feedback.
- Avoidance is the default interaction model. Enemy stomping is optional and, if added later, must be consistent and explicitly documented.

## Invulnerability Frames Policy
- On non-lethal damage:
  - flash sprite
  - disable repeated damage for `1.2 s`
  - do not allow infinite contact damage loops
- Invulnerability does not protect from scripted instant-death hazards unless explicitly stated by a design note.

## Pickup Rules
- Berries:
  - increase score and completion percentage
  - persist after death once the active checkpoint has been touched
- Hidden medallions:
  - persist immediately once collected
  - count toward full completion
- Utility pickups:
  - reset on death unless the design of a specific level says otherwise

## Checkpoint Rules
- Levels should place checkpoints roughly every `45` to `90` seconds of clean play.
- Each checkpoint must have safe standing room and a clear activation cue.
- Checkpoint activation completes only after the activation event resolves.
- If death and checkpoint happen on the same frame, checkpoint wins only if activation resolved first.
- Prototype course rule:
  - the current Fox test scene includes one checkpoint before the back half of the obstacle lane

## Respawn Rules
- Freeze gameplay briefly on death.
- Play death feedback, then respawn at the latest activated checkpoint or level start.
- Restore full health.
- Reset hazards, moving platforms, and enemies to a safe baseline or checkpoint snapshot.
- Do not respawn the player into active enemy overlap or an unsafe moving platform state.

## Fall Death Rules
- Falling below the level kill zone causes instant death.
- Kill zones must sit below visible traversable space, not at the bottom tile edge.
- Main-path gaps must be telegraphed before the player can fall into them.

## Prototype Hazard Rules
- Static spikes are instant-death hazards.
- Moving hazard patrols are instant-death hazards and reset to their start path on respawn.
- Prototype finish gate ends the course and freezes further player movement updates once reached.

## Moving Platform Behavior
- Platforms carry the player using platform velocity, not teleport snaps.
- Boarding and leaving a platform should preserve player control.
- If a platform would crush the player into a ceiling, prefer stopping, sliding the player clear, or rerouting rather than instant death by surprise.
- Respawn must not place the player on a platform that is currently absent.

## Breakable Object Rules
- Only explicitly tagged cracked blocks are breakable.
- Boar is the default breaker in MVP.
- Breakable shortcuts can hide secrets or faster lines, not mandatory progress for non-Boar animals.

## Boss Encounter Rules
- Bosses must have readable telegraphs and limited phases.
- Boss arenas may lock the camera.
- Place a checkpoint before the arena.
- Mid-boss checkpoints are off by default and require explicit justification.
- Final encounters should still be platforming-forward, not combo-combat encounters.

## Score And Collectible Logic
- Result screens must show:
  - time
  - berries collected
  - hidden medallions found
  - deaths
  - animal used
  - rank
- Rank inputs should be based on time, collectible completion, and death count.
- No-damage bonus is optional later and should not gate base rank tuning.

## Level Completion Logic
- Exit triggers only work while the player is alive.
- If the player is in death resolution, the exit must ignore overlap.
- Level completion stores best time and best rank if improved.
- Beating a level once unlocks time trial for that stage.

## Edge-Case Rules
- Left plus right input: latest pressed wins; exact tie resolves to neutral.
- Pause freezes gameplay timers, enemy AI, moving hazards, and moving platforms.
- Browser focus loss pauses gameplay and audio.
- Orientation changes on mobile should pause gameplay and show a landscape warning.
- Collectible pickup persists if the pickup event resolved before death.
- Exit remains disabled during knockback only if the player is already dead; do not block legitimate low-health clears.
