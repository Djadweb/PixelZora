# Content Pipeline

## Current Source Asset Layout
- `assets/ASEPRITE/`: editable source art
- `assets/PSD/`: layered source art backups
- `assets/PNG/Without_shadow/`: best candidate runtime sprite sheets
- `assets/PNG/With_Shadow/`: alternate exports if shadow compositing is desired for menus or previews
- `assets/Tiled/Animals.tmx`: source reference map and animation preview sheet bundle

Use the existing pack as source material. Do not point runtime loaders at raw PSD or Aseprite files.

## Expected Runtime Directories
- `public/assets/sprites/animals/<animal>/`
- `public/assets/sprites/enemies/`
- `public/assets/sprites/hazards/`
- `public/assets/tilemaps/<world>/`
- `public/assets/audio/music/`
- `public/assets/audio/sfx/`
- `public/assets/ui/`

## Sprite Sheet Naming Conventions
- Normalize runtime names to lowercase kebab or lowercase flat state names.
- Recommended animal runtime pattern:
  - `public/assets/sprites/animals/fox/idle.png`
  - `public/assets/sprites/animals/fox/run.png`
  - `public/assets/sprites/animals/fox/hurt.png`
- Fix inconsistent source casing during import:
  - `Fox_walk.png` becomes `walk.png`
  - `Boar_shadow.png` becomes `shadow.png`
- Keep one exported file per animation sheet unless a confirmed atlas pipeline is introduced.

## Animation Config Conventions
- Define animations in code, not by hand inside scenes.
- Key format:
  - `animal.fox.idle`
  - `animal.hare.run`
  - `enemy.hound.chase`
- Every animation config should declare:
  - texture key
  - frame range or explicit frame list
  - frame rate
  - repeat behavior
  - origin override if needed

## Map And Layer Naming Conventions
- Required Tiled tile layers:
  - `Ground`
  - `OneWayPlatforms`
  - `Hazards`
  - `DecorationsBack`
  - `DecorationsFront`
- Required object layers:
  - `PlayerSpawn`
  - `Checkpoints`
  - `Collectibles`
  - `Enemies`
  - `Exit`
  - `Triggers`

## Collision Layer Conventions
- `Ground` carries solid collision.
- `OneWayPlatforms` is separate and must never mix with full collision tiles.
- Hazard tiles should prefer custom properties over tile-name parsing:
  - `hazardType`
  - `damage`
  - `instantKill`
- Decorative layers never carry collision.

## Parallax Layer Conventions
- Background art should live on non-colliding layers or be loaded as independent sprites.
- Use at most two to three parallax depths in gameplay scenes.
- Background contrast must never hide hazard silhouettes or platform edges.

## Object Layer Conventions
- `PlayerSpawn`:
  - one object named `start`
- `Checkpoints`:
  - objects named `checkpoint-1`, `checkpoint-2`, and so on
  - optional property `cameraSnap: boolean`
- `Hazards` if object-driven:
  - properties `hazardType`, `respawnMode`
- `Collectibles`:
  - property `kind` with `berry` or `medallion`
  - stable object ids for persistence
- `Exit`:
  - one object named `exit`
  - optional property `nextLevelId`
- `Enemies`:
  - property `enemyType`
  - optional patrol or trigger properties
- `Triggers`:
  - explicit trigger names such as `camera-lock`, `boss-start`, `chase-start`

## Validation Rules For New Content
- No `.DS_Store` or editor temp files in runtime directories.
- Runtime asset names must be lowercase and consistent.
- Every new level needs:
  - one player spawn
  - one exit
  - collision layer
  - safe checkpoint plan
  - collectible counts matched by metadata
- Every new animation import needs a quick alignment check in a sandbox scene.
- Any map or asset rename must update code references and documentation in the same task.

## How To Add A New Level Safely
1. Define the level's teaching goal and secondary variation.
2. Graybox the route in Tiled.
3. Add spawn, exit, hazards, and checkpoint objects with standard names.
4. Validate main-path completion with Fox first.
5. Validate alternate routes and fairness for all animals.
6. Add berries and medallions after the route is stable.
7. Add decoration and parallax last.
8. Run build, gameplay checks, and a quick mobile readability pass before closing the task.
