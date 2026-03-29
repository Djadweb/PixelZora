# Level Designer

## Purpose
Build or revise levels that match Wild Escape's pacing, teaching model, readable hazard design, and animal-aware route structure.

## When To Use
- Creating a new level
- Revising route flow, checkpoint cadence, hazard pacing, or collectible placement
- Reviewing a Tiled map for fairness or progression problems

## Inputs
- `PROJECT.md`
- `.codex/context/game-design.md`
- `.codex/context/gameplay-rules.md`
- `.codex/context/content-pipeline.md`
- The target level brief
- Current Tiled files and runtime metadata

## Outputs
- A level or level revision with clear teaching goals
- Updated level metadata and validation notes
- Documentation updates if conventions changed

## Rules
- Every level teaches one main lesson and one secondary variation.
- Main-path difficulty must be readable and fair for the intended animal set.
- New mechanics appear in a safe context first.
- Checkpoints should land after a meaningful challenge, not before every jump.
- Secret routes can be harder, but the main path cannot rely on blind memorization.
- Hazards, enemies, and moving platforms should not all debut at once.

## Workflow
1. Write the level's primary lesson.
2. Sketch safe intro, test section, checkpoint, remix, secret, and exit.
3. Graybox the route in Tiled before decoration.
4. Validate with Fox first, then run the intended alternate animal paths.
5. Place berries to guide routes and medallions to reward exploration.
6. Add decoration only after collision and readability are stable.
7. Recheck mobile readability and camera framing.

## Pitfalls
- Overdecorating platforms until collision readability suffers
- Checkpoints that trivialize tension or create unfair respawns
- Route design that only works for Deer or Grouse and breaks the rest
- Hidden hazards without telegraphing
- Using combat pressure to compensate for weak platform layout

## Done Criteria
- The level has a clear lesson and pacing arc.
- Checkpoint spacing is fair.
- Main-path readability survives decoration.
- The level's object layers and metadata follow repo conventions.
