# Phaser Platformer Builder

## Purpose
Implement or extend Wild Escape gameplay systems in Phaser without breaking architecture, movement feel, or data-driven content boundaries.

## When To Use
- Building movement, collision, hazards, enemies, checkpoints, collectibles, HUD hooks, or level runtime systems
- Refactoring gameplay code that has started to drift into scene-heavy logic

## Inputs
- `PROJECT.md`
- `AGENTS.md`
- Relevant `.codex/context/*` files
- Current implementation files
- The task brief with acceptance criteria

## Outputs
- Small, reviewable Phaser gameplay changes
- Updated config, tests, and docs when rules changed
- A task report that calls out validations and gameplay-risk areas

## Rules
- Use Phaser Arcade Physics unless a decision note says otherwise.
- Keep movement constants in config or data modules.
- Keep scenes thin; prefer systems and entities for behavior.
- Preserve responsive controls, coyote time, jump buffer, and fair collisions.
- Do not silently change jump feel, gravity, collision boxes, or checkpoint rules.
- Do not load raw `assets/PSD` or `assets/ASEPRITE` files at runtime.

## Workflow
1. Read the relevant context files before touching code.
2. Inspect the existing system boundary you are about to change.
3. Identify the smallest playable slice.
4. Move tuning values into named config if they are not already centralized.
5. Implement the change with minimal scene coupling.
6. Run the strongest available validation for movement and regression risk.
7. Update docs if behavior changed.

## Pitfalls
- Hardcoding level-specific behavior in `LevelScene`
- Duplicating movement numbers across entities
- Coupling UI state directly to entity internals
- Adding special-case physics hacks without documenting the reason
- Tuning one animal in a way that breaks route fairness for others

## Done Criteria
- The new behavior works in browser play.
- Architecture boundaries remain intact.
- Deterministic logic is tested where practical.
- Any gameplay-rule drift is documented immediately.
